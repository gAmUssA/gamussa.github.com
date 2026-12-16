---
title: "Delta Shift | Overnight Mac monitoring for builds and coding agents"
layout: "delta-shift"
url: "/delta-shift/"
description: "Catch low disk space or a coding agent waiting for input while you're away from your Mac. Tour Delta Shift with a simulated fleet."
cover:
  image: "images/og/delta-shift-v1.png"
  alt: "Delta Shift. The night shift for your Macs. The app shows Discovery approaching its disk reserve while Codex waits for authentication."
screens:
  - id: storage
    name: Storage
    height: 2200
    title: "Where did the space go?"
    body: "Discovery has 18 GiB free. The forecast excludes the extra 8 GiB that macOS might be able to reclaim."
    detail: "Compare Poo scans to see which caches grew, or check Satellites for Xcode build data and simulators. You decide what to remove."
    alt: "Storage shows 18 GiB free, a 12 GiB reserve and 40 minutes left at the current rate. Satellites lists 16 GiB of simulators."
  - id: jobs
    name: Jobs
    height: 1640
    title: "Only one job needs a person."
    body: "The video encode is running, and Claude may have stalled. In the rex-build session, Codex is waiting for you to sign in."
    detail: "Send /jobs to your paired Telegram bot to get the Rex session and tab title when available. That tells you where to reconnect."
    alt: "Jobs on Discovery lists Codex waiting for authentication, a possible Claude stall and a video encode at 68 percent."
  - id: agents
    name: Agents
    height: 1876
    title: "Which tools failed?"
    body: "Two shell calls failed before the next one succeeded. A proposed edit still has no recorded outcome."
    detail: "With project hooks enabled, you can follow tool calls across Codex and Claude Code. The history leaves out prompts and command output."
    alt: "Agents lists seven actions across two sessions, including two failed shell calls followed by a successful one."
  - id: fleet
    name: Fleet
    height: 2300
    title: "Two Macs checked in."
    body: "Discovery has dipped below its reserve. Voyager has space to spare. Defiant missed its check-in, so its last reading is marked stale."
    detail: "Each Mac can publish to Kafka. One observer follows the fleet and flags missing readings, even when a Mac can't send its own alert."
    alt: "Fleet shows Discovery 1 GiB below reserve, Voyager 31 GiB above and Defiant marked stale."
  - id: trends
    name: Trends
    height: 1870
    title: "What happened overnight?"
    body: "Step through the captain's log to see when a disk fell below reserve and how many jobs needed input."
    detail: "The last reading looks better, but only two Macs reported. The chart tells you when a missing Mac could change the picture."
    alt: "Trends charts the lowest free space above reserve. A warning explains gaps in the fleet's coverage."
  - id: briefing
    name: Night Manager
    height: 1652
    title: "Start with the open incidents."
    body: "Night Manager, the AI supervisor in Delta Shift, puts the sign-in request first. The morning briefing also shows which processes wrote the most data."
    detail: "The briefing works without a model. For a second opinion on a possible stall, connect a local model through oMLX or Ollama. It can't run commands."
    alt: "Night Manager shows three open incidents, the Codex sign-in request and disk writes by Codex and the video encoder."
---
