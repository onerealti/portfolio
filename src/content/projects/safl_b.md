---
title: "Smart Agri Four-Legged Bot"
description: "An award-winning farm robot with on-device weed detection, simulated chassis loads and soil sensing."
repoURL: "https://github.com/onerealti/astro-safl"
demoURL: "https://safl.murtaza.rocks/"
bigTitle: "Robot"
cover: "/covers/safl.jpg"
coverMobile: "/covers/safl-mobile.jpg"
coverAlt: "The four-legged wheeled farm robot with its electronics exposed."
date: "May 2026"
skills: ["Jetson Nano", "TensorRT", "Python", "C"]
bullets:
  - "Led electronics, control software and edge ML in a five-person team that won 1st place at the MAKEFORHYDERABAD Makeathon."
  - "Deployed CNN weed classification on an NVIDIA Jetson Nano with TensorRT (FP16), alongside Arduino Due motor control and soil sensing."
importance: 3
draft: false
---
### Project Summary

The **Smart Agri Four-Legged Bot (SAFL-B)** is a semi-autonomous agricultural robot designed to support precision farming through automated weed detection and in-situ soil condition monitoring. The project was researched and built at the Department of Mechanical Engineering, MJCET, as part of an institution-funded R&D program.

It was built by a team of five. I led the electrical design, control software and edge ML integration, while teammates led the CAD, fabrication and wiring. The robot won **1st place** at the MAKEFORHYDERABAD Makeathon in May 2026.

### Key Engineering Pillars

1. **Mechanical Design & FEA Simulation**
   * The team modelled a 3mm mild steel chassis reinforced with stiffener plates.
   * Conducted Finite Element Analysis (FEA) under vertical load, bump and soil probe insertion cases ensuring a minimum factor of safety of **2.04** before physical fabrication.
   * Integrated passive compliance using torsional spring joints in knee mechanisms to maintain camera stabilization.

2. **Edge Machine Learning Pipeline**
   * Deployed a lightweight Convolutional Neural Network (CNN) locally on an **NVIDIA Jetson Nano** 4GB Developer Kit.
   * Optimized the model inference using **NVIDIA TensorRT (FP16)** to run weed classification on the robot itself, within the board's limited memory.

3. **Multi-Parameter Sensor Calibrations**
   * Calibrated an **Amici Sense** multi-parameter soil probe (monitoring pH, soil moisture, temperature, and fertility) over a UART bus.
   * Implemented custom EMI signal shielding and optoisolators to prevent electrical noise interference from high-current DC brushless hub locomotion wheels.
