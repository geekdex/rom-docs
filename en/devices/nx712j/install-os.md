---
title: Install LineageOS 24.0 · NX712J
description: Format Data in LineageOS Recovery and sideload LineageOS 24.0 (Android 17) on Nubia Z50 Ultra (NX712J).
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS 24.0, adb sideload, Format data, Android 17
  - - meta
    - property: og:title
      content: Install LineageOS 24.0 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Format Data in LineageOS Recovery and sideload LineageOS 24.0 (Android 17) on Nubia Z50 Ultra (NX712J).
---

# Step 3: Install LineageOS (`NX712J`)

> **Prerequisites**: Completed [Step 2: Flash Recovery](/en/devices/nx712j/flash-recovery), currently on the LineageOS Recovery main menu.
> **Goal**: Format Data, sideload the full ROM ZIP, and boot into LineageOS 24.0.

## Prerequisites

1. Device is at the LineageOS Recovery main menu.
2. Download the latest full ROM ZIP (`lineage-24.0-20270101-UNOFFICIAL-NX712J.zip`) from [Downloads & Changelog](/en/devices/nx712j/downloads).
3. Verify SHA256 checksum (Windows PowerShell):
   ```powershell
   (Get-FileHash .\lineage-24.0-20270101-UNOFFICIAL-NX712J.zip -Algorithm SHA256).Hash.ToLower()
   ```
   Expected prefix/suffix: `31ff6971…e16e0e` (or run `sha256sum -c SHA256SUMS.txt` on Linux/macOS).
4. Battery ≥ 50%, reliable USB cable connected.

## 1. Format Data (Required on First Install)

In LineageOS Recovery:

1. **Factory reset**
2. **Format data/factory reset**
3. **Format data**

Wait for formatting to complete, then return to the Recovery main menu.

::: info Why is Format Data required?
Encryption and filesystem metadata from stock Android 15 are incompatible with this LineageOS build. A simple wipe is not enough — **Format data** is required.
:::

## 2. Sideload the ROM ZIP

1. In Recovery: **Apply update → Apply from ADB**.
2. On your computer:
   ```powershell
   adb sideload lineage-24.0-20270101-UNOFFICIAL-NX712J.zip
   ```
3. Wait 2–5 minutes for installation to complete.
   - Expected: no red error messages on the phone, and `Total xfer: 1.00x` on the PC.

::: info Stopping at 47% is normal
`adb sideload` often pauses at `serving: '...' (~47%)` and then finishes with `Total xfer: 1.00x`. Always check the **phone screen** for final status.
:::

## 3. Reboot into LineageOS

1. Return to the Recovery main menu if needed.
2. Tap **Reboot system now**.
3. First boot takes about **1–3 minutes**. Wait for the LineageOS setup wizard to appear.

::: tip Post-install tips
- Built-in connectivity checks are preconfigured so Wi-Fi works cleanly without exclamation marks.
- For future updates, simply reboot to Recovery and run `Apply update → Apply from ADB` with the newer ZIP — no need to unlock the bootloader again.
:::

## All Done!

You are now running LineageOS 24.0 on `NX712J`:

- Check [Device Overview](/en/devices/nx712j/) for verified features and known issues.
- Check [FAQ](/en/devices/nx712j/faq) if you run into any trouble.
- Watch [Downloads & Changelog](/en/devices/nx712j/downloads) for future builds.
