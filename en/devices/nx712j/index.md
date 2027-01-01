---
title: Nubia Z50 Ultra (NX712J) Overview
description: "Unofficial LineageOS 24.0 (Android 17) port for Nubia Z50 Ultra (NX712J / PQ82A11): verified working features, known issues, prerequisites, and special boot modes."
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, PQ82A11, LineageOS 24.0, Android 17, status, flashing prerequisites
  - - meta
    - property: og:title
      content: Nubia Z50 Ultra (NX712J) · LineageOS 24.0 Overview
  - - meta
    - property: og:description
      content: "Unofficial LineageOS 24.0 (Android 17) port for Nubia Z50 Ultra (NX712J / PQ82A11): verified working features, known issues, prerequisites, and special boot modes."
---

# Nubia Z50 Ultra (`NX712J`)

### codename: `NX712J`

**LineageOS 24.0 (Android 17) · Unofficial (`UNOFFICIAL`) Port**

::: warning Current Channel: Beta
This build is intended for testers and enthusiasts. **Do not flash it blindly on a primary daily driver.** Please review [Verified Working](#verified-working) and [Known Issues / Pending Verification](#known-issues-pending-verification) below before proceeding.
:::

## Downloads

- [Downloads & Changelog](/en/devices/nx712j/downloads) — Unlock files, Recovery images, full ROM ZIP, and SHA256 checksums.

## Installation Guide

Follow these steps in order. Each page includes exact commands, expected output, and troubleshooting:

0. [Prepare Tools (adb / fastboot / Windows drivers)](/en/devices/nx712j/tools-setup) — Install Platform-Tools and required USB drivers.
1. [Step 1: Unlock Bootloader](/en/devices/nx712j/unlock-bootloader) — Back up partitions via 9008 EDL, flash engineering `abl`/`frp`, and unlock in Fastboot.
2. [Step 2: Flash LineageOS Recovery](/en/devices/nx712j/flash-recovery) — Verify checksums and flash the 7 boot-chain images in FastbootD.
3. [Step 3: Install LineageOS](/en/devices/nx712j/install-os) — Format Data, `adb sideload` the ROM ZIP, and reboot into the system.

## Screenshots

Actual screenshots from `NX712J` running LineageOS 24.0 (Android 17):

<div class="nl-shot-grid">
  <figure>
    <img src="/images/devices/nx712j/homescreen.png" alt="Nubia Z50 Ultra LineageOS 24.0 home screen" loading="lazy" />
    <figcaption>Trebuchet Home Screen</figcaption>
  </figure>
  <figure>
    <img src="/images/devices/nx712j/app-drawer.png" alt="Nubia Z50 Ultra LineageOS 24.0 app drawer" loading="lazy" />
    <figcaption>Built-in App Drawer</figcaption>
  </figure>
  <figure>
    <img src="/images/devices/nx712j/about-android17.png" alt="Nubia Z50 Ultra Android 17 about phone" loading="lazy" />
    <figcaption>Android 17 Version Info</figcaption>
  </figure>
</div>

## Special Boot Modes

| Mode | How to Enter |
| :--- | :--- |
| **Fastboot / Bootloader** | `adb reboot bootloader` (no physical buttons needed) |
| **FastbootD (for flashing)** | `adb reboot fastboot` from Android; or `fastboot reboot fastboot` from Bootloader |
| **LineageOS Recovery** | `adb reboot recovery`; or `fastboot reboot recovery` from Fastboot |
| **9008 / EDL** | `adb reboot edl` (a blank black screen is normal) |
| **Recovery (if bricked)** | Write `boot-recovery\0` to `misc` via 9008 EDL |

::: info Hardware Key Note
Our test unit has a broken Volume Up button, so all instructions use ADB commands. The bootloader unlock confirmation screen only needs **Volume Down + Power**. Note that Nubia's retail ABL ignores `bootonce-bootloader` but **100% honors `boot-recovery\0`**.
:::

## Device Information

| Field | Value |
| :--- | :--- |
| **Model / Codename** | `NX712J` / `PQ82A11` (`CN_PQ82A11`) |
| **SoC / Platform** | Qualcomm Snapdragon 8 Gen 2 (`SM8550` / `kalama`) |
| **Stock Base** | Android 15 (`CN_PQ82A11-user 15 AQ3A.240812.002`) |
| **Ported OS** | LineageOS 24.0 (Android 17, `UNOFFICIAL`) |
| **Partitions** | A/B dynamic partitions (`super` = 10 GiB) |
| **Latest Build** | `2027-01-01` (see [Downloads & Changelog](/en/devices/nx712j/downloads)) |

## Feature Status

Status below reflects the **latest build `2027-01-01`**. See [Downloads & Changelog](/en/devices/nx712j/downloads) for checksums and history.

### Verified Working
- 120Hz display, touch screen, auto-brightness, USB / ADB / MTP / USB Gadget
- Wi-Fi (2.4GHz / 5GHz scanning, connecting, factory MAC, connectivity checks)
- All 4 cameras (`.5x` ultrawide / `1x` main / `2.3x` telephoto / under-display front camera)
- Native 4K 30fps video (all 3 rear lenses), 4K/1080p 60fps video (`1x` & `2.3x`), stereo audio recording, and hardware playback
- Dynamic black mask over the under-display front camera in 16:9 mode (active only when front camera is open)
- Stereo speakers, microphones, Bluetooth, hardware sensors, and vibration motor
- In-display fingerprint enrollment and unlock (accurate placement and automatic HBM turn-off)
- Accurate battery level in Recovery / FastbootD
- Battery usage statistics calibrated from stock power profile
- Dual-SIM 5G (`NR_SA`), VoNR / VoLTE calls (earpiece, speakerphone, mute, mic), SMS, and mobile data

### Known Issues / Pending Verification
- **Security**: SELinux is currently `permissive`.
- **`fastboot getvar battery-soc-ok` returns `Fastboot HAL not found`**: Harmless; `battery-voltage` and `battery-soc` report real values.
- **Dirty flash note**: If upgrading without wiping from a much older build and VoLTE/VoNR fails, clear cached carrier config XML files and reboot.
- **Harmless log noise**: `vendor_cnd` querying missing `INwMgr`, and `QTI PowerHAL` `Failed to acquire lock`.
- **Pending verification**: NFC payments, IR blaster, outdoor GPS lock, high-wattage fast charging.

## Pre-Flight Checklist

Before starting, make sure you have:

1. **Backed up all personal data** (unlocking and formatting Data wipe everything).
2. **Battery ≥ 50%** (80%+ recommended).
3. **A reliable USB data cable** plugged directly into a motherboard port.
4. Android SDK **Platform-Tools** (`adb` / `fastboot`) installed — see [Prepare Tools](/en/devices/nx712j/tools-setup):
   ```bash
   adb version
   fastboot --version
   ```
5. Downloaded the matching **full ROM ZIP** and **7 partition images** from [Downloads & Changelog](/en/devices/nx712j/downloads) and verified their SHA256 checksums.

## Need Help?

- [FAQ](/en/devices/nx712j/faq)
- [Feedback & Discussion](/en/devices/nx712j/feedback) — GitHub Discussions & Bug Issues
