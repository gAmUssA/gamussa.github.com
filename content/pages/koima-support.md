---
title: "Koima Support"
layout: "single"
url: "/koima/support/"
summary: "Support, FAQ and known limitations for Koima, a smart nap timer for Apple Watch"
ShowToc: false
ShowBreadCrumbs: false
ShowReadingTime: false
ShowShareButtons: false
comments: false
---

Koima is a nap timer for Apple Watch. Pick a length, rest, and near the end it watches for movement and wakes you as you start to stir.

## Contact

Email **support@gamov.io** with your watchOS version, the app version (Settings › About in the app) and a short description of what happened. We aim to reply within a few business days.

If you are reporting a missed or late wake, please include the nap length, whether a Focus was on, whether the watch was on silent, and whether the iPhone backup alarm was turned on.

## Frequently asked questions

**How do I start a nap?** Open Koima on your watch and tap a length — 10, 20, 30 or 60 minutes. The countdown ring shows the time remaining and the time you will wake.

**How does the smart wake decide when to wake me?** For the last few minutes before your chosen time, Koima watches wrist motion. Sustained movement reads as you starting to surface, and it wakes you then. If you stay still through that window, it wakes you at the time you picked.

**Can I change the length mid-nap?** Yes. Use the −5 and +5 buttons on the nap screen. Stop asks you to confirm, so you cannot end a nap with a stray tap.

**Do I need my iPhone nearby?** Not for a normal nap. The watch app runs independently. Phone Alarm, the optional backup on your iPhone, does need your paired iPhone in range.

**What does Koima do with my health data?** With your permission it reads heart rate from Apple Health during the nap, and saves the nap as sleep when it completes, with details such as when the timer started and when you appeared to fall asleep. On iPhone it reads the naps Koima saved. If you choose Show heart rate, it also reads heart rate for the time of the nap you open. That data stays on your devices and in Apple Health. It is never used for advertising or marketing, never mined, and never shared. See the [privacy policy](/koima/privacy/).

**How do I see the details of a past nap?** Open History in the iPhone app and tap a nap. You see when it started and ended, and, when Koima recorded them, when you fell asleep and how the wake went. Tap Show heart rate to add the average, lowest and highest readings and a chart. Short naps may have few readings or none. Naps recorded before version 1.1 show fewer details.

**Does Koima work without Apple Health access?** Yes. Without it you lose the heart-rate readout, the sleep record, the iPhone nap history and the heart rate shown with a nap, but the timer and the smart wake work the same.

**Which wake guarantee should I choose?** Choose in Settings › Wake guarantee on the watch. *Standard* uses a smart-alarm session plus an alarm notification, so your notification permission and Focus settings matter. *Sport Mode* runs a Mind & Body workout session so watchOS keeps Koima awake for the whole nap; it counts toward your Activity rings and saves no workout. *Phone Alarm* has your paired iPhone ring 45 seconds after your wake time unless the watch already woke you or you stopped the nap; it needs Koima installed on the iPhone with alarm permission granted. The choice applies to your next nap.

**What is the orange line above the ring?** It appears only when the watch knows something is wrong with your wake guarantee: "Alarm blocked" (notifications off), "Sport degraded" (the workout session refused to start or ended), "Koima not on iPhone", "Phone Alarm queued" (the schedule has not reached the iPhone yet) or "Focus may block" (Time Sensitive alerts off for Koima). A blank line means the watch did its part; it cannot see whether the iPhone actually armed its alarm, so check the iPhone if that matters.

**What is the "how do you feel" card?** After a nap Koima asks once whether you feel better, the same or worse. The answer stays on the watch with that nap, is not sent anywhere, and does not change how Koima wakes you. Close or skip it and it will not ask again about that nap.

**What does the free tier include, and how do I cancel Koima Unlimited?** The free tier is the complete app, limited to three nap starts in any rolling seven days (a start counts even if you stop early; a nap already running is never cut off). Koima Unlimited removes the limit for $0.99 a month or $9.99 a year; the two plans are one subscription, so you can switch between them. Koima Lifetime removes the limit for a single payment of $29.99 and never renews; it is offered when you have no active subscription. These are US prices. To cancel a subscription, go on your iPhone to Settings › your name › Subscriptions; the current month or year runs to its end.

**How do I turn the alarm sound off?** In the app's settings, turn off the alarm sound to get wrist haptics only. Haptics alone are a gentler and less reliable wake — see the limitations below.

## Known limitations

These come from watchOS and your own settings, and Koima can't work around them. Read them before you rely on Koima for something that matters.

**Focus and notification settings can suppress the alarm (Standard mode).** Koima's alarm is backed by a time-sensitive notification. If notifications are turned off for Koima, or if the Focus you are using denies time-sensitive alerts, the alarm can be silenced or delayed. Koima cannot override that, and it cannot always detect it. Check **Settings › Notifications › Koima** on your watch and make sure notifications and Time Sensitive alerts are allowed. Then, on your iPhone, open **Settings › Focus**, choose the Focus you nap with, tap **Apps**, and allow Koima or turn on Time Sensitive Notifications.

**Silent mode and volume affect the wake.** The alarm tone plays through the watch speaker. Silent mode, a low volume, or audio routed to connected Bluetooth headphones that you are not wearing can all mean you do not hear it.

**An unacknowledged wake stops on its own.** If you do not respond, the buzzing and tone stop after about two and a half minutes; the summary waits for you.

**Phone Alarm mode needs a paired iPhone in range.** If your iPhone is out of Bluetooth and Wi-Fi range, off, or has not granted alarm permission, the backup alarm may not be scheduled. Treat it as a backup to the watch alarm and don't rely on it alone.

**The smart wake guesses from movement and does not measure sleep stages.** Koima infers that you are starting to stir from wrist movement in the final minutes. It is not a clinical sleep tracker.

**Battery and background limits apply.** watchOS decides how much time an app gets in the background. Low Power Mode, a very low battery, or the system reclaiming resources can affect a nap in progress.

**Do not use Koima as a medical device or as your only alarm for something critical.** It is a nap timer. For anything you must not miss, set a second alarm.

## Privacy

Read the [privacy policy](/koima/privacy/). Koima has no accounts, ads, analytics or tracking, and no server.
