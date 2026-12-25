---
title: "MJCET Exam Timetable Planner"
description: "An unofficial exam planner for MJCET's B.E. Class of 2028 that merges backlog papers into the main timetable and flags clashes."
repoURL: "https://github.com/onerealti/be-tt"
demoURL: "https://be-tt.murtaza.rocks/"
date: "December 2025"
skills: ["Astro", "JavaScript", "YAML", "CSS"]
bullets:
  - "Built a mobile-first static site that shows Semester V exam schedules by branch for MJCET students."
  - "Merges selected backlog subjects from Semesters I to IV into the main timetable and highlights same-day and same-session clashes."
profiles: [] # Website only: resumes list projects by profile.
importance: 5
draft: false
---
### Project Overview

A static, mobile-first planner for MJCET / Osmania University B.E. students in the Class of 2028. Pick a branch to see its Semester V main exams, then add backlog subjects from Semesters I to IV to see everything on one timeline.

### Features

* **Backlog overlay:** selected backlog papers are merged into the main timetable in date order.
* **Clash notices:** two exams on the same day, or in the same session, are highlighted.
* **Save as PNG:** the finished timetable can be exported as an image.

The schedules live in a single YAML file and the site is built with Astro. It is unofficial, so check dates against the official Osmania University timetable.
