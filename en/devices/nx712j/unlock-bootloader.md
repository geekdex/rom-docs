---
title: Unlock Bootloader · NX712J
description: Cross-platform Bootloader unlock guide for Nubia Z50 Ultra (NX712J) using Google adb/fastboot and open-source bkerler/edl.
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, Bootloader unlock, bkerler edl, 9008 EDL, abl_unlock.elf, frp_unlock.img, fastboot flashing unlock
  - - meta
    - property: og:title
      content: Unlock Bootloader · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Cross-platform Bootloader unlock guide for Nubia Z50 Ultra (NX712J) using official Google tools and open-source edl.
---

# Step 1: Unlock Bootloader (`NX712J`)

> **Target baseline**: `NX712J` / `CN_PQ82A11`, stock Android 15 (`AQ3A.240812.002`)
> **Method**: Google `adb` / `fastboot` + open-source [`bkerler/edl`](https://github.com/bkerler/edl) + unlock files stored in this repo (Linux / macOS / Windows).

::: danger Unlocking erases all data
Back up your personal data, sign out of Nubia/Google accounts, disable Find My Device, and keep battery **≥ 50%**. Stop immediately if any output differs from expected and check [FAQ](/en/devices/nx712j/faq).
:::

::: info Credit
Core unlock files (`devprg`, `abl_unlock.elf`, `frp_unlock.img`) are extracted from **"ZTE Family Toolkit 1.3.1"** and archived at [`files/nx712j/unlock/`](https://github.com/geekdex/rom-docs/tree/main/files/nx712j/unlock).
:::

::: tip Already unlocked?
If `fastboot getvar unlocked` already returns `yes`, skip straight to [Step 2: Flash Recovery](/en/devices/nx712j/flash-recovery).
:::

## 1. Prepare Tools & Python Environment

1. Complete [Prepare Tools](/en/devices/nx712j/tools-setup) first (`adb`, `fastboot`, extracted archive, and Linux udev rules / Windows drivers).
2. Make sure **Python 3** is installed (`python3 --version`; on Windows install from [python.org](https://www.python.org/downloads/) with **Add python.exe to PATH** checked).
3. Enter the extracted repo and verify the unlock files:
   ```bash
   cd ~/nx712j/rom-docs-main   # Windows example: cd C:\nx712j\rom-docs-main
   cd files/nx712j/unlock && sha256sum -c SHA256SUMS.txt
   cd ../../..
   ```
4. Install `edl` dependencies (first time only):
   ```bash
   cd tools/edl
   python3 -m venv .venv
   .venv/bin/pip install -r requirements.txt
   cd ../..
   ```
   > **Windows PowerShell**: Use `python -m venv .venv`, `.venv\Scripts\pip install -r requirements.txt`, and `.venv\Scripts\python.exe` in commands below.

## 2. Enable USB Debugging & Enter 9008

1. Update the phone to stock **Android 15** (Settings → System Update).
2. Settings → About Phone → tap **Build number** 7 times → Developer Options → enable **USB debugging** (and **OEM unlocking** if present).
3. Connect, authorize the PC, and reboot into 9008 EDL:
   ```bash
   adb devices        # Expected: <serial>  device
   adb reboot edl     # Black screen is normal
   ```
4. Verify `05c6:9008` on Linux (or `QDLoader 9008` in Windows Device Manager):
   ```bash
   lsusb | grep -i 05c6
   ```

## 3. Back Up Stock `abl_a` and `frp` (Required)

Run from the repo root **before writing anything**:

```bash
UNLOCK=files/nx712j/unlock
EDL="tools/edl/.venv/bin/python tools/edl/edl.py"
mkdir -p backup

$EDL r abl_a backup/abl_a.img --memory=ufs --loader="$UNLOCK/devprg"
$EDL r frp   backup/frp.img   --memory=ufs --loader="$UNLOCK/devprg"
sha256sum backup/abl_a.img backup/frp.img
```

Verify both backup files are non-empty and completed with no `ERROR`.

## 4. Write Engineering `abl_a` and `frp_unlock.img`

> **Do NOT write `abl_b`**: Stock active slot is `_a`; only write `abl_a` and `frp`.

```bash
$EDL w abl_a "$UNLOCK/abl_unlock.elf" --memory=ufs --loader="$UNLOCK/devprg"
$EDL w frp   "$UNLOCK/frp_unlock.img" --memory=ufs --loader="$UNLOCK/devprg"
$EDL reset --loader="$UNLOCK/devprg"
```

After all three succeed, the phone reboots automatically.

## 5. Unlock via Fastboot

Reboot to Bootloader Fastboot and unlock:

```bash
adb reboot bootloader
fastboot devices
fastboot flashing get_unlock_ability   # Expected: 1
fastboot flashing unlock               # Expected: OKAY
```

On the phone confirmation screen:
- Press **Volume Down** to select **`UNLOCK THE BOOTLOADER`**
- Press **Power** to confirm (Volume Up is not required)

The phone wipes `/data` and reboots. Verify:

```bash
fastboot getvar unlocked               # Expected: unlocked: yes
```

## 6. (Optional, Recommended) Restore Stock `abl_a` & `frp`

Restoring stock `abl_a`/`frp` **does NOT relock the bootloader** and avoids engineering ABL quirks:

```bash
adb reboot edl
$EDL w abl_a backup/abl_a.img --memory=ufs --loader="$UNLOCK/devprg"
$EDL w frp   backup/frp.img   --memory=ufs --loader="$UNLOCK/devprg"
$EDL reset --loader="$UNLOCK/devprg"
```

## 7. After Unlocking

Complete initial setup, re-enable **USB debugging**, verify `adb devices` shows `device`, then continue:

[Step 2: Flash LineageOS Recovery →](/en/devices/nx712j/flash-recovery)

---

## Optional: Windows GUI Toolkit

If you prefer a GUI on Windows, **"ZTE Family Toolkit 1.3.1"** (selecting model **`NX711J`**) performs the exact same steps: 9008 → write engineering `abl_a` & `frp` → Fastboot `fastboot flashing unlock`. Always back up stock `abl_a` and `frp` first.
