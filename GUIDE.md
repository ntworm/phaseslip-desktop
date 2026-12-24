# PhaseSlip guide

Short version: the [README](../README.md).

## Requirements

- Ableton Live 12 Suite Beta (the extension is built against the Live 12 Extensions SDK 1.0.0-beta.0)
- Windows, or macOS with the Mac kit (not tested inside Live on a Mac)
- The release kit: the `PhaseSlip-Live-1.0.4.zip` download, with the `PhaseSlip-1.0.4.ablx` extension package and the Remote Script folder
- For development: Node.js 24 or newer, Python 3.10 or newer, npm

## Installation

Full instructions: [INSTALL.md](INSTALL.md) in English and [pt-BR/INSTALL.md](pt-BR/INSTALL.md) in Portuguese.

In short:

1. Close Live, extract `PhaseSlip-Live-1.0.4.zip` and open `Ableton Live/`.
2. Run `Install-PhaseSlip.cmd`. It installs the Remote Script into `User Library/Remote Scripts/PhaseSlip` and the extension into Live's extensions folder.
3. Open Live. In Preferences, under Link, Tempo & MIDI, pick PhaseSlip in Control Surface and leave Input and Output as None.

The Remote Script runs in the interpreter that ships with Live, so no separate Python installation is needed.

## How it works

1. Select the passage in the Arrangement and right-click the selected tracks.
2. Choose the PhaseSlip action (`PhaseSlip: Align phase` in the context menu). Live renders the selected passage of each track before the effects.
3. The panel opens as a single page with every track of the set, and the analysis runs by itself: it starts when the page opens and runs again whenever the `Reference` track changes. The page has two bars: the top bar carries the analysis (the `Source` of the sound, the `Reference` track, the mode of the cuts and the `↻ Reanalyze` button), and the console at the bottom carries the line of the segment and the three steps of the process. The timecode of the passage is in the ruler, taken from the first cue point of the Set (`TC hh:mm:ss:ff @ rate @ fps`). A cue point without a frame rate uses 23.976 fps, and a Set without cue points has no ruler.
4. The reading returns **segments**: parts of a clip, each with its own delay and, when the engine is not sure of it, its own reason. A clip with a constant delay is a single segment.
5. The line of the segment, in the console, carries the seal of the situation and a phrase that says what the engine saw, for example `Two readings fit here: +103 normal or +44 inverted. Listen to both.` While the analysis runs the seal reads `Analyzing` and the phrase reads `Measuring 3 of 12 clips.` The `Adjust` button, at the right of that line, opens the line of the adjustment: the value of the segment in samples, the steps that change it, the polarity, `Single slip`, `Back to suggestion` and `Zero`.
6. Listen to the original and the corrected version: the `▶ Play` button of the console starts and stops the preview, and `Original` and `Aligned` switch between the two. `Aligned` plays what `Apply N segments` would send to Live: accepted segments play with their delay, while refused segments and segments still under review play as they are.
7. Review the segments in doubt, one at a time. The `Review` button of the console takes the next one, `✓ Accept` marks it and goes to the next one, and `Don’t apply` leaves it as it is and goes to the next one. The keyboard does the same: `R` goes to the next segment to review, `Enter` accepts it and `N` refuses it.
8. Change what you want to change: drag the waveform of a segment to move its delay (hold Shift for a fine drag), click the box on the mark to accept the segment (and again to leave it out), double-click the waveform to cut the clip there, and press the `✕` on a cut to join the two segments back. `Switch to +44 inverted` appears when the engine found two readings for a clip with a single segment, and takes the other one. `Single slip`, in the line of the adjustment, takes the cuts out of the chosen clip; the mode of the cuts in the top bar (`Cuts`: `Suggested` or `One slip per clip`) does it for every clip at once.
9. The `Apply N segments` button of the console counts the segments that are ready, and the note beside it says how many clips the apply divides. Press it to write them. The window reopens with the segment that went to Live marked with a tick and the value that was applied.
10. `↻ Reanalyze`, in the top bar, runs the analysis again with the panel open: every clip is measured again on the audio the panel already has, and what you changed and did not apply is discarded. To read the Set again, close the panel and run the action once more.

## Source

The `Source` selector in the top bar says what the sound is, and it says how the pair is measured.

