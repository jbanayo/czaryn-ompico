---
title: "Human Movement Imitation on NAO Humanoid"
subtitle: "Real-time 3D skeletal tracking and humanoid motion retargeting pipeline built in C++, Python, and ROS at TUAT Mizuuchi Laboratory."
period: "2018 – 2020"
category: "Humanoid Robotics & 3D Vision"
impact: "Published at IEEE HNICEM 2021 & James Dyson Award 2020 Entry"
stack: ["ROS", "C++", "Python", "NAO Humanoid", "NAOqi", "Choregraphe", "Intel RealSense", "Kinect", "OpenNI", "NUITRACK"]
order: 4
---

## Overview

During my robotics research internship at **Mizuuchi Laboratory of Robotics (Tokyo University of Agriculture and Technology)**—and subsequently expanded into my undergraduate thesis at De La Salle University—I built a real-time **human movement imitation system** on the **NAO humanoid robot** for interactive robotic therapy.

## Technical Implementation
- **3D Depth Sensor Benchmarking**: Evaluated multiple RGB-D cameras including **Microsoft Kinect**, **ASUS Xtion PRO LIVE**, **DepthSense**, and **Intel RealSense** under varied tracking conditions.
- **Skeletal Tracking Pipeline**: Extracted real-time human joint poses using **OpenNI** and **NUITRACK** SDKs.
- **ROS & Humanoid Control Integration**: Translated human joint trajectories into safe, executable NAO joint commands using **C++**, **Python**, **ROS**, **NAOqi**, and **Choregraphe**, validating motion fidelity directly on the physical humanoid.

## Publication
- *Human Movement Imitation for Robot Therapy using NAO* — IEEE HNICEM 2021 (DOI: `10.1109/HNICEM54116.2021.9731985`) & James Dyson Award 2020 Entry.
