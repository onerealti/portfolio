---
title: "IBM ELM (DOORS Next) Deployment on Huawei Cloud"
description: "Three-tier cloud deployment of IBM Engineering Lifecycle Management 7.3 for an engineering consultancy, with SSO, network segmentation and tested backups."
bigTitle: "ELM"
cover: "/covers/elm.svg"
coverMobile: "/covers/elm-mobile.svg"
coverAlt: "Architecture diagram: users reach a load balancer, then private application servers and a private Db2 database, with Entra ID sign-in, a firewall for outbound traffic and encrypted backups."
date: "Dec 2026"
skills: ["Huawei Cloud", "IBM Db2", "WebSphere Liberty", "Entra ID", "OpenLDAP"]
bullets:
  - "Deployed IBM ELM 7.3 on RHEL in a three-tier VPC, with a load balancer, private application and database subnets, and no public IPs on servers."
  - "Implemented single sign-on (SSO) with Microsoft Entra ID over OpenID Connect (OIDC), backed by an OpenLDAP directory for users and roles."
  - "Centralised application egress through a cloud firewall and NAT gateway, and isolated the database subnet from the internet."
  - "Automated encrypted Db2 backups with 15-minute log archiving, and validated recovery with a test restore and roll-forward."
  - "Authored the high-level design (HLD), low-level design (LLD) and as-built documentation."
importance: 1
draft: false
---
### Overview

A deployment of IBM Engineering Lifecycle Management 7.3 with DOORS Next, a requirements management tool, for an engineering consultancy. The client is not named here.

### Network Architecture

* **Three-tier VPC:** a load balancer in the public subnet, with the applications and Db2 database in separate private subnets.
* **Reduced exposure:** no server has its own public IP address, and users connect over HTTPS.
* **Controlled egress:** outbound application traffic passes through a central cloud firewall and NAT gateway. The database subnet has no internet access.

### Identity and Access Management

Microsoft Entra ID provides single sign-on over OpenID Connect, while a private OpenLDAP directory holds users and roles.

### Backup and Recovery

Encrypted Db2 backups go to object storage, with transaction logs archived every 15 minutes. A test restore and roll-forward of the requirements database confirmed that its backup was usable.

### Documentation

High-level design (HLD), low-level design (LLD) and as-built documentation.

### Related Certification

I hold the [IBM DOORS Next v7.x Specialty](https://www.credly.com/badges/94d06c0f-055c-4247-959d-53ef0ab50fb8) certification, issued in October 2026.
