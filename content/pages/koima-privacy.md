---
title: "Koima Privacy Policy"
layout: "single"
url: "/koima/privacy/"
summary: "Privacy policy for Koima, a smart nap timer for Apple Watch"
ShowToc: false
ShowBreadCrumbs: false
ShowReadingTime: false
ShowShareButtons: false
comments: false
---

**Effective date:** December 24, 2026
**Developer:** Viktor Gamov (support@gamov.io)

Koima is a nap timer for Apple Watch, distributed as an iPhone app that embeds the watch app. This policy explains what data the app handles and where it goes. Items marked *1.1* apply from Koima version 1.1.

## Summary

- Koima has **no user accounts**, **no advertising**, **no analytics**, and **no third-party SDKs**.
- We do not collect, sell, or share personal data. We never see your data.
- Health data stays on your devices and in Apple Health.
- There is no Koima server. Nothing is uploaded to us, because there is nowhere to upload it to.

## Health data

Koima uses Apple's HealthKit framework on **both** the Apple Watch and the iPhone. Health access is optional, you grant it separately on each device, and you can revoke it at any time.

| Device | Health data | Direction | Why |
|--------|-------------|-----------|-----|
| Apple Watch | Heart rate | **Read** during a nap | To show a live reading on the countdown and an average in the post-nap summary |
| Apple Watch | Sleep analysis | **Written** once, when a nap completes | To record the nap in Apple Health alongside the rest of your sleep |
| iPhone | Sleep analysis | **Read** | To show your nap history in the iPhone app |
| iPhone (*1.1*) | Heart rate | **Read** only after you choose Show heart rate, and only for the start-to-end time of the nap you open | To show that nap's average, lowest and highest heart rate and a chart |

Koima records completed naps as sleep samples in Apple Health from the Apple Watch app. On iPhone, Koima's nap history uses only the sleep samples created by its Apple Watch app.

From *1.1*, a nap's sleep sample also carries facts about that nap, when they are known: when the timer started, when it was due to end, when you appeared to fall asleep, how the wake happened, and the wake guarantee mode. If Koima could tell when you fell asleep, it may also write an In Bed entry covering the whole nap. These are saved in Apple Health with the nap, so other apps you allow to read Sleep may be able to see them.

### What "only Koima's own records" actually means

**Apple Health grants Sleep access for the whole category.** iOS provides no way to grant an app access to only the sleep samples that app wrote. So when you allow Koima to read Sleep on your iPhone, you are granting access to sleep data in Apple Health that you permit, which may include sleep recorded by Apple Watch itself or by other apps.

**Koima narrows that itself.** It asks Apple Health only for samples whose source is Koima's own Apple Watch app, and it checks that source again before anything is shown to you. Sleep from any other source is not displayed, not retained by Koima, and not sent anywhere.

Koima applies that filter in its own queries. iOS does not enforce it, so the permission you grant stays broad.

