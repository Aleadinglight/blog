---
title: 'RBAC vs. ABAC: how should an app decide who can do what?'
description: "Is a user's role enough to decide what they can access, or should the decision also depend on context?"
pubDate: '2026-12-29'
tags: ['security', 'system-design', 'authentication']
---

Logging in tells an app who the user is. The app still has to decide what that user is allowed to do, which is called authorization. Setting permissions for each user one by one gets hard to maintain, because every new hire or job change means editing a long list of permissions. RBAC and ABAC are two ways to avoid that.

| | Decides by | Upside | Downside | Fits when |
|---|---|---|---|---|
| **1. RBAC** | the user's role | simple to manage and review | ignores context | jobs are clearly defined |
| **2. ABAC** | facts about the user, the resource and the situation | handles detailed conditions | more work to build and review | access depends on context |

## Two ways to decide access

### 1. Access by role (RBAC)

RBAC stands for **role-based access control**. A role is a named job, such as doctor or nurse, and access is "role-based" because the app looks at the role instead of the person.

In a hospital, the roles could look like this:

| Role | Orders | Lab reports |
|---|---|---|
| Doctor | read, write | read |
| Nurse | read | read |
| Lab technician | none | read, write |

**Give permissions to roles, then give roles to users.** A new nurse gets the nurse role and has the right access immediately. If nurses need a new permission, it is added once, to the role.

- **Upside:** there are few things to manage. It is also easy to see who has access, by checking which roles hold a permission and who has those roles.
- **Downside:** a role says nothing about context, such as the time of day or which department a file belongs to. Each new condition tends to need another role. For example, separating managers by 5 departments and 4 regions already takes 20 roles. This is known as [role explosion](https://csrc.nist.gov/pubs/journal/2010/06/adding-attributes-to-rolebased-access-control/final).

Choose RBAC when people with the same job need the same access.

### 2. Access by attributes (ABAC)

ABAC stands for **attribute-based access control**. An attribute is a fact the app can check, and access is "attribute-based" because the decision comes from those facts. They can describe:

- **The user:** department, job position, security clearance.
- **The resource:** owner, type, how sensitive it is.
- **The situation:** time of day, location, device.

**Write rules that compare these facts on every request.** For example, a rule for financial reports could be:

```text
allow read if
  user.department == "Finance"
  and user.position == "manager"
  and user.clearance == "high"
```

If a manager moves from Finance to Sales, their department changes and the rule stops matching. Nobody has to remember to remove the access, as long as the department is updated.

- **Upside:** one rule can cover cases that would need many roles. A rule such as `user.region == report.region` works for every region, including ones added later.
- **Downside:** the rules are only as reliable as the data behind them, so an outdated attribute gives the wrong access. It is also harder to list everyone who can open a file, because the app has to evaluate the rules for each user. The [NIST guide to ABAC](https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-162.pdf) covers both problems.

Choose ABAC when the same job needs different access depending on the situation. It can also be added on top of RBAC, because a role can be one of the attributes a rule checks.

Video: [Role-based access control (RBAC) vs. Attribute-based access control (ABAC)](https://www.youtube.com/watch?v=rvZ35YW4t5k) by IBM Technology.
