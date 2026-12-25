---
title: "ACM Chapter Website: Deployment & Operations"
description: "The release pipeline, server security, backups and monitoring behind my college ACM chapter's official website."
repoURL: "https://github.com/mjcet-acm/acm-website"
demoURL: "https://mjcet.acm.org/"
date: "Dec 2026"
skills: ["GitHub Actions", "Bash", "Linux", "PostgreSQL", "Next.js"]
bullets:
  - "Built a GitHub Actions pipeline that tests each commit, deploys it to staging, and requires approval for production."
  - "Wrote release scripts that back up the database, switch versions, check health, and roll back automatically if a release fails."
  - "Restricted the deploy SSH key to uploading a release, activating it and reading its status, so it cannot open a shell."
  - "Automated nightly backups and five-minute health checks with email alerts, tested a database restore, and wrote the handover guide."
profiles: ["elm", "infrastructure", "backend"]
importance: 2
draft: false
---
### Overview

I am Vice-Tech Captain of the ACM Student Chapter at Muffakham Jah College of Engineering & Technology. This project is about what runs behind the chapter's website: how changes reach it, how it recovers from a bad release, and how the next team can take it over.

The site uses Next.js, Payload CMS and PostgreSQL on the chapter's shared web hosting. Builds need more memory than is practical there, so they run in GitHub Actions and the server only receives finished releases.

### How a Release Works

1. **Test:** GitHub Actions runs linting, a security audit, and integration, browser and deploy script tests on the exact commit being released.
2. **Stage:** changes merged to the main branch deploy to a staging site. Production is started by hand and needs approval.
3. **Back up:** the server backs up the database and checks that the backup is readable. If this fails, the deploy stops.
4. **Switch:** each release has its own folder, so going live means pointing one link at the new folder.
5. **Check:** the server waits for the new version to answer with a working database connection. If it doesn't, the previous version is restored.

I tested the automatic rollback on staging with a deliberately broken release.

### A Bug Worth Finding

After a switch, the web server could keep the old process running for a while. The health check could then be answered by the **old** version, letting a broken release pass. In one staging test, the old version was still running 39 seconds after the switch was reported healthy.

The check now looks at which release folder every running app process belongs to, and only accepts an answer when all of them are on the new release.

### Security and Recovery

* **Limited deploy key:** the key GitHub uses can upload a release, activate it and read its status. Any other command is refused and logged.
* **Access roles:** owners manage people, editors publish and viewers can only look, so officers never need server access.
* **Backups:** the database and uploaded files are backed up every night and kept for 14 days. I tested a restore by loading a production backup into a separate schema and comparing it with the live database.
* **Monitoring:** a health check runs every five minutes and emails an alert after two failures in a row.

### Handover

Chapter officers change every year, so I wrote a guide covering everyday tasks, deploys, rollbacks, restores and passing the site to a new maintainer.
