# PhaseSlip Technical FAQ

## Compatibility

### Which versions of Ableton Live are supported?

PhaseSlip targets **Ableton Live 12 Suite Beta**, built against the Live 12 Extensions SDK 1.0.0-beta.0. The Live-specific integration depends on the Live Object Model and has to be revalidated whenever a beta build changes the relevant API.

Do not assume compatibility with Live 11 or with a stable Live 12 release until that release has been tested and declared supported.

### Does PhaseSlip work with Ableton Live 12 Standard?

The supported target is Suite. A Standard installation may expose the same Live features in some contexts, but it is not a tested or supported configuration for this project.

### What operating systems are supported?

Windows and macOS. The Mac build passes its tests on macOS, activates a key and opens the app. It has not been tested inside Live or LUNA on a Mac. Each edition activates the key in its own window.

### Does PhaseSlip replace Ableton's native time-stretching or Warp tools?

No. PhaseSlip moves the content of a clip in time. When the delay moves during the clip, it can write a copy that follows that delay, which is a change of a few milliseconds over the clip. It does not replace Warp Markers, stretch algorithms, clip gain or the device chain.

## Warped clips

### What is PhaseSlip's policy for warped clips?

PhaseSlip does not change the Warp state of a clip and does not create, move or delete Warp Markers.

A clip with warp on is refused. The slip works on the region of the file, and in a warped clip that region is expressed in beats and not in seconds, so the measured offset would not mean the same thing. The panel tells you to turn warp off for that clip and to open the panel again.

### If I change Warp Markers after the alignment, is the correction still valid?

Not necessarily. Changing tempo, stretch or Warp Markers changes the rendered waveform and therefore the phase relationship. Treat an alignment made before a warp change as stale: finish the tempo and Warp decisions first, then pair, audition and apply.

### Does PhaseSlip preserve the original Warp configuration?

Yes. The operation changes clip timing in the Live Set, not the Warp properties of the clip. The original source file is not modified either.

## Segments and cuts

### What is a segment?

A segment is a part of a clip with its own delay. The engine measures the pair along the whole clip and returns the parts of it that do not share the same delay: a clip with a constant delay is a single segment, and a clip where the delay moves is more than one.

Every segment carries its delay in samples and, when the engine is not sure of it, the reason it is not. The panel shows one segment per part of the waveform, with a mark that carries the value, and the line of the segment, in the console, shows the seal of the selected segment and a phrase that says what the engine saw.

### Why was a clip cut?

A clip is cut in one of two ways: by the engine or by you.

The engine cuts a clip when the delay changes inside it and the target has a pause where the seam can fall. The extension cannot create a crossfade between the two parts, because neither the SDK nor the Remote Script expose the fades of a clip. Each new part only gets a 3 ms linear fade at its edges, which avoids a click but does not hide a seam in the middle of a word. A pause of at least 60 ms, 20 dB below the speech around it, is what the engine accepts.

The cut only exists when it changes the sum of the two tracks: a boundary that leaves the sum as it was is not a cut.

You cut a clip by hand with a double click on the waveform. The cut is ignored when it falls less than 0.05 s from another cut or from the edge of the clip.

### Why is a segment waiting for review?

Because the engine could not reach a high confidence on it. The reason says which rule stopped it. The reason is a code, and the code never changes; what the operator reads is the phrase of that code, in the language of the session:

- no speech in common: the part of the clip has no speech in common with the reference track.
- little speech in common: there is speech in common, but not enough of it to carry a high confidence.
- weak correlation: the two tracks do not correlate well enough after the adjustment.
- the slip does not improve the sum: the adjustment makes the sum of the two tracks worse than before.
- uncertain polarity: the two readings of the pair explain this part almost equally well, so the engine cannot tell which one is right. The part keeps the delay of the reading it chose. With the `Auto` source the same reason appears when the two recipes disagree on the polarity of the part and both fill the sum: the voice band says one thing and the full band says the other.
- delay at the edge of the range: the delay found sits at the limit of the lag search, so the real delay may be beyond it.
- cut outside a pause: the delay changes inside the part and there is no pause in the target where the cut could fall. The engine still proposes the cut, at the quietest point of the boundary, and flags both sides: they stay for review, `Apply N segments` does not take them on its own, and the cut is dotted in the wave.

