# Installing PhaseSlip 1.0.6

PhaseSlip has three editions. One purchase covers them all, and the same paid key activates each one. Each edition has its own download. One free trial key also opens the three (10 days, 20 on LUNA):

- **PhaseSlip for Ableton Live**: the `PhaseSlip-Live-1.0.6.zip` kit, with the `PhaseSlip-1.0.6.ablx` extension package, the Remote Script folder, the installer scripts, the LICENSE and the README.
- **PhaseSlip Standalone**: the `PhaseSlip-Standalone-1.0.6-setup.exe` installer, for the Windows app that reads an AAF. On a Mac, `PhaseSlip-Standalone-1.0.6-mac-arm64.zip` (Apple silicon) or `PhaseSlip-Standalone-1.0.6-mac-x64.zip` (Intel).
- **PhaseSlip for LUNA**: the `PhaseSlip-LUNA-1.0.6.lunaaddon` file, for the Add On.

Paste the paid key once in each edition you use. The free trial works the same way, with one trial key: each edition counts 10 days, or 20 on LUNA, from its first activation, and the server keeps one trial per computer per edition.

> Close Ableton Live before running an installer or changing the Remote Scripts folder. Restart Live afterwards, so that it rescans the available Remote Scripts.

## On LUNA

1. Download `PhaseSlip-LUNA-1.0.6.lunaaddon` and open it. LUNA 3.1.1 or newer opens it.
2. Confirm the installation in LUNA.
3. In LUNA, check that `app-reports.app-reports-worker.workers.dev` is allowed under **Settings > Add Ons > SERVERS**.
4. In the Add On, press **License** and activate your key. Activation needs the internet once; after it the Add On works offline for up to 14 days and renews by itself when it is online.

