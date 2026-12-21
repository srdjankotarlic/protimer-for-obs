# Windows testing · ProTimer for OBS 0.4.1

**This Windows prerelease is for evaluation. It has not been qualified for live production.** All Windows tests used CPU rendering. Performance on a physical Windows GPU remains unverified.

The unsigned Windows x64 installer was tested with OBS Studio 33.0.2 on Windows Server 2022 virtual machines with two logical CPUs, the Microsoft Basic Render Driver and x264 recording. Functional checks covered installation, upgrade, independent timer controls, recorded digits, scene cuts, adding and removing sources, live adjustments, zero alerts, shutdown and uninstall.

## What changed

A Windows video queue could grow without a limit when frames arrived faster than OBS could process them. The working set exceeded 5 GiB during an early stress test, and the process failed to exit within 90 seconds. Version 0.4.1 caps the receive buffer at 1 MiB and yields between batches so the application can process commands and shutdown requests.

The hidden Control window also redraws less often. Each countdown now uses its own deadline to calculate the digits. Previously, starting between whole seconds could hold the initial value on screen for almost an extra second.

## Results with the 0.4.1 installer

| Inputs and output | Test host | Findings |
| --- | --- | --- |
| Three separate 1080p inputs, 1080p30 recording, 122 seconds | AMD 7763 | OBS missed 19 of 3,698 rendering deadlines (0.5%). In a matched 0.4.0 run it missed 117 of 3,721 (3.1%). The 0.4.1 recording showed all 61 cuts and 122 digit changes per timer. The largest measured digit delay was 0.899 seconds. |
| One combined input, 1080p30 recording | Intel 8573C | OBS missed 1,346 of 3,735 rendering deadlines (36.0%). In the matched 0.4.0 run it missed 1,213 of 3,734 (32.5%). The recording showed all 58 cuts. |
| Three 3840 × 2160 inputs, 1080p60 recording, about 127 seconds | AMD 7763 | Rendering lag reached 84.2% and encoding skips reached 1.4%. The recording showed all 61 cuts. OBS and Control exited cleanly. |
| Three 3840 × 2160 inputs, 1080p60 recording, 626.8 seconds | Intel 8573C | Rendering lag reached 91.4% and encoding skips reached 16.6%. The recording showed 365 of 400 requested cuts. The last adjustment fell outside the recorded timeline. |

The recording analysis sampled timer digits ten times per second. It measures the recorded file and does not measure the physical display. Hardware and workloads differ across rows.

## Memory and shutdown

During the 626.8-second run, the OBS working set peaked near 524 MiB. Separate samples of its private memory at approximately 55, 296 and 600 seconds measured 480, 450 and 486 MiB. The earlier growth past 5 GiB did not recur in this run.

OBS and Control both exited normally after the long test. Shutdown took about 20.9 seconds, including roughly 20.4 seconds to finish recording. In a separate diagnostic run with the queue limit enabled, OBS failed to exit within 90 seconds after a quit request during recording finalization. The exact cause of that timeout remains unresolved.

## Before a show

Review the [OBS system requirements](https://obsproject.com/kb/system-requirements/). Rehearse on the event computer with its actual GPU, encoder, inputs, scenes, resolution and frame rate. Check rendering lag and encoding lag separately in OBS Stats. Review the recording for missing cuts, frozen digits or late adjustments. Keep an independent backup clock available.

[Installation and rehearsal guide](SETUP.md) · [Download checksums](SHA256SUMS.txt)
