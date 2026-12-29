---
title: 'Improve The Database Service Layer And State Management In Your Next.js Application'
description: 'Give each layer one job: routes handle HTTP, services hold the rules, repositories hold the queries, and a Zustand store holds the state that components share.'
pubDate: 'Jun 19 2024'
heroImage: '/blog-placeholder-1.jpg'
tags: ['system-design', 'nextjs', 'database']
---

A well-organized Next.js app often ends up with the same few layers: routes, services, repositories and a client store. None of them is a new idea. Each one is there because it solves a specific problem, such as a rule copied into several files or two components showing different versions of the same data. This post goes through what each layer is for. The examples use Supabase, but the idea works with any database.

```text
Browser   Component
              ↓
          4. Zustand store    state shared by components
              ↓  HTTP
Server    1. API route        request and response
              ↓
          2. Service          business rules
              ↓
          3. Repository       database queries
              ↓
          Database
```

Each layer only calls the one below it. The numbers are a good order to build them in, starting from the API. Add a layer when the app has the problem it solves: a small app with few rules can query the database from the route, and state used by one component doesn't need a store.

The reasons differ by layer. Some mostly help the engineers, and some change what users notice:

| Layer | What engineers get | What users can notice |
|---|---|---|
| **1. API route** | frontend and API can be built separately | the same features on web and mobile |
| **2. Service** | a rule is changed and tested in one place | the same rule everywhere |
| **3. Repository** | a query is changed in one place | less data to wait for |
| **4. Zustand store** | components don't pass shared data around | less reloading when moving between pages |

## One job for each layer

### 1. The API route

API-first means deciding what the API accepts and returns before building the frontend, which is the pages and buttons the user sees. The web app, a mobile app and a test can then all use the same endpoint, and the frontend can be built against the agreed response.

A common bad design choice is to put everything in the route handler: the request, the business rules and the database queries. Other code can then only reuse a rule by sending an HTTP request to that route, so the rule gets copied instead.

**Keep only HTTP work in the route, and move the rest out.** The business rules go to a service and the queries go to a repository, which the next two sections cover. The route is left with four steps: read the request, find the user, call the service and turn the result into a response. The rules can then be reused without going through HTTP.

```ts
// app/api/posts/route.ts
export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return Response.json({ error: 'Not logged in' }, { status: 401 })

  const { title } = await request.json()
  if (typeof title !== 'string' || !title.trim()) {
    return Response.json({ error: 'Title is required' }, { status: 400 })
  }

  try {
    const post = await addPost(user, title.trim())
    return Response.json(post, { status: 201 })
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return Response.json({ error: 'Not allowed' }, { status: 403 })
    }
    throw error
  }
}
```

The benefit here is mostly for engineers. The frontend only depends on the response, such as a post with an `id` and a `title`. As long as that stays the same, the code behind the route can be rewritten without changing any page.

### 2. The service layer

A service is a plain function that holds the business rules, such as "only authors can add a post".

Suppose posts can be added in two ways, from a form on the website and from a script that imports old posts. If each one has its own copy of the rule, both copies have to be changed together. Every new way to add a post brings another copy, and nothing in the code shows that these copies belong together.

**Write each rule once, away from HTTP.** The form's route and the import script both call the same function. This helps in three ways:

- A change to the rule is made once and applies everywhere a post can be added.
- A new entry point, such as a job that publishes posts on a schedule, gets the existing rules by calling the same function.
- A test can check the rule by calling the function directly, without starting a web server or sending a request.

```ts
// services/posts.ts
export async function addPost(user: User, title: string) {
  if (user.role !== 'author') throw new ForbiddenError()
  return postRepository.create({ title, authorId: user.id })
}
```

Services should only run on the server, because code sent to the browser can be read and changed by the user.

### 3. The repository layer

A repository is the only code that talks to the database. Without it, each service writes its own queries to the database. These queries are specific to the type of database and the library used to call it, and they repeat the same table and column names. For example, three services might each contain one of these:

```ts
supabase.from('posts').select('id, title')                     // home page
supabase.from('posts').select('id, title').eq('id', postId)    // post page
supabase.from('posts').select('title').eq('author_id', userId) // author page
```

All three have to be found and changed when:

- the app moves to another database or library, because the queries are written differently there
- the query logic changes, such as hiding deleted posts from every list
- a column is renamed, such as `title` to `headline`

If one is missed, the page that uses it breaks or shows the wrong data.

**Put the queries behind functions named after what they do.** The services call `postRepository.create()` or `postRepository.list()` instead of writing queries. When the database or a query changes, only the repository changes, as long as its functions keep returning the same data.

```ts
// repositories/posts.ts
export const postRepository = {
  async create({ title, authorId }: { title: string; authorId: string }) {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('posts')
      .insert({ title, author_id: authorId })
      .select('id, title')
      .single()
    if (error) throw error
    return data
  },
}
```

It can also help loading time. `.select('id, title')` returns only the columns the page needs, and a slow query can be fixed here for every service that uses it.

Database protections such as row level security stay on, because they still apply if a check in the service is missing. If the app has only a few simple queries, the service can call the database directly until they start to repeat. [Data Access Patterns](/blog/posts/business-logic-vs-crud/) covers that choice in more detail.

### 4. The Zustand store

Zustand is a small state management library for React. Without shared state, a post list and a post counter on the same page can each load their own data, and adding a post updates one but not the other.

**Keep shared data in one store.** Both components read from it, so they always show the same thing.

```ts
// stores/posts.ts
import { createStore } from 'zustand/vanilla'

export const createPostStore = (posts: Post[]) =>
  createStore<PostState>()((set) => ({
    posts,
    addPost: async (title) => {
      const post = await sendPost(title) // POST /api/posts
      set((state) => ({ posts: [...state.posts, post] }))
    },
  }))
```

An added benefit is speed when moving between pages, because the next page can reuse data that is already in the store instead of loading it again. The first page load takes the same time as before.

The stored copy becomes outdated when someone else changes the data, and Zustand has no refresh setting of its own. A data-fetching library such as TanStack Query has one, called [`staleTime`](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults), which sets how long data counts as fresh:

```ts
useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  staleTime: 60_000, // fresh for 1 minute
})
```

After a minute, the data is fetched again the next time a component that uses it appears or the user returns to the tab. To refresh on a timer instead, set `refetchInterval`. Choose the time by how old the data may be: a post list can wait a few minutes, while a stock count may need seconds. If you use this for server data, let the library hold that data and keep Zustand for state that only exists in the browser, such as filters, so there aren't two copies to keep in sync.

In Next.js, create the store per request, as the [Zustand guide](https://zustand.docs.pmnd.rs/learn/guides/nextjs) shows. A single global store on the server could show one user's data to another.