The summary of a clip with more than one segment reads "the delay changes inside the clip": the delay of that clip is not a single number. When the delay moves the same way by small steps from one segment to the next, the summary reads "the delay slides inside the clip: corrected in steps": the source or a microphone kept moving, or the two recorders did not share a clock, and the engine followed the delay with one slip per segment. Each segment still shows its own confidence.

A segment is only of high confidence when the sum of the two tracks really improves after the slip and a clear share of the segment agrees with the delay. Two different instruments playing in the same key can agree by chance on a few windows; that no longer earns a high confidence.

The line of the segment shows the seal of the situation and a phrase that says what the engine saw and what to do: `The delay changes at this point and there is no silence for the cut. Listen to the seam before accepting.` When the engine could not tell the two readings of the pair apart, the phrase names both of them: `Two readings fit here: +103 normal or +44 inverted. Listen to both.`

A segment that the engine reports as already in phase does not go to review: it asks for no write.

### What happens to the fades of a split clip?

The fades you drew on the clip do not survive the split, because the SDK does not expose the fades of a clip. Each new clip comes from a cropped copy of the WAV that the Remote Script writes with 0.5 s of silenced handles and a 3 ms linear fade at both edges; an older Remote Script uses the source file, without fades. The 3 ms fade avoids a click but does not hide a seam in the middle of a word, so the engine only cuts in a pause.

### What happens to the suggestion of a split clip?

The clip that is split leaves the Set, and its suggestion leaves the panel with it. The new clips that received a slip have no suggestion left: they are written in the Live Set already.

The new clip that received neither a slip nor an inversion inherits the suggestion of the original clip: the segments that fall inside it, with their own delay and their reason. The panel brings them back when it reopens, so that part of the take is still on the screen, ready to be reviewed.

### Why does PhaseSlip cut the clip instead of rendering new audio?

