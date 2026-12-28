---
title: 'How should a VPS access private GitHub repos?'
description: 'Use a read-only fine-grained token limited to the repos being deployed, so the server gets only the access it needs.'
pubDate: '2026-12-28'
tags: ['security', 'github', 'deployment']
---

Deploying a private GitHub repo to a VPS means the server needs permission to pull the code. GitHub offers several ways to grant it, and three are common on a single server: an account SSH key, a deploy key and a fine-grained personal access token. They differ mainly in how many repos each one opens. For a server that deploys a few repos, a read-only fine-grained token is a good default, because one credential covers the selected private repos and no others.

## Giving the server only the access it needs

GitHub checks the credential the server sends, not the server itself. Whatever that credential can open, every process that can read it can open too. The choice is therefore about how much access to store on the server.

1. **Account SSH key.** This key is added to a GitHub account and acts as that account. It is the easiest to set up, but it opens every repo the account can reach, including company repos, and it can't be limited to some of them or to read-only access. It belongs on a personal computer rather than a server.
2. **Deploy key.** This is an SSH key attached to one repo instead of an account. It is read-only by default and has [no expiry date](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#cons-of-deploy-keys), so it keeps working without maintenance. The same key can't be reused on another repo, so a server with several repos needs a key and an SSH alias for each one.
3. **Fine-grained token.** This is a token used in place of a password over HTTPS. It opens only the selected private repos, with permissions chosen for that token, and all tokens are listed in the account settings. It usually has an expiry date, so it has to be replaced from time to time.

A deploy key and a token are both safe choices here, because each can be read-only and limited to specific repos. For a single repo, a deploy key is enough. For a few repos, a token is easier to manage, because there is one credential to review, replace or revoke.

### 1. Limit what the token can open

A token that covers all repos has the same problem as an account key: it grants more than the deployment uses. Two settings decide its reach, which are the repos it covers and what it can do in them.

**Select only the deployed repos, with read-only access.** Pulling code and running it on the server doesn't write anything to GitHub, so read access is enough. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens**, generate a new token and set:

- **Resource owner:** the personal account that owns the repos.
- **Repository access:** *Only select repositories*, then pick the ones to deploy.
- **Permissions:** *Contents* set to *Read-only*. GitHub adds read-only *Metadata* itself.

Each token [works with one resource owner](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#fine-grained-personal-access-tokens). A token owned by a personal account can't open an organization's private repos, even if the account is a member. More personal repos can be added later, but repos from an organization need a separate token.

### 2. Limit how long the token works

A credential that never expires stays valid even after everyone has forgotten where it was stored. An expiry date puts an end to that, at the cost of some maintenance.

**Set an expiry date and plan the replacement.** Pick a period that is realistic to keep up with, such as 90 days, and add a calendar reminder a few days before it ends. GitHub allows tokens without an expiry date, but then removing access depends on someone remembering to do it.

When the token expires, the running app isn't affected, but `git pull` fails until the token is replaced. In deploy scripts, set `GIT_TERMINAL_PROMPT=0` so that Git exits with an error instead of waiting for a password.

### 3. Limit who can read the token on the server

A token works for whoever holds it. If it is written into a clone URL, Git saves it in `.git/config`, and it can also end up in the shell history and logs.

**Store the token where only the deploy user can read it.** Use a separate Linux user for deployments, and let Git's [credential store](https://git-scm.com/docs/git-credential-store) keep the token in that user's home directory. Run these as the deploy user:

```bash
git config --global credential.helper store
git clone https://github.com/OWNER/REPO.git
```

Git asks for a username and password. Enter the GitHub username, and paste the token as the password. Git saves it in `~/.git-credentials` and uses it for the other repos on `github.com` too, so the token is entered once.

Check that only the owner can read the file:

```bash
ls -l ~/.git-credentials
# the line should start with -rw-------
```

The file is plain text, so the root user can still read it. That is why the limits in the first two steps matter even when the file is well protected.

To replace the token later, remove the old one and pull again. Git asks for the new token and saves it:

```bash
printf 'protocol=https\nhost=github.com\n\n' | git credential reject
git pull
```

### 4. Confirm the limits

A token with too much access works just as well as a correct one, so a successful deployment doesn't show that the settings are right.

**Test what should fail as well as what should work.** Run these inside a cloned repo:

```bash
# should succeed
git pull

# should be refused
git push --dry-run origin HEAD:refs/heads/access-check
```

`--dry-run` contacts GitHub but doesn't send any changes, so the test is safe even if the token has write access by mistake. If the push isn't refused, change *Contents* back to *Read-only* in the token's settings. Then try to clone a private repo that wasn't selected, which should fail as well.

The same rule applies to any other credential on a server: give it only the access the server needs, never a full personal login.