- **Auto**: measures every clip with the two recipes and keeps the one that gives the fuller sum of the two tracks. It is the default and asks for nothing. The recipe that lost still counts as a second witness of the polarity: when the two disagree on it and the reading that lost also fills the sum, the segment stays for review as `uncertain polarity`.
- **Dialogue**: the voice band recipe, from 150 Hz to 5 kHz with sharp peaks, for location sound: the boom and the lapel of a dialogue take, where people and microphones move.
- **Close mics**: the full band energy recipe, for the studio, where the mics stay put: vocal, guitar amp, bass, a drum with two mics.

Changing the source measures the set again, like `↻ Reanalyze`, and warns that what was changed and not applied is lost.

The bass check is always on and has no control. After the measurement, every clip is checked in the low end, from 20 to 200 Hz, against the sum of the set: the reference plus the tracks already checked, heaviest low end first. A slip that would take the low end out of the sum is replaced by the other recipe when that one holds the low end. When no recipe holds it, the clip stays as it is and says why: `Left as is: a slip here would take low end out of the sum.`

## Stereo pairs

Two tracks whose names differ only in the side mark (`L`/`R`, `Left`/`Right`, `E`/`D`, `Esq`/`Dir`, `Esquerda`/`Direita`) and whose sound confirms it move together: a delay between them of at most 2 ms, not inverted, low end correlated at least 0.5. The pair is measured by the mean of the two sides and takes one slip and one polarity for both, clip by clip. The clips of the two sides have to cover the same passage, with the same limits.

When the reference is one side of the pair, the other side stays put: it is paired with the reference, and the panel does not move it.

When the names say pair and the sound does not, or when two neighbouring tracks of a set of three or more sound like a pair without the names and the delay between them is above one sample, the panel asks in `Review`: `Separate` leaves the two tracks apart, `Together` moves them as one. The keyboard does the same, `N` and `Enter`. The two tracks get no suggestion until the answer comes.

The `Pair` select in the `Adjust` row makes a pair by hand or undoes it. The answers and the marks last while the panel is open, also after `↻ Reanalyze`, and are remembered the next time the panel opens on the same track names (stored in Live’s extension storage directory, not in the Set).

## Keyboard

The panel answers to these keys:

| Key | What it does |
| --- | --- |
| `Space` | Starts and stops the preview. |
| `R` | Goes to the next segment to review. |
| `Enter` | Accepts the chosen segment and goes to the next one. |
| `N` | Leaves the chosen segment as it is and goes to the next one. |
| `W` | Frames the whole passage. |
| `Z` | Frames the chosen segment. |
| `X` | Goes back to the previous zoom. |
| `+` | Zooms in. |
| `-` | Zooms out. |

The focus decides who gets the keys. A text field and a selector keep all of them. With the focus on a button, `R` and `N` still act and the key that acted does not reach the button; `Enter` on a focused button is that button, never `Accept`. The space bar only writes when a text field has the focus. `Ctrl` and `Cmd` belong to the system, not to the panel.

## Language

The panel and the extension are in English, the language of the product. When the language of the system is Portuguese, they are in Portuguese: the same panel, the same warnings and the same action in the menu of Live (`PhaseSlip: Alinhar fase`). The language is read from the system once, when Live loads the extension.

## What is applied