The iPhone app keeps **no copy of your nap history**. It reads from Apple Health each time you open the history and holds the results only while you are looking at them. The watch app keeps its own log of recent naps, described under [Post-nap feedback](#post-nap-feedback).

### Heart rate on iPhone (*1.1*)

Heart rate works differently from Sleep. Koima does not create heart-rate readings, so it cannot limit itself to its own.

- **The permission covers all heart-rate data** you allow in Apple Health. iOS has no narrower option.
- **Koima limits itself by time.** It reads heart rate only while you have a nap open, and only between that nap's start and end. It never reads heart rate for the whole history list or in the background.
- **Readings from any source in that time are included**, such as Apple Watch or another heart-rate app or device.
- **The iPhone app keeps none of them.** They are held in memory while the nap is open.
- Nothing is read until you choose **Show heart rate**. That choice then applies to other naps you open.

Your sleep and heart-rate data remain on your devices. Koima does not send Health data to any server, use it for advertising or marketing, or share it with third parties.

In detail:

- It **stays on your devices and in Apple Health**. It is not transmitted to the developer or to any third party.
- It is **never used for advertising or marketing purposes**.
- It is **never used for data mining**, and never sold or shared with third parties, including data brokers.
- It is used only to provide the nap features described above.

### Revoking Health access

You can review Koima's Health permissions at any time in the Health app on your iPhone, under **Sharing › Apps**. Koima on Apple Watch and Koima on iPhone each ask for the access they need.

- Turning off **Sleep** access for the Apple Watch app stops new naps being written to Apple Health. It does **not** remove naps already saved, or stop the iPhone app reading them.
- Turning off **Sleep** access for the iPhone app stops the nap history being read and displayed. It does **not** stop the watch writing new naps.
- Turning off **Heart Rate** access stops Koima reading heart rate. If Koima is listed more than once, turn it off in each place.

The nap timer, the smart wake and the alarm keep working without any Health access. What you lose is the heart-rate readout on the watch, the Health record, the iPhone nap history and the heart-rate section of a nap.

## Wake guarantee modes

Koima has three wake guarantee modes. Each is chosen on the watch and applies to the next nap.

| Mode | What runs | What data moves |
|------|-----------|-----------------|
| Standard | A smart-alarm runtime session on the watch plus a local alarm notification | Nothing leaves the watch |
| Sport Mode | A Mind & Body workout session on the watch keeps Koima running for the whole nap; it counts toward your Activity rings and no workout is saved to Apple Health | Nothing leaves the watch |
| Phone Alarm | A backup alarm scheduled by the Koima iPhone app, see below | The alarm's identifier and fire time, watch to your own iPhone |

During a nap the watch may show a short status line (for example "Alarm blocked") derived from the permissions and state it can see on the device. That status is computed on the watch and not recorded anywhere.

## Post-nap feedback

After a nap, Koima asks once how you feel, and may ask whether the wake felt early. The watch keeps a log of up to 200 of your most recent naps, whether or not you answer. Each entry holds:

- your answers, or that you skipped them, and when
- the nap's identifier, start time, planned and actual wake times, length and wake guarantee mode
- when you appeared to fall asleep and your average heart rate, when known
- the app version

The log is stored **only on the watch**, and Koima deletes the oldest entries as new ones are added. It is never transmitted, never used to train anything, never shared, and never used to change how Koima wakes you. Deleting the app removes it.

## Motion data

During a nap, while Koima is running, it reads the watch's accelerometer to estimate when you fall asleep and to notice when you begin to stir. The readings are used in the moment, on the watch, and are not stored. The estimated time you fell asleep may be saved with the nap, as described above.

## Phone Alarm mode

Phone Alarm mode is optional and off unless you turn it on. When it is on, Koima sends the alarm's **identifier and its fire time** from the watch to your **own paired iPhone**, over Apple's Watch Connectivity, so the iPhone can schedule a backup alarm. That information goes to your iPhone and nowhere else. No nap content, health data or personal information is included, and nothing is sent over the internet.

## Data the app stores on your device

| Data | Where it is stored | Why |
|------|--------------------|-----|
| The current nap (start time, wake time, chosen length) | On device, in the app's own container shared with the watch complication | To keep the countdown, the alarm and the complication in agreement, and to restore a nap if the app is relaunched |
| Preferences (wake style, alarm sound, wake guarantee mode, onboarding state) | On device | To remember how you like Koima to work |
| Nap-start count for the free tier (start times within the last seven days) | On device | To apply the free tier's three-starts-per-seven-days limit without any server |
| Last confirmed subscription (when it was confirmed and until when it counts) (*1.1*) | On device, on the watch | To recognise your purchase when the App Store cannot be reached |
| Post-nap log (your answers and the nap facts listed above) | On device, on the watch | To keep a private log of how naps went |
| Nap summary values (duration, average heart rate, time to settle) | On device, for the nap you just finished | To show the summary screen |

## Notifications

Koima schedules local notifications on your own device as the nap's alarm. They are created and delivered locally by iOS and watchOS. There are no push notifications and no notification server.

## Purchases

Koima Unlimited is an auto-renewing subscription sold through the App Store, billed monthly or yearly depending on the plan you choose. The free tier is the whole app, limited to three nap starts in any rolling seven days; Koima Unlimited removes that limit. From *1.1*, a one-time purchase, Koima Lifetime, removes it too. **Purchases are processed by Apple.** We receive no payment details — no card number, no billing address, no Apple Account identity. Apple's [privacy policy](https://www.apple.com/legal/privacy/) covers the purchase itself.

## What we do not do

- No accounts, sign-in or user profiles.
- No analytics, telemetry, crash-reporting SDKs or advertising SDKs.
- No tracking across apps or websites, and no data shared for tracking purposes.
- No location collection.
- No servers operated by the developer.

## Children

Koima is not directed at children under 13 and does not knowingly collect information from anyone.

## Your choices

- Revoke Health access in the Health app under Sharing › Apps. See [Revoking Health access](#revoking-health-access) above for what each one stops.
- Choose Standard or Sport Mode as the wake guarantee to stop any information leaving the watch.
- Delete a sleep sample in the Health app to remove that record.
- Delete the app to remove all local data.

## Changes

We will update this page when the policy changes and update the effective date above.

## Contact

Questions about privacy: **support@gamov.io**
