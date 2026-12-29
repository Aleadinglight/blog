---
title: 'Improve The Database Service Layer And State Management In Your Next.js Application'
description: 'Give each layer one job: routes handle HTTP, services hold the rules, repositories hold the queries, and a Zustand store holds what the screen shares.'
pubDate: 'Jun 19 2024'
heroImage: '/blog-placeholder-1.jpg'
tags: ['system-design', 'nextjs', 'database']
---

A well-organized Next.js app often ends up with the same few layers: routes, services, repositories and a client store. None of them is a new idea. Each one is there because it solves a specific problem, such as a rule copied into several files or two components showing different versions of the same data. This post goes through what each layer is for. The examples use Supabase, but the idea works with any database.

```text
Browser   Component
              ↓
          4. Zustand store    what the screen shares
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
| **1. API route** | screens and API can be built separately | the same features on web and mobile |
| **2. Service** | a rule is changed and tested in one place | the same rule everywhere |
| **3. Repository** | a slow query is fixed in one place | less data to wait for |
| **4. Zustand store** | components don't pass shared data around | less reloading when moving between pages |

## One job for each layer

### 1. The API route

API-first means deciding what the API accepts and returns before building the screens. The web app, a mobile app and a test can then all use the same endpoint, and the screens can be built against the agreed response.

The weak point is that a route handler is the easiest place to put everything. A rule written inside it can only be reused by sending another HTTP request, so it gets copied instead.

**Keep only HTTP work in the route.** It reads the request, finds the user, calls a service and turns the result into a response.

```ts
// app/api/projects/route.ts
export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return Response.json({ error: 'Not logged in' }, { status: 401 })

  const { name } = await request.json()
  if (typeof name !== 'string' || !name.trim()) {
    return Response.json({ error: 'Name is required' }, { status: 400 })
  }

  try {
    const project = await createProject(user, name.trim())
    return Response.json(project, { status: 201 })
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return Response.json({ error: 'Not allowed' }, { status: 403 })
    }
    throw error
  }
}
```

The benefit here is mostly for engineers. As long as the response stays the same, the code behind the route can change without breaking the screens. Server Components already run on the server, so they can call the service directly instead of going through the API.

### 2. The service layer

A service is a plain function that holds the business rules, such as who may create a project. Rules get out of sync when they belong to a page or an endpoint, because every new entry point needs its own copy.

**Write each rule once, away from HTTP.** The service takes normal values and returns normal values, so any route, Server Component or scheduled job can call it, and a test can run it without a web server.

```ts
// services/projects.ts
import 'server-only'

export async function createProject(user: User, name: string) {
  if (user.role === 'viewer') throw new ForbiddenError()
  return projectRepository.create({ name, ownerId: user.id })
}
```

The `server-only` import makes the build fail if a browser component imports this file by mistake. Next.js recommends the same separation for new projects and calls it a [data access layer](https://nextjs.org/docs/app/guides/data-security#data-access-layer).

### 3. The repository layer

A repository is the only place that talks to the database. Without it, table and column names spread through the services, so renaming one column means editing many files.

**Put the queries behind functions named after what they do.** The service asks for a project to be created and doesn't know which table is used.

```ts
// repositories/projects.ts
export const projectRepository = {
  async create({ name, ownerId }: { name: string; ownerId: string }) {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('projects')
      .insert({ name, owner_id: ownerId })
      .select('id, name')
      .single()
    if (error) throw error
    return data
  },
}
```

This is also where loading time can improve. `.select('id, name')` returns only the columns the screen needs, so the response is smaller. When a query is slow, it can be measured and fixed here, and every service that uses it gets faster.

Database protections such as row level security stay on, because they still apply if a check in the service is missing. If a repository would only wrap a few simple queries, the service can call the database directly until they start to repeat. [Data Access Patterns](/blog/posts/business-logic-vs-crud/) covers that choice in more detail.

### 4. The Zustand store

Zustand is a small state management library for React. A store holds state outside the component tree, and components subscribe to the parts they need. Without shared state, two components that show the same projects each keep a copy, and updating one leaves the other outdated.

**Keep shared screen state in one store, and let it reach data only through the API.** Components call an action, the action calls the route, and every component that reads the list updates.

```ts
// stores/projects.ts
import { createStore } from 'zustand/vanilla'

export const createProjectStore = (projects: Project[]) =>
  createStore<ProjectState>()((set) => ({
    projects,
    addProject: async (name) => {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      if (!res.ok) throw new Error('Could not create the project')
      const project = await res.json()
      set((state) => ({ projects: [...state.projects, project] }))
    },
  }))
```

The store doesn't make the first page load faster, because that data still has to come from the server. The difference comes afterwards:

- Moving between pages: when the store is created in a shared layout, its data survives navigation, because [Next.js layouts keep their state](https://nextjs.org/docs/app/getting-started/layouts-and-pages). The next page can show the list immediately instead of fetching it again.
- Updating the screen: a component [selects the part of the store it needs](https://github.com/pmndrs/zustand#readme) and only re-renders when that part changes. With plain React context, every component that reads the context re-renders when its value changes.
- After a change: `addProject` adds the new project to the list already on screen, so the list doesn't have to be loaded again.

The cost is that stored data can become outdated when someone else changes it, so data that changes often still needs to be fetched again.

This is a function that creates a store, not a single global store. A global store on the server is shared between requests, so one user's data could reach another user. The [Zustand guide for Next.js](https://zustand.docs.pmnd.rs/learn/guides/nextjs) shows how to create one store per request and pass it down with React context.

The store is only a copy of the data and can be changed by the user, so the real rules stay in the service.