Because the correction does not need new audio. In a plain slip the content of the clip moves inside the region of the file: the same media, the same source file, with the timing changed in the Live Set. Only a split, an inverted polarity, a consolidated clip without handle or [continuous delay and phase](GUIDE.md#continuous-delay-and-phase) needs a copy, which the Remote Script writes into the temporary folder of the extension. Rendering a new file would write new media into the project, change the file that the clip points to, and lose the link with the original take.

### Can I change where the clip is cut?

Yes. A double click on the waveform cuts the clip there, and the `✕` on a cut joins the two segments back. `Back to suggestion`, in the line of the adjustment, brings the clip back to the division the engine proposed.

## Timing and latency

### How precise is the result?

Each measurement window gives a lag in whole samples. The delay of a segment is the weighted median of the lags of the windows that support it. The preview plays whole-sample slips. When a finer adjustment improves the sum enough, Live and LUNA apply a processed copy with [continuous delay and optional static phase correction](GUIDE.md#continuous-delay-and-phase). The standalone app writes the copy as a WAV for the saved AAF.

### Does PhaseSlip compensate for Ableton's audio latency?

No. PhaseSlip adds no global input or output latency compensation. Device-chain latency compensation, plugin latency, audio-interface buffering and the monitor path remain separate concerns, and an alignment measured from the actual rendered material can still be affected by signals that were recorded through paths with different latency behavior.

### Why is a corrected clip still slightly late at the start?

Possible causes include:

- The source recording contains pre-roll or a count-in.
- The two microphones were physically separated.
- The clip boundaries include silence or fades.
- A device or interface introduced latency before recording.
- The selected passage contains a transient that does not represent the intended relationship.
- The tempo or the Warp state of the Set changed after the preview.

Use a known transient and audition the result instead of relying only on the number.

### Does PhaseSlip align the track or only the clip?

PhaseSlip applies a **clip slip**. The selected target clip moves relative to the Arrangement while the source media stays unchanged.

A track delay changes the entire signal path of that track. The two operations can sound similar in simple cases, but they solve different problems and they are stored differently in the Live Set.

### How many samples does PhaseSlip search?

The lag search covers plus or minus 2048 samples around zero, up to 48 kHz; above that the window keeps the same time span, 4096 samples at 96 kHz. A delay beyond that window cannot be measured. When the best candidate sits exactly at the edge of the window, the real delay may be beyond it: the segment stays for review with the reason `delay at the edge of the range` and `Apply N segments` does not take it on its own.

### Can PhaseSlip invert polarity?

Yes. The polarity of a pair is decided by the windows that support the measured delay, and not by the whole clip: the background noise common to the two tracks does not vote. The panel offers the inversion, and it applies to the whole clip.

Polarity inversion and timing alignment are different operations. A 180 degree phase relationship can come from polarity, from propagation delay, or from both. A timing slip alone does not invert polarity.

The inversion replaces the clip: the Remote Script writes a cropped, inverted copy of the WAV with 3 ms linear edge fades into the temporary folder of the extension and the clip is swapped for that copy (an older Remote Script writes the whole inverted file, without fades), and the swap is grouped into the single SDK clip transaction of the batch. When a clip is rebuilt, undo in Live may take several steps.

## Sample rates

### Which sample rates are supported?

The engine works on the samples and the sample rate of the current Live project. The lag search is plus or minus 2048 samples up to 48 kHz and 4096 samples at 96 kHz.

### Does PhaseSlip require every clip to use the same sample rate?

Clips in a valid Live Set normally share the project sample rate. If the rendered tracks of the passage come back with different rates, the run stops with a warning instead of resampling anything.

### Will PhaseSlip change the project sample rate?

No. Sample-rate management stays a Live project responsibility. PhaseSlip measures the current material and does not change project settings.

## Groups and multiple clips

### Can PhaseSlip align more than two clips?

Yes. One clip acts as the reference and every other clip of the passage is measured against it.

### What is a set of tracks in the panel?

The panel shows one set at a time. A set is the tracks of one Live group; without grouping, the whole selection is the set. Each set has its own reference and its own suggestions.

## Original versus Aligned auditioning

### Is A/B auditioning non-destructive?

Yes. Previewing changes the temporary audition state, not the committed position in the Live Set. Only the explicit apply action commits the correction.

### Can I close the panel and continue using Live?

The `✕` button in the top bar ends the session: the panel closes and the local server shuts down with it. The Live Set keeps the timing that was already applied. To work on the passage again, run the action once more.

### What happens to the panel state between two applies?

The panel closes to apply the segments and reopens with a fresh render of the changed tracks. The marks, the edits and the view of the operator are kept in the browser, under a key that belongs to the token of the session, so the same passage comes back where it was left.

A new session gets a new token, and with it a new key: the panel then starts from the suggestions of the engine again.

### Can I edit the delay by hand?

Yes. You can drag the waveform of a segment to change its delay, and hold Shift for a fine step. The number of samples is also editable field by field, and the panel shows the equivalent delay in milliseconds.

A delay set by hand is applied as a slip of that many samples: the clip gets no processed copy, so no continuous delay or phase correction. `Back to suggestion` brings the copy back as an option.

The value stops at the range of the engine, plus or minus 2048 samples: the drag, the buttons and the field do not go past it.

### Do the knob, `M` and `S` reach the Live Set?

No. The volume, the mute and the solo of the panel belong to the preview only. They never reach the Live Set.

## The panel

### What is the panel made of?

One page, with every track of the set, in two bars. The top bar carries the analysis: the `Source` of the sound, the `Reference` track, the mode of the cuts (`Cuts`: `Suggested` or `One slip per clip`) and the `↻ Reanalyze` button, with the `✕` at the right to close the panel. The console at the bottom carries the line of the segment and the three steps of the process: `▶ Play`, `Original` and `Aligned` to listen, `Review`, `✓ Accept` and `Don’t apply` to decide, and `Apply N segments` to write.

The line of the segment shows the seal of the situation and the phrase that says what the engine saw. The `Adjust` button, at its right, opens the line of the adjustment: the value of the segment in samples, the steps that change it, the polarity, `Single slip`, `Back to suggestion` and `Zero`.

The panel is opened by the action of the Live menu, `PhaseSlip: Align phase`, and it opens in the language of the system.

### How do I review the segments in doubt?

The `Review` button in the console takes you to the next segment to review. The track status shows how many segments are waiting for review. The segment badge reads `Review i of n`, and the message explains what the engine found.

`✓ Accept` marks the segment, so that the apply writes it, and goes to the next one. `Don’t apply` leaves the segment as it is and goes to the next one. The keyboard does the same: `R` goes to the next segment to review, `Enter` accepts and `N` refuses.

### What does `Switch to ...` do?

It appears when the engine found two readings for a clip with a single segment and could not tell which one is right (uncertain polarity). The button takes the other reading of the pair, with the polarity that goes with it: the segment is measured again with that polarity and the screen shows the new value.

Nothing is marked by the change: the segment keeps waiting for the decision.

In a clip with several segments the button does not appear. The polarity belongs to the whole clip, so the change would measure every segment of it again; the phrase names the other reading and the polarity of the rest of the clip instead. `Back to suggestion` gives the engine's own division and polarity back.

### What do I do when the engine cut the clip too many times?

Two controls: one for the clip and one for everything. `Single slip`, in the line of the adjustment, takes the cuts out of that clip, which stays with a single adjustment. The mode of the cuts in the top bar (`Cuts`: `Suggested` or `One slip per clip`) does the same for every clip of the panel at once, and the mode chosen last is kept as a preference.

A cut only exists where the delay of the clip changes and where the sum of the two tracks improves with it. Accept the segments, then compare `Original` and `Aligned` before applying (`Aligned` plays only what `Apply N segments` would send), because the seam is what the cut sounds like, and a cut outside a pause is dotted in the wave.

### How do I analyze again?

`↻ Reanalyze`, in the top bar, runs the analysis again with the panel open: every clip is measured again against the reference, on the audio the panel already has, and the suggestions come back as the engine gives them. Nothing is rendered again and the panel does not close. A clip that was already applied stays applied. To read the Set again, close the panel and run the action once more.

The Reanalyze erases what you changed and did not apply: the values, the marks, the inversions and the segments you refused. When there is something to lose, the first click asks for a confirmation and the second one, within six seconds, runs the analysis again.

### How do I see what was already applied?

After the apply the panel reopens, and the segment that went to Live is marked with a tick and the value that was applied (`✓ −42`, with `Ø` when the clip was inverted). The seal of the situation reads `Applied` and the phrase says `Applied: −42 samples.` or `Applied: −42 samples, inverted.`

An applied clip is not edited any more: the controls of the line of the adjustment stay off.

### How do I make the waveform bigger?

The panel has a wave size control in the empty corner above the track headers: the label `Wave`, a `-` button, the current size and a `+` button. It has nine steps, from `1×` to `16×`, and the size multiplies the height of every waveform on the screen.

A double click on the value goes back to `1×`, and the mouse wheel with `Alt` over the waves moves one step up or down. With `Ctrl` or `Cmd` the wheel keeps zooming the time.

The size is kept with the view, so it comes back when the panel opens again. It changes the picture only: the preview and what goes to the Live Set do not change.

### What happens while the analysis runs?

The panel measures the clips of the set in the background. A progress bar between the top bar and the waves fills with the share of the clips that are already measured, and the line of the segment reads `Analyzing` and `Measuring 3 of 12 clips.`

While the analysis runs, `Apply N segments` is disabled and the panel does not cut: a double click on the waveform, the `✕` of a cut and `Back to suggestion` show `Wait for the analysis to finish before cutting.` instead of reaching the server. The controls of the review (`Switch to ...`, `Single slip`, the selector of the cuts and `Reanalyze`) stay disabled too. The preview keeps playing, so the passage can be listened to while it is measured.

### What does the panel say when the server refuses a request?

The message is written for the operator: `PhaseSlip is busy: wait for the analysis to finish.` when another analysis is running, `This clip has not been measured yet.` when the clip was not measured yet, and `The panel lost contact with PhaseSlip (error N).` when the contact with the server is lost.

The message takes the line of the segment, in the console, and it disappears as soon as the next action succeeds.

### Which keys does the panel answer to?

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

### In which language is the panel?

In English, the language of the product. When the language of the system is Portuguese, the panel and the extension are in Portuguese: the same panel, the same warnings and the same action in the menu of Live (`PhaseSlip: Alinhar fase`).

### How is the language chosen?

From the system, once, when Live loads the extension: Portuguese when the locale of the system starts with `pt`, English in every other case. The panel uses the language that comes with the state of the session.

### Can I change the language inside the panel?

No. There is no language selector on the screen: the language follows the system, and it is read again the next time Live loads the extension.

## Local network and security

### Does PhaseSlip need Internet access?

Measurement, the local panel and the Live integration run offline. Three things use the internet: the activation and the renewal of the license, the update check and the failure reports. To activate and to renew, PhaseSlip sends the license key and a code derived from the id of this computer, not the id itself, to the PhaseSlip license server (`app-reports.app-reports-worker.workers.dev`), which checks the key with Gumroad and sends back a license signed for this computer. After the activation PhaseSlip works offline for up to 14 days from the last check, and renews by itself when it is online, from day 7. With a paid license or an active trial, the app and the Live extension also check for a new version: the request carries no user data, and the package is downloaded from GitHub and checked by signature and SHA-256 before it is installed. The Live extension also sends automatic program failure reports to the same report service after removing home folder names, email addresses and license keys. The panel loads its stylesheet, script and fonts locally.

### Which ports does PhaseSlip use?

The Remote Script listens on UDP **18090** on the loopback, and the extension sends to it. The web panel uses a local HTTP port chosen for the active session.

Do not open port 18090 in the firewall and do not change the binding to a network interface.

### Can another device on the same network open the panel?

No. The intended and supported behavior is loopback-only. The HTTP service and the UDP socket bind to the loopback and must not be exposed through port forwarding or a reverse proxy.

Do not change the binding address to a LAN interface to reach the panel from another computer. That would move audio metadata and control traffic outside the local trust boundary.

### What is the session token for?

The token keeps an unrelated local page or process from using the panel API. It is generated per extension session and presented as a bearer credential.

The token is a local-session control, not a substitute for operating-system security. Local malware, or any process running with the same user privileges, may still reach local resources.

### How is the token passed?

The page itself always answers and carries the token inside it. The data routes require the token in the `?t=` query of the request.

### Why does a request get 421?

Every route refuses with 421 any request whose `Host` header is not `127.0.0.1:<port>` or `localhost:<port>`. That is the defense against DNS rebinding: the header has to tell the truth about where the request came from.

### Are cookies used?

No. The panel needs no cookie-based session and does not issue a cookie store.

### Does the panel make analytics or telemetry requests?

No. PhaseSlip contains no telemetry or analytics client, and it does not depend on remote fonts, trackers or third-party scripts.

### Is local traffic encrypted?

The panel is restricted to the loopback and is not meant to be exposed to a network. Session authorization and the same-origin checks are the relevant controls. Do not expose the local HTTP port through a tunnel or a proxy.

## Files and undo behavior

### Does PhaseSlip modify the original audio file?

No, with one exception. A slip changes timing data in the Live Set and the source file stays as it is. The polarity inversion writes a new, inverted copy of the WAV in the temporary folder of the extension and swaps the clip for it; the original file is still not modified.

### What happens to the file when a clip is split?

The Remote Script writes a cropped copy of the WAV for each new clip, with 0.5 s of silenced handles and 3 ms linear edge fades, into the temporary folder of the extension (an older Remote Script uses the same file as the original clip, without fades). The original file is not changed.

### Can I undo an alignment in Live?

Yes. A batch of slips takes one undo step (`Ctrl+Z`). When a clip is rebuilt, undo in Live may take several steps.

### Should I still back up my session?

Yes. Beta Live builds and beta extensions can change behavior. Keep a versioned backup of important projects and do not rely on the extension as the only copy of timing decisions.

## Licensing and support

### How is PhaseSlip licensed?

One purchase, US$19.90, covers the three editions: the Live extension, the standalone app and the LUNA Add On. The same paid key activates each of them. One free trial key opens the three as well, and each edition counts its own days. The Live extension and the standalone app are under the [PhaseSlip End User License Agreement](../LICENSE), and the LUNA Add On under its own agreement. Activation needs the internet: the PhaseSlip license server checks the key with Gumroad and sends back a license signed for this computer. Each key is active on one computer. To move a key to another computer, email the seller. After the activation PhaseSlip works offline for up to 14 days from the last check, and renews by itself when it is online, from day 7. Without a check by then, aligning, applying and saving lock until PhaseSlip can connect; measuring and listening keep working. The free trial lasts 10 days from its first activation (20 days on LUNA), and the server keeps one trial per computer per edition, so reinstalling does not restart it. Moving the clock of the computer back more than an hour locks PhaseSlip until it connects. Use for paid work is allowed.

### Does PhaseSlip belong to Ableton?

No. PhaseSlip is an independent project. PhaseSlip is not affiliated, associated, authorized, endorsed by, or in any way officially connected with Ableton AG. It relies on the extension and Remote Script integration mechanisms that Ableton Live offers.

### What should I include in a bug report?

Include the PhaseSlip version or release tag, the Ableton Live 12 Beta build, the operating system, the project sample rate and tempo, whether the clips use Warp and which Warp mode, the number of reference and target clips, a minimal Set that reproduces the problem, the expected and the observed result, and the relevant local diagnostic output with private paths removed.

Do not upload copyrighted audio or confidential client material to a public issue. A synthetic or permissioned minimal example is preferable.
