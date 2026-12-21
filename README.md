# ProTimer for OBS

A timer source and control dock for OBS Studio. Run up to three timers, give a speaker another minute and advance your rundown without putting controls on the program feed.

**0.4.0 prerelease · US$6** &nbsp; [Gumroad](https://kotagimna.gumroad.com/l/protimer-for-obs) · [itch.io](https://srdjankotarlic.itch.io/protimer-for-obs)

[See the 18-second demo and try the browser preview](https://srdjankotarlic.github.io/protimer-for-obs/)

[Installation, routing and recovery guide](SETUP.md)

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

## Prerelease

The US$6 package covers Mac and Windows. Check [current availability and installer notes](https://srdjankotarlic.github.io/protimer-for-obs/#price) before buying.

The Mac prerelease targets Apple Silicon and has been tested locally with OBS Studio 33.0.2. It has no Apple Developer ID signature or notarization.

Windows x64 prerelease. Automated installation, upgrade, OBS and uninstall checks passed on Windows Server 2022 x64 with OBS Studio 33.0.2. The installer is unsigned. Your system may block installation. Rehearse with your own scene collection before using ProTimer live.

ProTimer for OBS is independent of OBS Studio and separate from standalone ProTimer.

### Test conditions

The Windows Server test machine used software rendering. During a three-source recording at 960 × 540, OBS reported 150 delayed frames out of 428. All three timers advanced during playback. A second Windows Server machine recorded three standard OBS text sources, three ProTimer inputs and one combined ProTimer input twice each. OBS reported two rendering delays in 958 frames with standard text and none across 1,914 ProTimer frames. All three configurations experienced some encoder skips. The machines and workloads differed. Performance with a dedicated Windows GPU remains unverified. Rehearse on the computer that will run the event.

The $6 purchase includes both installer packages and the matching source archive. [Verify download checksums](SHA256SUMS.txt).

[Watch the independent timer walkthrough](https://srdjankotarlic.github.io/protimer-for-obs/assets/three-timer-guide.mp4)
