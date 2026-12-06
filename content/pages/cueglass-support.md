---
title: "CueGlass Support"
layout: "single"
url: "/cueglass/support/"
summary: "Support for CueGlass, a native Mac teleprompter"
ShowToc: false
ShowBreadCrumbs: false
ShowReadingTime: false
ShowShareButtons: false
comments: false
---

Questions, bug reports and feedback: email [support@gamov.io](mailto:support@gamov.io). Tell me your macOS version and what you were doing. The source and issue tracker are on [GitHub](https://github.com/gAmUssA/CueGlass).

## Requirements

- macOS 14 or later. CueGlass runs on Apple silicon and Intel Macs.
- Follow Voice needs macOS 26 or later and microphone permission. It is hidden on earlier systems.

## What is still unverified

CueGlass is early. These items have automated tests but have not yet been checked by hand on real hardware:

- Full runtime behavior on macOS 14.
- Camera Dock clearance around physical camera housings, and how it behaves in screen recorders and display changes.
- Follow Voice and timed scrolling on hardware.
- Smoothness under sustained use, and behavior with external displays, Spaces and full-screen apps.

If you hit a problem in one of these areas, please tell me. That is the most useful feedback right now.

## Camera Dock and recording

The prompt may appear in screen recordings and full-display shares. CueGlass makes no claim about sharing a single app window. Test your recorder before a live session.

## Documents

CueGlass opens `.txt`, `.rtf` and `.cueflow` files. It keeps your original source and applies the look separately. Some advanced RTF elements may be simplified in the teleprompter view; the original stays in the document. This release does not sync between Macs.

## Getting CueGlass

The source is open under the MIT License. GitHub does not publish app binaries. The signed build is coming to the Mac App Store, and a TestFlight beta comes first; the invitation link will be posted on the [CueGlass page](/cueglass/). A local build from source is unsigned, so macOS may not open it.
