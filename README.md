# ProTimer for OBS

A timer source and control dock for OBS Studio. Run up to three timers, give a speaker another minute and advance your rundown without putting controls on the program feed.

**0.4.1 evaluation prerelease** · **[GitHub Sponsors · $3 once](https://github.com/sponsors/srdjankotarlic/sponsorships?tier_id=700558)** · or [itch.io](https://srdjankotarlic.itch.io/protimer-for-obs?utm_source=github&utm_medium=referral&utm_campaign=protimer_for_obs&utm_content=readme)

[See the 18-second demo and try the browser preview](https://srdjankotarlic.github.io/protimer-for-obs/)

[Installation, routing and recovery guide](SETUP.md) · [Windows stress test results](WINDOWS-TESTING.md) · [Verify download checksums](SHA256SUMS.txt)

**For evaluation.** This prerelease is not qualified for live production. The Windows tests used CPU rendering and heavy workloads caused missed frames and scene cuts. Physical Windows GPU performance remains unverified.

![Live countdown adjusted by one minute](assets/add-minute.gif)

## Set up a rehearsal scene

1. Install the plugin for your platform with OBS closed. Open OBS and create a rehearsal scene.
2. Choose **Sources → + → ProTimer**, then **Create new → OK**.
3. Choose **Docks → ProTimer**. Drag the dock beside Sources or Audio Mixer, or leave it floating.
4. Select **T1** and press **Start**. Try **+1m** during the countdown. **Restart** starts again immediately. **Reset** returns to the starting time and stops.
5. Choose **Control ↗** for the full window. Paste a two-column rundown with speaker names followed by durations. The rundown drives T1.

## Routing

All ProTimer sources in one OBS session share T1, T2 and T3. Choose what goes on air with **Show in this source**. The T1, T2 and T3 buttons select which timer you control. Renaming an OBS source does not change its timer. Group actions can affect several timers. Blackout affects every ProTimer source.

Both platforms include the same dock and a separate Control window. Mac also embeds the full controls in source Properties. Windows uses the standard OBS Properties panel.

## Changes in 0.4.1

- Each countdown uses its own deadline, correcting a display delay of up to nearly one second when starting between whole seconds.
- The hidden Control window redraws less often while timer commands and rundown cues continue to run.
- The Windows video receive buffer is limited to 1 MiB to prevent unbounded queue growth under heavy load.

## Downloads and test coverage

1. **[GitHub Sponsors · $3 once](https://github.com/sponsors/srdjankotarlic/sponsorships?tier_id=700558)** — use a personal GitHub account. Accept the private repository invitation, then [open your downloads](https://github.com/protimer-downloads/protimer-for-obs-installers/releases/tag/v0.4.1).
2. **[itch.io](https://srdjankotarlic.itch.io/protimer-for-obs?utm_source=github&utm_medium=referral&utm_campaign=protimer_for_obs&utm_content=install)** — no GitHub account needed. Use the download link in your receipt.

A single US$3 payment includes both installer ZIPs and the matching source archive. This plugin is sold separately from the [standalone ProTimer app](https://github.com/srdjankotarlic/protimer). The builds were tested with OBS Studio 33.0.2. Your system may restrict installation.

Already paid? Use your original GitHub invitation, itch.io receipt or Gumroad library.

**Apple Silicon Mac, macOS 13 or later.** The installer uses a local signature without Apple Developer ID or notarization. A local recording test with three 1080p sources and 500 scene changes logged no rendering skips in 3,649 frames and one encoder skip.

**Windows x64.** The installer is unsigned. Automated checks covered installation, upgrade, timer controls, recording, playback and uninstall on Windows Server 2022 virtual machines. In a 626.8-second CPU-only test with three 4K inputs and 1080p60 recording, OBS reported 91.4% rendering lag and 16.6% encoding skips. The recording showed 365 of 400 requested cuts. The final run exited cleanly. A separate diagnostic run timed out while finishing a recording.

Read the [Windows test conditions and limitations](WINDOWS-TESTING.md). Rehearse on the target machine and keep an independent timer available.

[Watch the independent timer walkthrough](https://srdjankotarlic.github.io/protimer-for-obs/assets/three-timer-guide.mp4)

ProTimer for OBS is independent of OBS Studio and separate from standalone ProTimer.
