---
title: "CATIA & DELMIA Design DX Automation Suite"
subtitle: "6 production Excel VBA engineering tools automating 3D CAD configuration, assembly tree organization, spot-welding robot tag generation, and interference checking."
period: "2026"
category: "Design DX & Robotics Simulation Tooling"
impact: "Compressed 1-day to 1-week manual workflows into instant one-click or 5-minute automated runs"
stack: ["Excel VBA", "CATIA V5", "DELMIA", "CAD Automation", "Spot-Welding Simulation", "Interference Checking"]
order: 1
---

## Overview

In automotive production engineering, repetitive 3D CAD setup, large-assembly file organization, and robotic spot-welding simulation preparation frequently consume days or weeks per line. To eliminate bottlenecks and standardize deliverables, I designed and built a suite of **6 Excel VBA automation tools** that directly drive **CATIA V5** and **DELMIA** from structured engineering spreadsheets.

> *Note: Client names, internal plant/line identifiers, and proprietary CAD geometries are omitted to preserve confidentiality. All metrics reflect real production workflow reductions.*

## Summary of Delivered Tools

| # | Tool Name | Target Software | Engineering Capability | Time Reduction |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **SPW Generator** | DELMIA + Excel | Batch-generates 300–600 spot-welding robot tags, prepares isolated WORK/JIG/GUN data copies, inserts welding guns at tag poses, and runs automated interference checks. | **~1 week → ~5 min** |
| 2 | **Auto-Tree** | CATIA V5 + Excel | Bulk-edits properties (names, positions, tree ordering) across massive CATIAProducts (thousands to 100k+ occurrences) and exports into standardized subfolder hierarchies. | **~1 week → 10–60 min** |
| 3 | **Light Curtain Configurator** | CATIA / DELMIA | Parametric bracket & stand generator supporting Keyence GL-R and GL-V safety sensors; dynamically toggles sensor visibility based on stand height input. | **1 day → Instant** |
| 4 | **Laser Sensor Configurator** | CATIA / DELMIA | Generates ready-to-save 3D laser sensor assemblies from Excel inputs (height, mounting angle, foot type, and detection angle). | **1 day → Instant** |
| 5 | **Locator-Concept Creator** | CATIA / DELMIA | Generates and batch-edits jig workpiece support concepts (clamp, no-clamp, pin, guide) from coordinates, angles, dimensions, and offsets. | **1 day → Instant** |
| 6 | **Sphere-Weight Creator** | CATIA / DELMIA | Computes sphere radius, volume, and density from Center of Gravity (COG), material (iron/aluminum), and mass to guide robot gripping and payload planning. | **1 hour → Instant** |

## Deep Dive: SPW Generator (Robotic Spot-Welding & Interference Pipeline)

A single automotive body-in-white project routinely contains **300 to 600 spot-welding points**. Manually creating DELMIA tags, duplicating reference assemblies, mounting welding guns at each point, and checking for collisions against the workpiece and jig traditionally required several days to a full week.

The **SPW Generator** automates the entire end-to-end validation pipeline:
1. **Batch Tag Generation**: Reads target weld coordinates and orientations from Excel and creates up to 600 DELMIA tags in 3–4 minutes.
2. **Non-Destructive Data Preparation**: Automatically copies `WORK`, `JIG`, and `GUN` data into newly created working folders so original master assemblies remain untouched.
3. **Automated Interference Checking**: Positions the welding gun at each generated tag and executes automated collision/interference checks between `GUN` and `WORK + JIG`, immediately flagging which tag orientations require adjustment.

## Deep Dive: Sphere-Weight Creator (Robot Payload & COG Modeling)

When programming industrial robots to grip, transfer, or manipulate heavy workpieces and tooling, accurate Center of Gravity (COG) and total mass representation inside the 3D environment is essential. Given only target `(X, Y, Z)` coordinates, material selection (iron or aluminum), and target weight in Excel, the tool automatically calculates the required sphere radius, volume, and material density and generates the weighted sphere directly inside CATIA or DELMIA.
