---
title: 解锁 Bootloader · NX712J
description: Nubia Z50 Ultra (NX712J) 基于 Google adb/fastboot 与开源 bkerler/edl 的 Bootloader 解锁步骤（跨平台通用），附 Windows 中兴家族工具箱补充说明。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, Bootloader 解锁, bkerler edl, 9008 EDL, abl_unlock.elf, frp_unlock.img, fastboot flashing unlock
  - - meta
    - property: og:title
      content: 解锁 Bootloader · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: 基于 Google 官方工具与开源 edl 的 Nubia Z50 Ultra (NX712J) Bootloader 解锁步骤。
---

# 第一步：解锁 Bootloader（`NX712J`）

> **适用基线**：`NX712J` / `CN_PQ82A11`，官方 Android 15（`AQ3A.240812.002`）
> **主线方案**：Google `adb` / `fastboot` + 开源 [`bkerler/edl`](https://github.com/bkerler/edl) + 本仓库提取的核心解锁文件（Linux / macOS / Windows 通用）。

::: danger 解锁会清空全部数据
开始前请备份个人资料、退出努比亚/Google 账号、关闭「查找设备」，电量保持 **≥ 50%**。任何一步输出与预期不符时立即停止，先查 [常见问题](/devices/nx712j/faq)。
:::

::: info 致谢
核心解锁文件（`devprg`、`abl_unlock.elf`、`frp_unlock.img`）提取自 **「中兴家族工具箱 1.3.1」**，已持久化至本仓库 [`files/nx712j/unlock/`](https://github.com/geekdex/nx741j_lineageos/tree/main/files/nx712j/unlock)。感谢工具箱作者的整理与分享。
:::

::: tip 已解锁可跳过
若 `fastboot getvar unlocked` 已返回 `yes`，直接前往 [第二步：刷入 Recovery](/devices/nx712j/flash-recovery)。
:::

## 1. 准备工具与 Python 环境

1. 确认已完成 [刷机工具准备](/devices/nx712j/tools-setup)：
   - 已安装最新版 `adb` / `fastboot`（`adb version && fastboot --version` 有输出）；
   - 已下载并解压 [nx741j_lineageos-main.zip](https://github.com/geekdex/nx741j_lineageos/archive/refs/heads/main.zip)（**无需 Git**；若使用 `git clone`，将下方路径中的 `nx741j_lineageos-main` 改为 `nx741j_lineageos`）；
   - Linux 已配置 udev 规则；Windows 已安装 ADB/Fastboot 与 Qualcomm 9008 驱动。
2. 确认电脑已安装 **Python 3**（`python3 --version`；Windows 若无，从 [python.org](https://www.python.org/downloads/) 安装并勾选 **Add python.exe to PATH**）。
3. 进入解压后的仓库目录并校验解锁文件：
   ```bash
   cd ~/nx741j/nx741j_lineageos-main   # Windows 示例：cd C:\nx741j\nx741j_lineageos-main
   cd files/nx712j/unlock && sha256sum -c SHA256SUMS.txt
   cd ../../..
   ```
4. 安装 `edl` 依赖（仅首次）：
   ```bash
   cd tools/edl
   python3 -m venv .venv
   .venv/bin/pip install -r requirements.txt
   cd ../..
   ```
   > **Windows PowerShell**：将后两行改为 `python -m venv .venv` 和 `.venv\Scripts\pip install -r requirements.txt`；下方命令中的 `.venv/bin/python` 改为 `.venv\Scripts\python.exe`。

## 2. 开启 USB 调试并进入 9008

1. 手机升级到官方 **Android 15**（设置 → 系统更新）。
2. 设置 → 关于手机 → 连点 **版本号** 7 次 → 开发者选项 → 开启 **USB 调试**（如有 **OEM 解锁** 一并开启）。
3. 连线授权后确认识别并重启进入 9008：
   ```bash
   adb devices        # 预期显示 <序列号>  device
   adb reboot edl     # 黑屏属正常现象
   ```
4. Linux 下确认出现 `05c6:9008`（Windows 在设备管理器看到 `QDLoader 9008`）：
   ```bash
   lsusb | grep -i 05c6
   ```

## 3. 备份原厂 `abl_a` 与 `frp`（务必执行）

在仓库根目录执行（写入前**先只读备份**，勿跳过）：

```bash
UNLOCK=files/nx712j/unlock
EDL="tools/edl/.venv/bin/python tools/edl/edl.py"
mkdir -p backup

$EDL r abl_a backup/abl_a.img --memory=ufs --loader="$UNLOCK/devprg"
$EDL r frp   backup/frp.img   --memory=ufs --loader="$UNLOCK/devprg"
sha256sum backup/abl_a.img backup/frp.img
```

确认两个备份文件非空、无 `ERROR` 再继续。

## 4. 写入工程 `abl_a` 与 `frp_unlock.img`

> **勿写 `abl_b`**：原厂活动槽位为 `_a`，只写入 `abl_a` 与 `frp`。

```bash
$EDL w abl_a "$UNLOCK/abl_unlock.elf" --memory=ufs --loader="$UNLOCK/devprg"
$EDL w frp   "$UNLOCK/frp_unlock.img" --memory=ufs --loader="$UNLOCK/devprg"
$EDL reset --loader="$UNLOCK/devprg"
```

三条命令无报错后设备会自动重启。

## 5. Fastboot 执行解锁

进入系统或直接重启进 Fastboot：

```bash
adb reboot bootloader
fastboot devices
fastboot flashing get_unlock_ability   # 预期返回 1
fastboot flashing unlock               # 预期返回 OKAY
```

手机屏幕出现确认界面时：
- 按 **音量减键** 选择 **`UNLOCK THE BOOTLOADER`**
- 按 **电源键** 确认（无需音量+键）

手机会自动清空 `/data` 并重启。验证解锁状态：

```bash
fastboot getvar unlocked               # 预期返回 unlocked: yes
```

## 6. （可选，推荐）恢复原厂 `abl_a` 与 `frp`

写回原厂镜像**不会重新锁回 Bootloader**，可减少工程镜像副作用：

```bash
adb reboot edl
$EDL w abl_a backup/abl_a.img --memory=ufs --loader="$UNLOCK/devprg"
$EDL w frp   backup/frp.img   --memory=ufs --loader="$UNLOCK/devprg"
$EDL reset --loader="$UNLOCK/devprg"
```

## 7. 解锁完成后

清空 `/data` 后需重新开机向导并**再次开启 USB 调试**，确认 `adb devices` 显示 `device`，然后前往：

[第二步：刷入 LineageOS Recovery →](/devices/nx712j/flash-recovery)

---

## 补充说明：Windows 图形工具箱（可选）

若你不习惯命令行且使用 Windows，也可以自行获取 **「中兴家族工具箱 1.3.1」**（机型选择 **`NX711J`**），其一键「解锁 BL」本质上执行的是完全相同的步骤：进 9008 → 写工程 `abl_a` 与 `frp` → 进 Fastboot 执行 `fastboot flashing unlock`。

> 再次感谢「中兴家族工具箱」作者提供相关工具与工程文件。使用工具箱前同样建议先备份原厂 `abl_a` 与 `frp`。
