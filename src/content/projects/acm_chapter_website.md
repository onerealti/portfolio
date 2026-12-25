---
title: "Modern Web App on Shared cPanel Hosting"
description: "Infrastructure, access control and integration work behind my ACM chapter's website, on traditional shared hosting."
repoURL: "https://github.com/mjcet-acm/acm-website"
demoURL: "https://mjcet.acm.org/"
date: "Dec 2026"
skills: ["Linux", "Bash", "GitHub Actions", "PostgreSQL", "Access Control"]
bullets:
  - "Infrastructure: ran a Next.js and PostgreSQL site on shared cPanel hosting, with staging and production but no Docker or root access."
  - "Identity and access: added owner, editor and viewer roles with sign-in lockout, and limited the deploy SSH key to release commands."
  - "Integration: connected GitHub Actions, the host's LiteSpeed web server, PostgreSQL and email into one tested release process."
  - "Reliability: automated backups, health checks and rollback, tested a database restore, and wrote the handover guide."
profiles: ["elm", "infrastructure", "backend"]
importance: 2
draft: false
---
### Overview

A site like this would usually go on a platform like Vercel, or in Docker containers on a cloud server. This one runs on the **shared cPanel hosting** ACM provides to its student chapters, the kind better known for WordPress. As the chapter's Vice-Tech Captain, I built the parts a modern platform would normally provide.

### Infrastructure

* **Two environments:** staging and production each have their own app folder and database.
* **Builds off the server:** a build needs about 3 GB of memory, so GitHub Actions does it and the server only receives finished releases.
* **Quick switching:** each release has its own dated folder, and one link points to the live version.

### Identity and Access

* **Roles:** owners manage people and settings, editors publish, and viewers can only look. Officers never need server access.
* **Sign-in protection:** accounts lock after five failed attempts, sessions expire after eight hours, and owners can deactivate people who leave.
* **Limited deploy key:** the key GitHub uses can only upload, activate and check a release. Anything else is refused and logged.

### Systems Integration

The release process connects GitHub Actions, SSH, the host's LiteSpeed web server, Node.js, PostgreSQL and email. Two problems only appeared where those pieces met:

* **The app would not start.** It ran from the command line but crashed under the web server, which could not load packages from pnpm's default folder layout. Switching to a flat layout fixed it.
* **The health check could be fooled.** After a release, the old version could keep running and answer the check meant for the new one. The script now confirms which release every running app process belongs to.

### Reliability and Handover

* **Before a release:** the server backs up the database, and stops if the backup fails.
* **After a release:** a failed health check brings the previous version back.
* **Every day:** backups run nightly, and a health check runs every five minutes with email alerts.
* **For the next team:** I tested a database restore and wrote a guide to running, restoring and handing over the site.
