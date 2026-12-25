---
title: "CI/CD on Shared Hosting: ACM Chapter Website"
description: "CI/CD, automated rollback, RBAC and monitoring for a Next.js and PostgreSQL site, built on the basic shared hosting my ACM chapter already had."
repoURL: "https://github.com/mjcet-acm/acm-website"
demoURL: "https://mjcet.acm.org/"
bigTitle: "CI/CD"
cover: "/covers/acm.svg"
coverMobile: "/covers/acm-mobile.svg"
coverAlt: "Pipeline diagram: test, staging, approval, backup, then release, with a health check that rolls back a failed release."
date: "Dec 2026"
skills: ["GitHub Actions", "Bash", "Linux", "PostgreSQL", "Next.js"]
bullets:
  - "Built a CI/CD pipeline in GitHub Actions with automated tests, a staging environment and approval-gated production deployments."
  - "Automated rollback, health checks and pre-deployment backups in Bash, on shared cPanel hosting without Docker or root access."
  - "Implemented role-based access control (RBAC) and a least-privilege SSH deploy key restricted to release commands."
  - "Set up uptime monitoring and nightly PostgreSQL backups, tested a restore, and wrote the operations runbook."
importance: 2
draft: false
---
### Overview

This is the website of my college's ACM student society. ACM gives its student chapters basic shared cPanel hosting, the kind better known for WordPress. I used it to run a Next.js, Payload CMS and PostgreSQL site with the CI/CD, rollback and monitoring you would expect from a managed cloud platform.

### CI/CD Pipeline

* **Continuous integration:** GitHub Actions runs linting, a dependency audit, and integration and end-to-end tests on every commit it deploys.
* **Environments:** merges deploy to staging automatically. Production deployments need manual approval.
* **Off-server builds:** a build needs about 3 GB of memory, so it runs in GitHub Actions and the server only receives the finished release.
* **Automated rollback:** if a release fails its health check, the server switches back to the previous one.

### Identity and Access Management

* **RBAC:** owner, editor and viewer roles, with account lockout and session expiry.
* **Least privilege:** the CI/CD deploy key can only upload, activate and check a release. Any other command is refused and logged.

### Troubleshooting

* **Module resolution failure:** the app ran from the command line but crashed under the host's LiteSpeed web server, which could not resolve pnpm's default package layout. Switching to a hoisted layout fixed it.
* **False-positive health checks:** after a deployment, the old process could keep running and answer the check meant for the new release. The script now verifies which release every running process belongs to.

### Backup, Recovery and Monitoring

* **Backups:** PostgreSQL and media backups run nightly and before every deployment, with 14-day retention. I validated recovery with a test restore.
* **Monitoring:** automated health checks run every five minutes, with email alerts.
* **Runbook:** covers deployments, rollback, restores and handover to the next maintainer.
