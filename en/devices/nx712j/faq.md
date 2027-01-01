---
title: FAQ · NX712J
description: "Troubleshooting FAQ for Nubia Z50 Ultra (NX712J): broken Volume Up key, 9008 detection issues, boot loops, Wi-Fi exclamation mark, rolling back, battery readout, and FastbootD."
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, 9008 EDL, FastbootD, Recovery, FAQ, troubleshooting
  - - meta
    - property: og:title
      content: FAQ · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Troubleshooting FAQ for unlocking and flashing LineageOS 24.0 on Nubia Z50 Ultra (NX712J).
---

# FAQ (Z50 Ultra / `NX712J`)

## 1. My Volume Up button is broken. How do I enter Fastboot or Recovery?

While Android boots normally, use ADB instead of physical buttons:

```bash
adb reboot bootloader   # Bootloader Fastboot
adb reboot fastboot     # FastbootD (for flashing)
adb reboot recovery     # Recovery
adb reboot edl          # 9008 EDL mode
```

## 2. PC doesn't detect 9008 (`05c6:9008`) after `adb reboot edl`

1. **Try another cable/port**: Plug directly into a rear motherboard USB port (skip hubs).
2. **Windows**: Check Device Manager for `Qualcomm HS-USB QDLoader 9008`. If there is a yellow warning icon, run [`tools/edl/install_edl_win10_win11.ps1`](https://github.com/geekdex/rom-docs/blob/main/tools/edl/install_edl_win10_win11.ps1) or install a standard Qualcomm 9008 driver.
3. **Linux**: Run `lsusb | grep -i 05c6`. If visible but permission/busy errors occur:
   ```bash
   sudo modprobe -r qcserial
   sudo udevadm control --reload-rules && sudo udevadm trigger
   ```
   Then reconnect the cable.
4. A **completely black screen with no vibration** is normal in 9008 EDL mode.

## 3. `fastboot flashing get_unlock_ability` returns `0`

Double-check [Step 1](/en/devices/nx712j/unlock-bootloader):
1. Ensure `abl_unlock.elf` was written to **`abl_a`** and `frp_unlock.img` to **`frp`**.
2. Reboot to Fastboot and check again; expect `1` before running `fastboot flashing unlock`.

## 4. Stuck on Nubia logo or black screen after flashing

1. Did you run **Factory reset → Format data/factory reset** in Recovery?
2. Are all 7 images from [Step 2](/en/devices/nx712j/flash-recovery) from the **exact same release**?
3. Is the battery actually charged? Charge briefly before retrying.

## 5. Wi-Fi shows an exclamation mark / "No internet" without a SIM

This port includes built-in connectivity check overrides. If a restricted network still triggers it, you can adjust via ADB:

```bash
adb shell settings put global captive_portal_http_url https://www.google.cn/generate_204
adb shell settings put global captive_portal_mode 0
```

## 6. How do I switch back to stock OS?

If your other slot (e.g. `_a`) still holds stock Android 15:

```bash
fastboot set_active a
fastboot reboot
```

This site does not host stock firmware.

## 7. Battery readout and `battery-soc-ok` in Recovery / FastbootD

Since the `2026-12-30` build, Recovery and FastbootD report real battery voltage and percentage via ADSP. `fastboot getvar battery-soc-ok` still prints `Fastboot HAL not found` because no standalone Fastboot HAL is bundled — this does not affect flashing or real battery readout.

## 8. `fastboot flash` fails with `FAILED (remote: 'unknown command')`

Nubia Z50 Ultra's retail ABL blocks `flash:` in **Bootloader Fastboot (`is-userspace: no`)** even when unlocked. Switch to **FastbootD (`is-userspace: yes`)** first:

```bash
fastboot reboot fastboot         # from Bootloader
# or from Android: adb reboot fastboot
fastboot getvar is-userspace     # MUST return is-userspace: yes
```

Then retry the 7 `fastboot flash` commands from [Step 2](/en/devices/nx712j/flash-recovery).
