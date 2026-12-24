---
title: "Enterprise Requirements Platform on Huawei Cloud"
description: "Deployment of IBM Engineering Lifecycle Management 7.3 (DOORS Next) for an engineering consultancy."
date: "Dec 2026"
skills: ["Huawei Cloud", "IBM Db2", "WebSphere Liberty", "Entra ID", "OpenLDAP"]
bullets:
  - "Deployed IBM ELM 7.3 across three RHEL servers, with separate application and Db2 database subnets and no public IPs on the servers."
  - "Integrated Microsoft Entra ID single sign-on (OIDC) with a private OpenLDAP directory for users and roles."
  - "Routed outbound application traffic through a central cloud firewall and NAT gateway, and kept the database subnet off the internet."
  - "Automated encrypted Db2 backups to object storage, with logs shipped every 15 minutes, and verified them with a test restore and roll-forward."
  - "Wrote the high-level design, low-level design and as-built documentation."
profiles: ["infrastructure", "backend", "distributed"]
importance: 2
draft: false
---
### Project Overview

A deployment of IBM Engineering Lifecycle Management 7.3 with DOORS Next, a requirements management tool, for an engineering consultancy. The client is not named here.

### Architecture

* **Servers:** three Red Hat Enterprise Linux servers run the applications and the Db2 database. None has its own public IP address, and users connect through a load balancer over HTTPS.
* **Network:** the applications and database sit in separate subnets. Outbound application traffic passes through a central cloud firewall and NAT gateway, and the database subnet has no internet access.
* **Sign-in:** Microsoft Entra ID handles single sign-on over OpenID Connect, while a private OpenLDAP directory holds users and roles.
* **Backups:** encrypted Db2 backups go to object storage, with logs shipped every 15 minutes. A test restore and roll-forward of the requirements database confirmed that its backup was usable.

### Documentation

The deployment is covered by a high-level design, a low-level design and as-built documentation.

### Related Certification

I hold the [IBM DOORS Next v7.x Specialty](https://www.credly.com/badges/94d06c0f-055c-4247-959d-53ef0ab50fb8) certification, issued in October 2026.
