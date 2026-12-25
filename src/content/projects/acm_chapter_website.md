---
title: "MJCET ACM Chapter Website"
description: "The official site of my college's ACM student chapter, with a content system officers can run themselves and tested, reversible deploys."
repoURL: "https://github.com/mjcet-acm/acm-website"
demoURL: "https://mjcet.acm.org/"
date: "Dec 2026"
skills: ["Next.js", "Payload CMS", "PostgreSQL", "GitHub Actions", "Linux"]
bullets:
  - "Built and deployed the chapter's official website as Vice-Tech Captain, using Next.js, Payload CMS and PostgreSQL."
  - "Set up GitHub Actions to deploy only commits that pass CI, with approval for production and automatic rollback on failed health checks."
  - "Added owner, editor and viewer roles so chapter officers can manage events, pages and people without server access."
  - "Automated nightly database and media backups, tested a database restore, and wrote the handover guide for future officers."
profiles: ["elm", "infrastructure", "backend"]
importance: 2
draft: false
---
### Project Overview

The official website of the ACM Student Chapter at Muffakham Jah College of Engineering & Technology, where I am Vice-Tech Captain. Its content system lets officers publish events, team changes and news themselves.

### How It Works

* **Application:** Next.js and Payload CMS, starting from Payload's website template, with a PostgreSQL database. It runs on the chapter's ACM web hosting.
* **Access:** owners manage people and settings, editors publish content, and viewers can only look. Accounts lock after repeated failed sign-ins.
* **Deploys:** every change goes through automated tests, then to a staging site. Production needs an approval, and a release that fails its health check is rolled back automatically.
* **Backups:** the database and uploaded media are backed up every night. I tested a restore by loading a production backup into a separate schema and comparing it with the live database.

### Handover

Officers change every year, so the project includes a guide covering everyday tasks, deploys, backups and passing the site to a new maintainer.
