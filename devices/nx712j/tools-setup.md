---
title: 刷机工具准备 · NX712J
description: 下载 Google 官方 Android SDK Platform-Tools (adb / fastboot)，配置 Windows ADB 与开源 edl 的 Qualcomm 9008 驱动，或 Linux udev 规则。
head:
  - - meta
    - name: keywords
      content: Android SDK Platform-Tools, adb, fastboot, Qualcomm HS-USB QDLoader 9008, USB 驱动, bkerler edl
  - - meta
    - property: og:title
      content: 刷机工具准备 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: 下载 Google 官方 Android SDK Platform-Tools (adb / fastboot)，配置 Windows ADB 与开源 edl 的 9008 驱动或 Linux udev 规则。
---

# 刷机工具准备（`adb` / `fastboot` 与驱动）

只需配置一次，后续解锁、刷入 Recovery 与安装系统全程复用。

| 系统 | `adb` / `fastboot` | 9008 (EDL) 解锁 |
| :--- | :--- | :--- |
| **Linux / macOS** | 下载官方 `platform-tools` 即可（**无需驱动**） | Linux 跑 `tools/edl/` 需配置 udev 规则并屏蔽 `qcserial` |
| **Windows** | 下载官方 `platform-tools` + **ADB / Fastboot USB 驱动** | 需安装 **9008 USB 驱动**（见下方开源脚本） |

## 1. 安装 Android SDK Platform-Tools（官方直链）

从 **Google 开发者中国网站** 获取最新版 `platform-tools`（请勿使用旧版 `fastboot`）：

- 下载页：[developer.android.google.cn/studio/releases/platform-tools](https://developer.android.google.cn/studio/releases/platform-tools?hl=zh-cn)
  - [Windows](https://googledownloads.cn/android/repository/platform-tools-latest-windows.zip)
  - [macOS](https://googledownloads.cn/android/repository/platform-tools-latest-darwin.zip)
  - [Linux](https://googledownloads.cn/android/repository/platform-tools-latest-linux.zip)

解压至无中文、无空格的路径（例如 Windows `C:\platform-tools\`，Linux/macOS `~/platform-tools/`），并加入 `PATH`：

- **Linux / macOS**：`export PATH="$HOME/platform-tools:$PATH"`
- **Windows**：系统属性 → 高级 → 环境变量 → 系统变量 `Path` → 新增 `C:\platform-tools` → 重开终端

验证：

```bash
adb version
fastboot --version
```

## 2. 下载解锁工具包（无需安装 Git）

本站已把所需的 **9008 开源工具 (`tools/edl/`)** 与 **解锁核心文件 (`files/nx712j/unlock/`)** 放在同一个仓库压缩包中，直接下载解压即可：

- **方式 A（推荐，无需 Git）**：点击下载 [nx741j_lineageos-main.zip](https://github.com/geekdex/nx741j_lineageos/archive/refs/heads/main.zip)，解压到不含中文和空格的目录（例如 Windows `C:\nx741j\`，Linux/macOS `~/nx741j/`）。解压后得到 `nx741j_lineageos-main` 文件夹，里面包含：
  - `tools/edl/`：开源 9008 通信工具（`edl.py` 与驱动脚本）
  - `files/nx712j/unlock/`：解锁核心文件
- **方式 B（已装 Git 可选）**：
  ```bash
  git clone --depth 1 https://github.com/geekdex/nx741j_lineageos.git
  ```
  > 若用 `git clone`，下面命令中的目录名 `nx741j_lineageos-main` 改为 `nx741j_lineageos`。

## 3. 配置 9008 与 USB 驱动

### Linux

无需安装 USB 驱动。打开终端，**先进入刚才解压的目录**，再配置一次 udev 规则（防止系统抢占 9008 端口）：

```bash
cd ~/nx741j/nx741j_lineageos-main/tools/edl
sudo cp Drivers/51-edl.rules /etc/udev/rules.d/
sudo cp Drivers/blacklist-qcserial.conf /etc/modprobe.d/
sudo udevadm control --reload-rules && sudo udevadm trigger
sudo modprobe -r qcserial 2>/dev/null || true
```

### Windows（仅 Windows 需要）

1. **ADB / Fastboot USB 驱动**：按 Google 官方 [安装 OEM USB 驱动程序](https://developer.android.google.cn/studio/run/oem-usb?hl=zh-cn) / [Google USB 驱动程序](https://developer.android.google.cn/studio/run/win-usb?hl=zh-cn) 指引安装，直到 `adb devices` 与 `fastboot devices` 能识别手机。
2. **Qualcomm 9008 (EDL) 驱动**：进入解压后的 `tools\edl\` 目录，右键以**管理员身份**用 PowerShell 运行 `install_edl_win10_win11.ps1`（或自行安装标准 **Qualcomm HS-USB QDLoader 9008** 驱动）。进入 9008 后，设备管理器无黄色感叹号即正常。

## 4. 验证清单

| 检查项 | 命令 / 位置 | 预期结果 |
| :--- | :--- | :--- |
| ADB / Fastboot | `adb version && fastboot --version` | 均输出版本号 |
| 系统内识别 | `adb devices` | `<序列号>    device` |
| Fastboot 识别 | `fastboot devices` | `<序列号>    fastboot` |
| 9008 识别 | Linux `lsusb \| grep -i 05c6` / Windows 设备管理器 | `05c6:9008` / `QDLoader 9008` |

遇到识别失败请查 [常见问题](/devices/nx712j/faq)。

---

下一步：[第一步：解锁 Bootloader →](/devices/nx712j/unlock-bootloader)
