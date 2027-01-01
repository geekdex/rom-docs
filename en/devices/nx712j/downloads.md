---
title: Downloads & Changelog · NX712J
description: Google Drive download folder for Nubia Z50 Ultra (NX712J) LineageOS 24.0 ROMs and images, persistent unlock files, open-source edl tool, and official Platform-Tools links.
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS 24.0 download, edl, abl_unlock.elf, devprg, SHA256
  - - meta
    - property: og:title
      content: Downloads & Changelog · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Nubia Z50 Ultra (NX712J) LineageOS 24.0 builds, unlock files, open-source edl tool, and official Platform-Tools downloads.
---

# Downloads & Changelog (Z50 Ultra / `NX712J`)

::: tip Where to Download
- **LineageOS ROMs & matching images**: Download from the **Google Drive folder** below by matching folder and filename.
- **Unlock files & open-source `edl` tool**: Stored permanently in this GitHub repository.
- **Google `platform-tools` / USB drivers**: Download directly from official Google URLs.
:::

## 1. LineageOS Builds

The **full ROM ZIP** and **7 partition images** must come from the exact same release. Never mix versions.

<DownloadsHub />

## 2. Unlock Files (Stored in Git)

::: info Credit
These core unlock files were extracted from **"ZTE Family Toolkit 1.3.1"** (`bin/res/NX711J/` and `bin/tool/Android/`). **Thanks to the toolkit author.**
:::

Repository folder: [`files/nx712j/unlock/`](https://github.com/geekdex/rom-docs/tree/main/files/nx712j/unlock)

| File | Purpose | Size | Direct Link | SHA256 |
| :--- | :--- | :--- | :--- | :--- |
| `devprg` | 9008 Firehose loader | 1.7 MB | [Download](https://raw.githubusercontent.com/geekdex/rom-docs/main/files/nx712j/unlock/devprg) | `b505c376...24c71` |
| `abl_unlock.elf` | Engineering ABL (`abl_a`) | 1.0 MB | [Download](https://raw.githubusercontent.com/geekdex/rom-docs/main/files/nx712j/unlock/abl_unlock.elf) | `a36f938e...ab90` |
| `frp_unlock.img` | Unlock FRP (`frp`) | 512 KB | [Download](https://raw.githubusercontent.com/geekdex/rom-docs/main/files/nx712j/unlock/frp_unlock.img) | `3bb83db9...0bbd` |
| `SHA256SUMS.txt` | Checksum list | — | [View](https://raw.githubusercontent.com/geekdex/rom-docs/main/files/nx712j/unlock/SHA256SUMS.txt) | — |

## 3. Open-Source 9008 Tool `edl`

| Tool | Repo Copy | Upstream | Notes |
| :--- | :--- | :--- | :--- |
| `bkerler/edl` (GPL-3.0) | [`tools/edl/`](https://github.com/geekdex/rom-docs/tree/main/tools/edl) | [github.com/bkerler/edl](https://github.com/bkerler/edl) | Slimmed snapshot (9.9 MB), includes `Drivers/` rules |

## 4. Official Tools

| Tool | Official Download | Notes |
| :--- | :--- | :--- |
| Android SDK Platform-Tools (`adb` / `fastboot`) | [Official Page](https://developer.android.com/tools/releases/platform-tools) ([Windows](https://dl.google.com/android/repository/platform-tools-latest-windows.zip) / [macOS](https://dl.google.com/android/repository/platform-tools-latest-darwin.zip) / [Linux](https://dl.google.com/android/repository/platform-tools-latest-linux.zip)) | Extract and use |
| Windows ADB / Fastboot Drivers | [OEM USB Drivers](https://developer.android.com/studio/run/oem-usb) / [Google USB Driver](https://developer.android.com/studio/run/win-usb) | Windows only |
| Qualcomm 9008 (EDL) Driver | [bkerler/edl Windows script](https://github.com/geekdex/rom-docs/blob/main/tools/edl/install_edl_win10_win11.ps1) | Windows only |

> See [Prepare Tools](/en/devices/nx712j/tools-setup) for setup and verification.

## 5. Verify SHA256

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt
```

```powershell
# Windows PowerShell
Get-FileHash .\<filename> -Algorithm SHA256
```
