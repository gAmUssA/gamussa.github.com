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
deployments:
  - id: local
    name: One Mac
    width: 340
    height: 330
    title: "Can I close the dashboard?"
    body: "Yes. Enable the watcher at login and it keeps running after you quit the app. While you're signed in and the Mac is awake, it saves a reading to SQLite every minute."
    detail: "I use a private Telegram bot for disk warnings on my phone. This works without Kafka. When the Mac goes to sleep, the alerts stop too."
    alt: "The login watcher writes to SQLite on one Mac. The app and an optional private bot read that history."
    caption: "Optional Telegram alerts"
    link: "#forecast"
    action: "Try the disk forecast"
  - id: fleet
    name: Kafka fleet
    width: 398
    height: 340
    title: "What if the lead Mac sleeps?"
    body: "Voyager keeps reporting as long as it can reach Kafka. Run Kafka on a separate host or use Confluent Cloud. To add a Mac, set up its own relay and put its name on the fleet observer's roster."
    detail: "Discovery runs the only Telegram listener, so the bot stops answering `/fleet` whenever Discovery sleeps. To catch missed check-ins, run the heartbeat guard on another machine that stays awake."
    alt: "The relays on Discovery and Voyager publish independently to Kafka. A fleet observer and an optional Telegram listener on the lead Mac read from Kafka."
    caption: "Optional bot on the lead Mac"
    link: "#screen-fleet"
    action: "See the fleet dashboard"
  - id: analytics
    name: Analytics
    width: 357
    height: 454
    title: "Did disk pressure ease overnight?"
    body: "Check how many Macs reported in Trends. If Defiant stops checking in, the lowest disk margin can rise even though nobody freed any space. Only fresh readings count."
    detail: "One observer per Kafka topic prefix publishes three topics covering individual Macs, current fleet totals and historical totals. MCP gives agents read-only access to that history. I tested the [Lightning Tables](https://docs.confluent.io/cloud/current/topics/lightning-tables.html) SQL client locally and still need to verify it on Confluent Cloud."
    alt: "One observer turns Kafka state into reports for Trends and read-only MCP tools. A dashed arrow marks the optional SQL preview."
    caption: "SQL preview via Lightning Tables"
    link: "#screen-trends"
    action: "See last night's readings"
---
