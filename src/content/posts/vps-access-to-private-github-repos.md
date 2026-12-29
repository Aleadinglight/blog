---
title: 'How should a VPS access private GitHub repos?'
description: 'A server needs to pull a few private repos. Should it use an account SSH key, a deploy key or a token?'
pubDate: '2026-12-28'
tags: ['security', 'github', 'deployment']
---

Deploying a private GitHub repo to a VPS means the server needs permission to pull the code. Three common ways to grant it are an account SSH key, a deploy key and a fine-grained personal access token. All three can pull a private repo, so the difference is in how much else they open and how much work they take to maintain.

## Three ways to authenticate a server

GitHub checks the credential the server sends, not the server itself. Anything that can read the credential gets the same access, so the choice is really about how much access to store on the server.

### 1. Account SSH key

This SSH key is added to a GitHub account and acts as that account.

- **Upside:** it is the easiest to set up. One key works for every repo, including new ones, and there is no expiry date to track.
- **Downside:** it can't be limited to certain repos or to read-only access, so the server gets far more than it needs. That can include company repos if the account belongs to a company's organization. A company can prevent this by [requiring single sign-on](https://docs.github.com/en/enterprise-cloud@latest/authentication/authenticating-with-single-sign-on/authorizing-an-ssh-key-for-use-with-single-sign-on), where a key must be authorized before it works, or by [requiring SSH certificates](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-git-access-to-your-organizations-repositories/about-ssh-certificate-authorities). Both depend on the company's setup, and neither protects the other personal repos.

This key fits a personal computer better than a server.

### 2. Deploy key

This is also an SSH key, but it is attached to one repo instead of an account.

- **Upside:** it opens only that repo and is read-only by default. It has [no expiry date](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#cons-of-deploy-keys), so deployments don't stop because a credential ran out.
- **Downside:** the same key can't be reused on another repo, so each repo needs its own key and an SSH alias on the server. The keys are listed in each repo's settings, not in one place, and without an expiry date a forgotten key keeps working.

This is a good choice when the server deploys a single repo.

### 3. Fine-grained token

This token is used in place of a password when Git connects over HTTPS.

- **Upside:** one token covers several selected private repos, with permissions such as read-only access to their contents. All tokens are listed in the account settings, where they can be reviewed or revoked.
- **Downside:** it usually has an expiry date, and `git pull` fails after that until the token is replaced. Each token also [works with one owner](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens), so personal repos and an organization's repos need separate tokens.

This is a good choice when the server deploys a few repos from the same owner, because there is only one credential to manage.

## Keeping the credential safe

A deploy key and a fine-grained token are both safe options, because each can be limited to the repos being deployed. Whichever one is used, the same guidance applies:

- Give it read-only access. Pulling and running code doesn't write anything to GitHub.
- Store it where only the user that runs the deployment can read it, and keep it out of the repo and clone URLs.
- Set an expiry date on a token, with a reminder to replace it. Remove a deploy key when the server no longer needs it.

The general rule is to give a server only the access it needs, never a full personal login.
