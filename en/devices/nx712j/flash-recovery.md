---
title: Flash LineageOS Recovery · NX712J
description: Verify SHA256 checksums and flash vbmeta, boot, init_boot, dtbo, vendor_boot, and recovery images in FastbootD for Nubia Z50 Ultra (NX712J).
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS Recovery, fastboot flash, FastbootD, vbmeta, vendor_boot
  - - meta
    - property: og:title
      content: Flash LineageOS Recovery · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Verify SHA256 checksums and flash the 7 boot-chain images in FastbootD for Nubia Z50 Ultra (NX712J).
---

# Step 2: Flash LineageOS Recovery (`NX712J`)

> **Prerequisites**: Completed [Prepare Tools](/en/devices/nx712j/tools-setup) and [Step 1: Unlock Bootloader](/en/devices/nx712j/unlock-bootloader), with `fastboot getvar unlocked` returning `yes`.
> **Goal**: Flash the 7 boot-chain and Recovery images so the device can boot into LineageOS Recovery.

::: warning Keep all 7 images from the same release
Never mix older `vendor_boot.img` or stock `vbmeta.img` with a newer release. Stop immediately if any command returns anything other than `OKAY`.
:::

## Prerequisites

1. Verify `fastboot getvar unlocked` returns `unlocked: yes`.
2. Download all 7 images and `SHA256SUMS.txt` from the **`images/`** folder on [Downloads & Changelog](/en/devices/nx712j/downloads).
3. Verify SHA256 checksums:
   - **Windows PowerShell**:
     ```powershell
     Get-ChildItem *.img | ForEach-Object {
       "$($_.Name)  $((Get-FileHash $_.FullName -Algorithm SHA256).Hash.ToLower())"
     }
     ```
   - **Linux / macOS**:
     ```bash
     sha256sum -c SHA256SUMS.txt    # Expected: OK for every line
     ```
4. Battery ≥ 50%, reliable USB cable connected directly to the PC.

## 1. Enter FastbootD Mode (Critical)

::: danger Use FastbootD (`is-userspace: yes`), NOT Bootloader Fastboot
Nubia Z50 Ultra's retail ABL rejects `fastboot flash` in **Bootloader Fastboot (`is-userspace: no`)** with:
`Writing 'vbmeta'  FAILED (remote: 'unknown command')`

Always enter **FastbootD** before running the 7 flash commands.
:::

1. Enter **FastbootD** from your current state:
   - **From Android (recommended)**:
     ```powershell
     adb reboot fastboot
     ```
   - **From Bootloader Fastboot (`is-userspace: no`)**:
     ```powershell
     fastboot reboot fastboot
     ```
   - **From LineageOS Recovery**: **Advanced → Enter fastboot**.
2. Confirm FastbootD mode:
   ```powershell
   fastboot devices
   fastboot getvar is-userspace
   ```
   Expected: `<serial>    fastboot` and **`is-userspace: yes`**.
3. (Optional) Check active slot:
   ```powershell
   fastboot getvar current-slot
   ```

::: tip Already on LineageOS 24.0 and just upgrading?
If you already have LineageOS Recovery installed, you do **not** need to re-flash these 7 images for routine updates — simply run `adb reboot recovery` → **Apply update → Apply from ADB** → `adb sideload <new-rom>.zip`.
:::

## 2. Flash Boot-Chain & Recovery Images

Inside the **`images/`** folder (with `is-userspace: yes` confirmed), run all 7 commands in order:

```powershell
fastboot flash --disable-verity --disable-verification vbmeta vbmeta.img
fastboot flash --disable-verity --disable-verification vbmeta_system vbmeta_system.img
fastboot flash boot boot.img
fastboot flash init_boot init_boot.img
fastboot flash dtbo dtbo.img
fastboot flash vendor_boot vendor_boot.img
fastboot flash recovery recovery.img
```

Expected: every command returns `OKAY`.

::: warning Double-check partition names
Only flash these 7 partitions: `vbmeta`, `vbmeta_system`, `boot`, `init_boot`, `dtbo`, `vendor_boot`, `recovery`. Do not flash `abl`, `frp`, or `super`.
:::

## 3. Reboot to LineageOS Recovery

```powershell
fastboot reboot recovery
```

You should see the **LineageOS Recovery** main menu (`Factory reset`, `Apply update`, `Reboot system now`).

::: info Battery Percentage
Since the `2026-12-30` build, Recovery and FastbootD report real battery voltage and percentage via ADSP.
:::

---

Next: [Step 3: Install LineageOS →](/en/devices/nx712j/install-os)
