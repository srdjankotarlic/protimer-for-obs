# Windows test status

ProTimer for OBS remains a prerelease. Version 0.4.1 is prepared for controlled testing. The store downloads currently contain 0.4.0.

The new build limits the video receive queue to 1 MiB and yields between read batches. It also reduces work in the hidden Control window and corrects a display delay caused by rounding the time before calculating countdown digits.

## What was tested

The functional checks used OBS Studio 33.0.2 on Windows Server 2022 x64 virtual machines with two logical CPUs, Microsoft Basic Render Driver software rendering and x264 recording. They include installation and upgrade, each timer's transport controls, recorded pixels, scene changes, temporary sources, live adjustments, zero alerts, closing Control and OBS, and removal.

A 626.8-second run with three 3840 × 2160 sources completed with clean OBS and Control exits. OBS working set peaked around 524 MiB. Its private memory near 55, 296 and 600 seconds was 480, 450 and 486 MiB. An earlier unbounded run had exceeded 5 GiB and failed to close within 90 seconds.

These results confirm the queue protection under that load. They do not qualify the machine for a show. In the final long recording, 91.4% of rendering frames and 16.6% of encoding frames were skipped. Of 400 requested cuts, 365 appeared in the recorded video. A different diagnostic run did not finish shutting down while the recorder was finalizing. That failure remains part of the evidence.

A matched 1080p30 run on one AMD machine improved from 3.1% rendering delays with 0.4.0 to 0.5% with 0.4.1. The new file showed all 122 digit changes for each timer and all 61 cuts. A combined-source test on a different Intel machine remained overloaded. The results vary with the hardware and workload.

## Before a live event

Performance with a physical Windows GPU has not been verified here. [OBS requires a compatible DirectX GPU and notes that the minimum requirements do not guarantee every recording configuration](https://obsproject.com/kb/system-requirements/).

Rehearse on the event computer with its actual GPU, encoder, sources, output resolution and frame rate. Watch rendering and encoding lag separately in OBS Stats. Keep an independent backup timer available. Neither version is certified to run without stalls at maximum load in every Windows configuration.

The Mac package uses a local signature without Apple notarization. Windows setup is unsigned. System policy may restrict installation.
