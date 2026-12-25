---
title: "Modern Web App on Shared cPanel Hosting"
description: "Running my ACM chapter's Next.js and PostgreSQL site on traditional shared hosting, with the release safety of a modern platform built by hand."
repoURL: "https://github.com/mjcet-acm/acm-website"
demoURL: "https://mjcet.acm.org/"
date: "Dec 2026"
skills: ["Linux", "Bash", "GitHub Actions", "PostgreSQL", "Next.js"]
bullets:
  - "Ran a Next.js, Payload CMS and PostgreSQL site on ACM's shared cPanel hosting, without Docker, root access or a managed platform."
  - "Built staging, approved production deploys, pre-release backups and automatic rollback using Bash, SSH and GitHub Actions."
  - "Fixed a health check that the old version could answer after a release, by checking which release each running process belonged to."
  - "Limited the deploy SSH key to release commands, tested a database restore, and wrote the handover guide for future officers."
profiles: ["elm", "infrastructure", "backend"]
importance: 2
draft: false
---
### The Unusual Part

A site like this would usually go on a platform like Vercel, or in Docker containers on a cloud server. This one runs on **shared cPanel hosting**, the kind better known for WordPress and PHP sites.

That is the hosting ACM provides to its student chapters, and it comes with the official mjcet.acm.org address. An earlier plan used cloud servers and a tunnel. I moved to the hosting the chapter already had, then built the missing pieces myself. I did this as the chapter's Vice-Tech Captain.

### Mainstream vs. This Setup

| Need | Usual approach | What I built |
| --- | --- | --- |
| Run the app | Container or managed platform | A small launcher started by the host's LiteSpeed web server |
| Build | On the platform | In GitHub Actions, because a build needs about 3 GB of memory |
| Release | Platform deploy button | Dated folders and one link that points to the live version |
| Undo | Platform rollback | A script that returns to the previous folder if the health check fails |
| Deploy access | Platform token | An SSH key that can only upload, activate and check a release |
| Backups | Managed database backups | Nightly and pre-release PostgreSQL dumps, kept for 14 days |
| Monitoring | Hosted service | A scheduled check every five minutes, with email alerts |

### What Broke Along the Way

**The app would not start.** It ran from the command line but crashed under the host's web server, which could not load packages from pnpm's default folder layout. Replacing the links with real files did not help. Switching to a flat package layout did.

**The health check could be fooled.** After a release, the web server could keep the old process running for a while, so the **old** version could answer the check for the new one. In one staging test it was still running 39 seconds after the switch was reported healthy. The script now checks which release folder every running app process belongs to before it trusts an answer.

### The Trade-off

This approach fits what the chapter already has, and officers can run the site from its admin panel without touching the server. The cost is that the scripts are ours to maintain, the host controls the PostgreSQL version, and there is one server rather than several.

That is why the project includes deploy script tests, a tested database restore and a handover guide for the next team.