When all segments are ready, [one processed copy](#continuous-delay-and-phase) can take the place of the slips and cuts below. A clip with a delay set by hand gets the slips and cuts.

- **Slip.** The content of the clip moves inside the clip, inside the region of the file, with no new file. The whole batch lands in a single undo step.
- **A clip with more than one segment.** The clip is split in the Set at the boundaries between the segments, and every new clip gets its own slip. The split follows the real limits of the clip in the Set, so a clip that reaches beyond the rendered passage keeps its whole length. Because the SDK does not expose clip fades, the Remote Script writes a cropped WAV copy for each new piece with 0.5 s silenced handles and a 3 ms linear fade at both edges, lining the clip markers up with that copy (or falling back to the source file without fades if an older Remote Script is installed).
- **Consolidated clip, without handle.** The clip is rebuilt at the new position from a cropped WAV copy with 0.5 s silenced handles and 3 ms linear edge fades (or from the same file without fades on an older Remote Script), and one of its edges gets shorter.
- **Polarity inversion.** The Remote Script writes a cropped, inverted WAV copy (with 0.5 s silenced handles and 3 ms linear edge fades, or an unfaded inverted copy on an older Remote Script) into the temporary folder of the extension and the clip is swapped for that copy. When a clip is rebuilt, undo in Live may take several steps.
- An applied clip gets ` [PhaseSlip]` appended to its name. A clip that carries a tag of an older version is renamed to the new one.
- The knob, `M` and `S` of the panel only affect the preview, never the Set.
- Warped clips are refused: the slip has no meaning while warp is on. Turn warp off for that clip and open the panel again.

## Segments and a delay that changes

- The engine measures the pair along the clip and returns the parts of the clip that do not share the same delay. Each part has its own delay in samples and, when the engine is not sure of it, its own reason.
- The reasons the engine gives: no speech in common, little speech in common, weak correlation, the slip does not improve the sum, uncertain polarity, delay at the edge of the range and cut outside a pause. A clip with more than one segment has the summary "the delay changes inside the clip". The reason is a code: the engine, the session and the Remote Script exchange it without changing it, and the panel shows the phrase of that code in the language of the session.
- Uncertain polarity means the two readings of the pair explain the part almost equally well, so the engine cannot tell which one is right. The part keeps the delay of the reading it chose, and the phrase of the segment names the other one. In a clip with a single segment the panel offers it (`Switch to +44 inverted`); in a clip with several segments it does not, because the polarity belongs to the whole clip.
- A cut only happens where the target is in a pause: even with 3 ms edge fades on rebuilt clips, a seam in the middle of a word would still be heard. Without a pause, the engine still proposes the cut, at the quietest point of the boundary, and flags both sides with the reason cut outside a pause: they stay for review, `Apply N segments` does not take them on its own, and the cut is dotted in the wave.
- The phrase of the segment says what the engine saw and what to do: the seal of the situation and a sentence about it, for example `The delay changes at this point and there is no silence for the cut. Listen to the seam before accepting.`
- The polarity comes from the windows that sustain the delay, so the background noise common to the two tracks does not vote.
- On the screen a segment is ready (marked with its value), waiting for review (unmarked, with the value the engine suggests), refused (`Don’t apply`, with a dashed mark), in phase (the engine says it needs no change), applied (a tick and the value) or fixed (a clip that cannot be edited, or a segment with no speech in common). A fixed segment shows the short form of its reason on the mark: `no speech`, `warp on`, `reference warped`, `clip off` or `fixed`.
- The `Apply N segments` button counts the segments that are ready. The track status shows how many segments are waiting for review. The segment badge shows when there is no speech.
- A clip that is split leaves the panel with its suggestion. The new clip that received neither a slip nor an inversion inherits the suggestion of the original one: the segments that fall inside it, with their own delay and their reason. The panel brings them back when it reopens, so that part of the take is still there to be reviewed.

Limits: one panel at a time (a second command is refused with a warning), a passage of up to 15 minutes of real time, and at least two tracks that carry clips.

## How the measurement works

- The pair is measured in windows of one second, every half second, over the band of the source: the voice band from 150 Hz to 5 kHz for `Dialogue`, the full band for `Close mics`. Each window gives a curve of correlation over a lag window of plus or minus 2048 samples up to 48 kHz; above that the window keeps the same time span, 4096 samples at 96 kHz.
- The engine picks the path of delay with the most evidence along the clip, with a fixed cost for each change of delay: a change has to be worth more than the cost of a cut to be proposed, and it only becomes a cut when the sum of the two tracks changes with it.
- Each window gives a lag in whole samples. The panel and the preview use whole-sample slips.
- A cut between two parts only exists where the target is in a pause of at least 60 ms, 20 dB below the speech level around it.
- The confidence is a list of rules read in order: no speech in common, already in phase, uncertain polarity, high confidence by the shape of the waveform, high confidence by the agreement of the windows, medium confidence, low confidence. The two high confidence rules also ask for two floors: a correlation of the sum of at least 0.25 after the slip, and at least 40 % of the part agreeing with the delay. A part cut outside a pause never goes above medium confidence and says so; neither does a part whose delay sits at the edge of the lag window.
- The delay of a part is a weighted median of the lags of the windows that support it.
- The two engines, the TypeScript one and the Python one, are checked against each other by a versioned fixture: the same number of parts, the same delay, the same confidence, the same polarity, the same reason, and the measured numbers within 1e-3.

### Continuous delay and phase

When all segments of a clip are ready, the Live extension and the LUNA Add On check whether the delay follows a stable curve within each segment. The curve can move by fractions of a sample. PhaseSlip compares the sum of the reference and the corrected clip with the sum using whole-sample slips. It also tries a static phase correction when appropriate.

Apply uses one processed WAV for the clip only if the sum gains at least 0.5 dB in one band between 60 Hz and 4 kHz and loses no more than 0.25 dB in any of the seven bands, from 60 Hz to 16 kHz. If the curve is unstable, the improvement falls short, the filtered copy would clip, the rendered passage is longer than 86,400,000 samples (15 minutes at 96 kHz), a segment is left out or at zero, or the copy cannot be prepared, the original slips and cuts stand. The preview still plays those whole-sample slips.

The standalone app uses the same comparison and writes the processed copy as a 24-bit PCM WAV. The copy goes inside the saved AAF when the original has embedded media. When the media is linked, it goes beside the AAF, and the two have to stay together.

## Local communication and security

```text
Arrangement (Live 12 Suite Beta)
        |
        v
PhaseSlip extension  --UDP 127.0.0.1:18090-->  Remote Script (Python)
        |                                              |
        | HTTP 127.0.0.1:<ephemeral port> + token      | writes the clip
        v                                              v
    local panel                                  Live Set
```

- The panel is served over HTTP on 127.0.0.1, on an ephemeral port, with a random token per session. The page always answers and carries the token; the data routes require the token in the `?t=` query.
- Every route refuses with 421 any request whose Host header is not `127.0.0.1:<port>` or `localhost:<port>`. That is the defense against DNS rebinding.
- Every response carries `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and `Cache-Control: no-store`; the page also carries a Content-Security-Policy.
- The Remote Script listens on UDP 127.0.0.1:18090 and the extension sends to it. Do not open port 18090 in the firewall and do not move it to a network interface.
- The UDP channel carries no authentication: a browser cannot send UDP, and a local program running as your own user is outside the threat model.

## Repository layout

```text
core/           Engine in TypeScript: the temporal engine and the per-pair measurement
live/           Live extension: session, local HTTP panel, UDP transport, panel page
remotescript/   Python Remote Script that writes the clip in Live
luna/           LUNA Add On: its own window, the batch, the license and the reports (docs/manual/en/luna.md)
standalone/     Windows app: the AAF, the listen, the apply and the license (docs/manual/en/standalone.md)
ara/            Bridge of the ARA plug-in: the engine in C++ lives in another repository
bench/          Precision bench: generate the cases, calibrate, compare
src/            The same engines in Python, used by the tools and by the tests
tests/          Python tests
scripts/        Measurement, calibration and gate scripts
installer/      Install and uninstall scripts for the Remote Script
assets/         Fonts used by the panel
docs/           This documentation, the user manual (docs/manual/) and the landing page
```

The Ableton SDK and CLI are not part of this repository: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

The setup, the commands and the quality gate are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Documentation

- [INSTALL.md](INSTALL.md): the installation, in English
- [pt-BR/INSTALL.md](pt-BR/INSTALL.md): the installation, in Portuguese
- [FAQ.md](FAQ.md): the technical questions
- [ARCHITECTURE.md](ARCHITECTURE.md): the components, the protocols and the measurement pipeline
- [CONTRIBUTING.md](CONTRIBUTING.md): how to contribute
- [CHANGELOG.md](../CHANGELOG.md): what changed in each version

## License

PhaseSlip for Ableton Live is one of three products, each with its own key, its own trial and its own download: the Live extension, the standalone app and the LUNA Add On. A key of one product does not unlock another one. The Live extension is under the [PhaseSlip End User License Agreement](../LICENSE), Copyright (c) 2026 Gabriel Worm. Activation needs the internet: the PhaseSlip license server checks the key with Gumroad and sends back a license signed for this computer. The key is active on one computer. To move a key to another computer, email the seller. After the activation PhaseSlip works offline for up to 14 days from the last check, and renews by itself when it is online, from day 7. Without a check by then, aligning, applying and saving lock until PhaseSlip can connect; measuring and listening keep working. The free trial lasts 10 days from its first activation, and the server keeps one trial per computer for this product, so reinstalling does not restart it.

PhaseSlip is not affiliated, associated, authorized, endorsed by, or in any way officially connected with Ableton AG.
