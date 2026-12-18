---
title: "Tempus Privacy Policy"
layout: "single"
url: "/tempus/privacy/"
summary: "Privacy policy for Tempus, a world clock and time zone converter for iPhone, iPhone Duo, iPad, and Apple Watch"
ShowToc: false
ShowBreadCrumbs: false
ShowReadingTime: false
ShowShareButtons: false
comments: false
---

**Effective date:** December 16, 2026
**Developer:** Viktor Gamov (viktor@gamov.io)

Tempus is a world clock and time zone converter for iPhone, iPhone Duo, iPad, and Apple Watch. This policy explains what data the app handles and where it goes.

## Summary

- Tempus has **no user accounts**, **no advertising**, **no analytics**, and **no third‑party SDKs**.
- The developer does not receive or sell your clocks, contacts, or time zone updates.
- Your clocks and preferences stay on your devices and, if you enable sync, in your private iCloud database.
- Pair with Partner is optional. It uses a separate, private iCloud share to send your time zone and the time it changed to the person you pair with.

## Data the app stores

| Data | Where it is stored | Why |
|------|--------------------|-----|
| Clocks you add (city, time zone, custom name, emoji, color tag, order) | On device (SwiftData) and, when iCloud is enabled on your device, in your **private** iCloud (CloudKit) database | To show your clocks and keep them in sync across your iPhone, Apple Watch and other devices signed into your iCloud account |
| Preferences (12/24‑hour format, analog/digital, weather units, indicator colors, working hours) | On device; some preferences sync via iCloud | To remember how you like Tempus to look and work |
| Cached weather for the cities you added | On device, in the app's container shared with the widget and watch app | To show weather without refetching it every time you open the app |

We (the developer) have no access to your iCloud data. Apple's [iCloud privacy](https://www.apple.com/legal/privacy/) terms apply to data stored in your iCloud account.

## Pair with Partner

You can invite one person through Apple’s sharing sheet. You each need a separate iCloud account. Apple manages the invitation and may show participants the names and identities associated with their iCloud accounts. Check the recipient before sending. When you open an invitation, Tempus asks you to choose Join Pair or Not Now before anything is shared. Not Now changes nothing.

With Pair Nearby, Tempus uses Local Network access to let nearby phones discover the name you choose. Over a connection that Apple's Multipeer Connectivity encrypts, the two phones first exchange only those names, random values and a hash of each iCloud account that cannot be read until both reveal it, enough to show four emoji. The random values exist only for that attempt and are never stored. After you both confirm the same code, each phone sends its iCloud user record identifier, which the other phone checks against the code.

Once paired, each phone shares its time zone identifier and the time of the change through CloudKit. Your time zone can suggest your region or a change in travel plans. Tempus doesn't share your GPS location and does not use location for pairing. The app may send updates while open, in the background, or when a widget refreshes. Connectivity and system scheduling can delay delivery. If you allow notifications, the device can show a local alert when your partner's time zone changes.

### How Tempus uses iCloud identifiers for pairing

Apple's iCloud user record identifiers are opaque strings that do not contain your name. Tempus uses your partner's identifier, and the participant identifier CloudKit assigns to them, to:

- address the private invitation to the one person you confirmed (with Pair Nearby, it is saved as soon as you both confirm, so the invite stays reserved for that person until they join or you cancel it);
- recognize that partner afterwards: only updates written by them are applied, and sending stops if anyone else appears on the share;
- confirm before each send that this phone is still signed in to the same iCloud account, and stop sending if it is not.

These identifiers are stored on the device in Tempus's own files, together with the pair's sync progress. If iCloud's reply to Join Pair is lost, Tempus also keeps a private note of that pair (no link) so Check Pairing Status can find out whether you joined; Leave This Join removes it.

Tempus shares a limited record with its widget, in a container on this device that only Tempus and its widget can read:

- this phone's own iCloud identifier and the pair's private iCloud zone name;
- on the partner who joined, the iCloud identifier of the person who sent the invite, which is part of that zone's address;
- a one-way fingerprint of the partner's identifiers, so the widget can check the pair before it sends;
- the unsent time zone and when it changed, and a time-limited permission to send it;
- a copy of the last record the widget sent, including the metadata iCloud attaches to it, which the app then imports.

The clock that shows your partner carries a link value derived from the pair's zone name. It syncs to your other devices through your own private clock sync.

Tempus records a time zone change only after it confirms this phone is still signed in to the pair's iCloud account. A change recorded while offline keeps its original time and is sent later; while sharing is paused it stays on the device. When you unpair, cancel an invite or stop sharing an invite, Tempus removes the pairing files and the widget's record and asks iCloud to end the share. If it can't, Settings says whether sharing may continue and keeps a Retry until it succeeds. If storage is full, Unpair keeps the pair, stops the widget from sending where it can, and says so.

If Tempus can't open its data on a launch, it stops the widget from sending until it can check the pair again. If it can't confirm that, a banner says your time zone may still be shared and offers Try Again.

In **Settings → Pair with Partner**, Pause Sharing stops new outgoing updates from this device. A transfer already submitted may finish. You can still receive changes. Resume Sharing sends your current time zone. Unpair ends the share and keeps the last clock as an ordinary clock. If either phone is offline, removal can take time. Reconnect and choose Retry Unpair if prompted. Unpairing cannot remove information someone already saw or saved.

## Data sent to Apple services

- **Weather.** When weather is enabled, Tempus asks **Apple Weather (WeatherKit)** for conditions at the coordinates of the *cities you added*. Tempus does not request or use your device location. Apple's [WeatherKit attribution and legal terms](https://weatherkit.apple.com/legal-attribution.html) apply.
- **iCloud.** If iCloud is enabled, your clocks and preferences sync through Apple's CloudKit service in your private database.

Pairing uses Apple’s CloudKit sharing service separately from private clock sync. You can use the other clocks without pairing.

## Permissions

- **Calendar (write only).** When you export a meeting from the Meeting Finder, Tempus asks for *write‑only* access to add that single event with its time zone information. Tempus never reads your existing events. You can also export an .ics file instead of granting calendar access.

## Apple Watch, widgets and complications

The watch app, complications and Home Screen widgets read the same clock data from the app's shared container or from the watch's own copy synced via Watch Connectivity. The Home Screen widget can also send a pending time zone update for an active pair.

## Children

Tempus is not directed at children under 13 and does not knowingly collect information from anyone.

## Your choices

- Delete a clock to remove it from your clock list and iCloud. Use Unpair to end sharing with another person.
- Turn off iCloud for Tempus in iOS Settings › [your name] › iCloud › Apps Using iCloud to stop syncing.
- Delete the app to remove all local data.

## Changes

We will update this page when the policy changes and update the effective date above.

## Contact

Questions about privacy: **viktor@gamov.io**
