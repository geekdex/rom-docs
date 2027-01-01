---
title: Prepare Tools · NX712J
description: Download official Google Android SDK Platform-Tools (adb / fastboot) and configure Windows ADB / Qualcomm 9008 drivers or Linux udev rules for Nubia Z50 Ultra (NX712J).
head:
  - - meta
    - name: keywords
      content: Android SDK Platform-Tools, adb, fastboot, Qualcomm HS-USB QDLoader 9008, USB driver, bkerler edl
  - - meta
    - property: og:title
      content: Prepare Tools · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Download official Google Android SDK Platform-Tools and configure Windows ADB / Qualcomm 9008 drivers or Linux udev rules.
---

# Prepare Tools (`adb` / `fastboot` & Drivers)

Set this up once — it will be reused for unlocking, flashing Recovery, and installing LineageOS.

| OS | `adb` / `fastboot` | 9008 (EDL) Unlock |
| :--- | :--- | :--- |
| **Linux / macOS** | Official `platform-tools` only (**no drivers needed**) | On Linux, install udev rules and blacklist `qcserial` |
| **Windows** | Official `platform-tools` + **ADB / Fastboot USB drivers** | Install the **9008 USB driver** (see script below) |

## 1. Install Android SDK Platform-Tools

Download the latest `platform-tools` from Google (avoid outdated `fastboot` binaries):

- Download page: [developer.android.com/tools/releases/platform-tools](https://developer.android.com/tools/releases/platform-tools)
  - [Windows](https://dl.google.com/android/repository/platform-tools-latest-windows.zip)
  - [macOS](https://dl.google.com/android/repository/platform-tools-latest-darwin.zip)
  - [Linux](https://dl.google.com/android/repository/platform-tools-latest-linux.zip)

Extract to a path without spaces (e.g. Windows `C:\platform-tools\`, Linux/macOS `~/platform-tools/`) and add it to `PATH`:

- **Linux / macOS**: `export PATH="$HOME/platform-tools:$PATH"`
- **Windows**: System Properties → Environment Variables → `Path` → Add `C:\platform-tools` → reopen terminal

Verify:

```bash
adb version
fastboot --version
```

## 2. Download the Unlock Package (No Git Required)

The open-source **9008 tool (`tools/edl/`)** and **unlock files (`files/nx712j/unlock/`)** are bundled in the same repository archive:

- **Option A (recommended, no Git)**: Download [rom-docs-main.zip](https://github.com/geekdex/rom-docs/archive/refs/heads/main.zip) and extract to a path without spaces (e.g. Windows `C:\nx712j\`, Linux/macOS `~/nx712j/`).
- **Option B (with Git)**:
  ```bash
  git clone --depth 1 https://github.com/geekdex/rom-docs.git
  ```
  > If using `git clone`, replace `rom-docs-main` with `rom-docs` in the commands below.

## 3. Configure 9008 & USB Drivers

### Linux

No USB driver install is needed. Add udev rules so the system does not claim the 9008 port:

```bash
cd ~/nx712j/rom-docs-main/tools/edl
sudo cp Drivers/51-edl.rules /etc/udev/rules.d/
sudo cp Drivers/blacklist-qcserial.conf /etc/modprobe.d/
sudo udevadm control --reload-rules && sudo udevadm trigger
sudo modprobe -r qcserial 2>/dev/null || true
```

### Windows (Windows only)

1. **ADB / Fastboot USB drivers**: Follow Google's [Install OEM USB drivers](https://developer.android.com/studio/run/oem-usb) / [Google USB Driver](https://developer.android.com/studio/run/win-usb) guides until `adb devices` and `fastboot devices` detect the phone.
2. **Qualcomm 9008 (EDL) driver**: Open `tools\edl\`, right-click and run `install_edl_win10_win11.ps1` with PowerShell **as Administrator** (or install a standard **Qualcomm HS-USB QDLoader 9008** driver).

## 4. Verification Checklist

| Check | Command / Location | Expected Output |
| :--- | :--- | :--- |
| ADB / Fastboot | `adb version && fastboot --version` | Version numbers printed |
| Android mode | `adb devices` | `<serial>    device` |
| Fastboot mode | `fastboot devices` | `<serial>    fastboot` |
| 9008 EDL mode | Linux `lsusb \| grep -i 05c6` / Windows Device Manager | `05c6:9008` / `QDLoader 9008` |

See [FAQ](/en/devices/nx712j/faq) if detection fails.

---

Next: [Step 1: Unlock Bootloader →](/en/devices/nx712j/unlock-bootloader)