The steps, the network permissions and the trial are in the [LUNA manual](https://ntworm.github.io/phaseslip-desktop/manual/#instalar-luna).

## On Ableton Live, on Windows

### Requirements

- Ableton Live 12 Suite Beta on Windows
- The PhaseSlip Live kit, `PhaseSlip-Live-1.0.6.zip`
- Permission to write to the Ableton Live User Library
- No separate Python installation: the Remote Script runs in the interpreter that ships with Live

The panel and the extension talk to each other over the loopback of your own machine. Do not open UDP port 18090 in the firewall and do not expose the panel to the network.

### Step 1: Install the Remote Script

The Remote Script goes into the Remote Scripts folder of the Live User Library.

#### Automatic installation

Extract `PhaseSlip-Live-1.0.6.zip` and run `Install-PhaseSlip.cmd` (or `Install-PhaseSlip.ps1` with PowerShell) from the extracted kit. With Live closed, it also installs the extension package, so Step 2 is only needed when Live was open during the install.

The installer looks for the Live User Library in the Documents folder of your user (`Documents\Ableton\User Library`) and copies the files to:

```text
<User Library>\Remote Scripts\PhaseSlip
```

When the User Library is somewhere else, the installer stops and tells you where it looked. Run it again with the folder:

```powershell
.\Install-PhaseSlip.ps1 -UserLibrary "C:\Path\To\User Library"
```

The folder in use is shown by Live, in `Preferences > Library`.

Old files and residual files are cleared before the copy. Existing `.log` files and a `logs` folder are preserved. The installer also removes the old Remote Script folders `Phase_Align` and `PhaseAlign`.

#### Manual installation

Use this method when the installer cannot write to the destination.

1. Open the Remote Scripts folder of the Live User Library:

```text
<User Library>\Remote Scripts
```

The User Library is shown by Live, in `Preferences > Library`. It is usually the `Ableton\User Library` folder inside the Documents folder of your user.

2. Create the folder `PhaseSlip`, if it does not exist yet.
3. Copy these four files into it (`recorte_wav.py` handles the 3 ms linear edge fades on rebuilt clips; older copies without it still apply without fades):

```text
__init__.py
phase_align.py
aplicar_lote.py
recorte_wav.py
```

4. Confirm the final structure:

```text
Remote Scripts/
|-- PhaseSlip/
    |-- __init__.py
    |-- phase_align.py
    |-- aplicar_lote.py
    `-- recorte_wav.py
```

Do not create a second nested folder inside `PhaseSlip`.

#### Configure the Control Surface

1. Start Ableton Live 12 Suite Beta.
2. Open `Preferences` with `Ctrl+,`.
3. Go to `Link, Tempo & MIDI`.
4. Open `Control Surface`.
5. Select `PhaseSlip`.
6. Leave `Input` and `Output` as `None`.

The Remote Script does not need a MIDI input or output.

### Step 2: Install the extension package

1. Locate `PhaseSlip-1.0.6.ablx` in the extracted kit.
2. Open the file with Ableton Live, for example by double-clicking it and selecting Live, or by dragging it onto the Live window.
3. Follow the confirmation that Live shows.
4. Do not rename or modify the `.ablx` file.

Live does not install an extension over an older one. To update on Windows, close Live and run the kit installer, which replaces it. To update by hand or on a Mac, open `Preferences > Extensions`, open PhaseSlip and press **Uninstall** first, then open the new `.ablx` and restart Live.

If Live does not open the file, check that it was fully extracted and that it still has the `.ablx` extension.

### Step 3: Activate your key

The Live extension activates in its own panel, in Live. It does not depend on the standalone app, and the standalone app writes nothing to Live.

1. Open Live and run the PhaseSlip action on a selection.
2. Open the **License** link at the top of the panel.
3. Paste your PhaseSlip key and press **Activate**.

Activation needs the internet: the PhaseSlip license server checks the key with Gumroad and sends back a license signed for this computer. The key is active on one computer; to move it to another one, email the seller. After the activation PhaseSlip works offline for up to 14 days from the last check, and renews by itself when it is online, from day 7. The free trial lasts 10 days from its first activation, and the server keeps one trial per computer for this product. The free key is available from [Gumroad](https://gabworm.gumroad.com/l/phaseslip-trial).

## The standalone app on Windows

The standalone app takes the same paid key as the Live extension and the LUNA Add On.

1. Run `PhaseSlip-Standalone-1.0.6-setup.exe` from the PhaseSlip Standalone download.
2. Open the app and paste your license key in the **License** screen.
3. Press **Activate**.

The app updates itself with its own installer. The free trial key is available from [Gumroad](https://gabworm.gumroad.com/l/phaseslip-trial).

The steps of the app are in the [standalone manual](https://ntworm.github.io/phaseslip-desktop/manual/#instalar-standalone).

## Install on the Mac

The LUNA file is the same on both systems. The steps of the standalone app on a Mac are in the [standalone manual](https://ntworm.github.io/phaseslip-desktop/manual/#instalar-standalone). For Live:

1. Unzip the PhaseSlip Live kit for the Mac, `PhaseSlip-1.0.6-Installation-Kit-macOS.zip`.
2. In Terminal, go to the folder of the extracted kit and run the script.

```bash
bash Install-PhaseSlip.sh
```

The script copies the Remote Script to:

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseSlip
```

It also deletes the folders of the old name, `Phase_Align` and `PhaseAlign`.

Open `PhaseSlip-1.0.6.ablx` in Live to install the extension.

Under **Preferences > Link, Tempo & MIDI > Control Surface**, choose **PhaseSlip**. Leave **Input** and **Output** set to **None**.

Activate your key in the PhaseSlip panel. Until then you can measure and listen, and **Apply** stays locked.

## Step 4: Run PhaseSlip

1. Select a passage in the Arrangement and right-click the selected tracks.
2. Choose the PhaseSlip action (`PhaseSlip: Align phase` in the context menu).
3. The panel opens as a single page with every track of the set, and the analysis starts by itself. The top bar carries the analysis: the `Reference` track, the mode of the cuts (`Cuts`: `Suggested` or `One slip per clip`) and the `↻ Reanalyze` button. The console at the bottom carries the line of the segment and the three steps of the process.
4. When the reading ends, the segments of each clip are on the screen, each with its delay and, when the engine is not sure of it, its reason. The line of the segment says what the engine saw, and the `Adjust` button, at its right, opens the line of the adjustment, with the value of the segment in samples and the controls that change it.
5. Listen to the original and the aligned version (`▶ Play`, `Original` and `Aligned` in the console; the space bar starts and stops the preview). `Aligned` plays only what `Apply N segments` would send: to hear a suggestion under review, accept it with Enter and refuse it with N if it does not help. The `Review` button takes the next segment to review, `✓ Accept` marks it and `Don’t apply` leaves it as it is.
6. Change what you want to change: drag the waveform of a segment to move its delay (hold Shift for a fine drag), click the box on the mark to accept the segment (and again to leave it out), double-click the waveform to cut the clip there, and press the `✕` on a cut to join the two segments back.
7. The `Apply N segments` button of the console counts the segments that are ready. Press it to write them.

Changing the `Reference` track in the top bar runs the analysis again.

The panel and the extension are in English. When the language of the system is Portuguese, they open in Portuguese.

Nothing in the Live Set changes before you press `Apply N segments`.

## Troubleshooting

### `PhaseSlip` is not listed in Control Surface

1. Confirm that Live was fully closed while the Remote Script was installed or copied.
2. Confirm that `__init__.py`, `phase_align.py`, `aplicar_lote.py` and `recorte_wav.py` are directly inside the `PhaseSlip` folder.
3. Confirm the destination is the Remote Scripts folder of the Live User Library:

```text
<User Library>\Remote Scripts\PhaseSlip
```

The User Library is shown by Live, in `Preferences > Library`. It is usually the `Ableton\User Library` folder inside the Documents folder of your user. When it is somewhere else, run the installer with `-UserLibrary "<path>"`.

4. Restart Ableton Live.
5. Open `Preferences > Link, Tempo & MIDI > Control Surface`, select `PhaseSlip` and leave `Input` and `Output` as `None`.

Confirm that organizational folder or antivirus permissions did not block the installer.

### The extension does not appear in the Extensions menu

1. Confirm that the installed Live version is Live 12 Suite Beta.
2. Confirm that the file is named `PhaseSlip-1.0.6.ablx` and was not renamed.
3. Extract the file again if it was edited or only partially copied.
4. Open the `.ablx` file with Ableton Live, follow the installation prompts and restart Live afterwards.

### The Remote Script does not answer

The extension and the Remote Script talk over UDP 127.0.0.1:18090. Check that:

1. The Remote Script is selected as a Control Surface and that `Input` and `Output` are `None`.
2. No other application is already using UDP port 18090.
3. The loopback is not blocked by a local security policy.

In PowerShell, inspect the port with:

```powershell
Get-NetUDPEndpoint -LocalPort 18090
```

Do not open port 18090 in the firewall, do not forward it, and do not change the address to a network interface.

### A stale Remote Script is loaded

Close Ableton Live, run the uninstaller (`Uninstall-PhaseSlip.cmd`, or `Uninstall-PhaseSlip.ps1` with PowerShell), confirm that the `PhaseSlip` Remote Script folder was removed, run the installer again, and start Live with the `PhaseSlip` Control Surface selected.

If the problem remains, remove the whole `PhaseSlip` folder from the Remote Scripts location by hand and repeat the installation.

## Reinstall on Windows

A clean reinstall is: close Ableton Live, remove the old `PhaseSlip` folder with the uninstaller or by hand, run the installer from the new `PhaseSlip-Live-1.0.6.zip` kit, open `PhaseSlip-1.0.6.ablx` with Ableton Live, activate your key in the panel, restart Live if needed, select `PhaseSlip` under `Preferences > Link, Tempo & MIDI > Control Surface`, and run the PhaseSlip action from the right-click menu of the selected tracks.

## Uninstall

### On Windows

- The extension package is removed from the Extensions panel of Live.
- The Remote Script is removed with `Uninstall-PhaseSlip.cmd` (or `Uninstall-PhaseSlip.ps1` with PowerShell).

### On the Mac

1. Run:

```bash
bash Uninstall-PhaseSlip.sh
```

2. Confirm the question.

The Mac script removes only the Remote Script folders:

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseSlip
```

```text
~/Music/Ableton/User Library/Remote Scripts/Phase_Align
```

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseAlign
```

It does not remove the Live extension.
