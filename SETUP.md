# ProTimer for OBS 0.4.1 · Setup

This prerelease was tested with OBS Studio 33.0.2. One US$3 purchase includes the Apple Silicon Mac installer, the Windows x64 installer and a separate archive of the matching source code.

## Install

Quit OBS first, including any second instance. Leave your existing standalone ProTimer installation alone. Download the installer for your platform from the store where you purchased it.

**Mac with Apple Silicon, macOS 13 or later** — Extract the Mac ZIP in Finder. Double-click **Install ProTimer for OBS** and choose **Install**. Updates keep a backup in your user OBS folder. This build is locally signed without Apple Developer ID or notarization. See [Apple’s guide to opening Mac apps](https://support.apple.com/en-us/102445) if macOS blocks it.

**Windows x64** — Extract the Windows ZIP. With OBS closed, run `ProTimer-for-OBS-0.4.1-Windows-x64.exe` with an administrator account. Choose **Install**, then **Finish**. This installer is unsigned. Your system or administrator may prevent installation. It installs for all users of the standard desktop version of OBS.

Keep security protections enabled. Only install files you can verify. Neither package includes OBS Studio. Intel Macs, Windows on Arm and portable OBS setups have not been tested.

## Rehearsal

1. Launch OBS normally. In a rehearsal scene, choose **Sources → + → ProTimer → Create new**.
2. Set **Show in this source** to **T1**. Click **OK**. In **Docks → ProTimer**, drag the title bar beside **Sources** or **Audio Mixer**. If the layout is locked, uncheck **Docks → Lock Docks** first.
3. Choose **T1 → Presets → 5 min → Start**. Check that the number moves in Preview. Add a minute with **+1m**. **Reset** stops and restores the starting value. **Restart** starts from the beginning.
4. Select T2 and enable it. Add a new source for the second feed and pin it to T2. Repeat for T3. Pausing T2 should leave T1 and T3 running. A source name does not select a timer.
5. Choose **Presets → Float panel** to detach the dock or **Dock in OBS** to put it back. **Control ↗** opens the separate operator window. The same window is available at the bottom of source Properties.
6. Try Blackout and Restore off air. Blackout applies to every ProTimer source. Group commands affect enabled timers. Rundown cues are assigned to T1.

All sources in one OBS process share three timers. The dock has its own active tab. Always check it before pressing a transport button. The Mac Properties window includes the full control panel. Windows uses native OBS properties and the full Control window.

Live commands take effect immediately. Cancel in Properties affects the source settings only. If OBS asks to save changes, finish that choice before quitting. A second quit may be ignored while the prompt is open.

## Check performance before a show

Windows testing used virtual machines with software rendering. Under the heaviest load, OBS missed rendering deadlines and the recording omitted scene changes. Performance on physical Windows GPUs remains unverified. This prerelease is not qualified for live production.

Record a rehearsal on the event machine with the actual scenes, encoder, frame rate and output resolution. Open **Stats** in OBS to check rendering lag and encoding lag separately. Play the recording back and check the timer digits, scene cuts and adjustments. Keep an independent backup timer available.

[Windows test results and shutdown limits](https://github.com/srdjankotarlic/protimer-for-obs/blob/main/WINDOWS-TESTING.md)

## Recovery

If the dock shows **Connecting…**, open Control again and check the remaining times before returning to air. If the source is missing, check the OBS version, processor architecture and **Help → Log Files → View Current Log** for ProTimer. Restart OBS normally after a safe-mode session.

On Mac, quit OBS and use **Finder → Go → Go to Folder**. Open `~/Library/Application Support/obs-studio/plugins/` and move only `protimer-obs.plugin` out of this directory. To roll back, restore the previous bundle from the dated ProTimer backup one folder up.

On Windows, close OBS and remove **ProTimer for OBS** in **Settings → Apps → Installed apps**. Run the previous installer if you need to roll back.
