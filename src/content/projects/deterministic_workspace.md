---
title: "Automated Linux Workstation Provisioning"
description: "Bash scripts that set up a repeatable Arch Linux developer workstation, with ML tools kept in containers."
date: "June 2025"
skills: ["Bash", "Linux", "Arch Linux", "Podman", "Docker", "Git"]
bullets:
  - "Wrote Bash scripts that set up an Arch Linux developer workstation, including packages, dotfiles, i3 and graphics drivers."
  - "Kept ML runtimes in Docker and Podman containers, separate from system packages."
resume: false
importance: 4
draft: false
---
### Project Overview

A set of Bash scripts that turn a fresh Arch Linux install into a ready-to-use developer workstation.

### Architecture

1. **Shell Automation Pipeline**
   * Configures customized Arch Linux package managers, shell configurations, and developer tools using modular bash scripts.
   * Handles symlinking configurations, custom i3 window manager settings, and keybindings using declarative scripts.

2. **Containerized Execution Layers**
   * Deploys isolated container runtime layers (Docker/Podman) to compile ML runtimes and edge pipelines separately from the host machine operating system, protecting system libraries.
