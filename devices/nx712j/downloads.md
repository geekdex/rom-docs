---
title: 下载与更新日志 · NX712J
description: Nubia Z50 Ultra (NX712J) LineageOS 24.0 刷机包与镜像网盘总入口、已持久化到 Git 仓库的解锁核心文件与开源 edl 工具，以及 Google 官方工具直链。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS 24.0 下载, edl, abl_unlock.elf, devprg, SHA256 校验
  - - meta
    - property: og:title
      content: 下载与更新日志 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Nubia Z50 Ultra (NX712J) LineageOS 24.0 产物、解锁核心文件、开源 edl 工具与官方 Platform-Tools 下载清单。
---

# 下载与更新日志（Z50 Ultra / `NX712J`）

::: tip 获取方式说明
- **LineageOS 刷机包与配套镜像**：统一从下方 **Google Drive 总入口** 按文件名查找下载。
- **解锁核心文件与开源 `edl` 工具**：已直接持久化到 Git 仓库，可通过下方 GitHub 链接永久获取。
- **Google 官方 `platform-tools` / 驱动**：直接从官网下载。
:::

## 一、LineageOS 版本构建

同一版本内的 **完整刷机包** 与 **7 个配套镜像** 必须来自同一版本，切勿混刷。

<DownloadsHub />

## 二、解锁核心文件（已持久化到 Git 仓库）

::: info 来源与致谢
以下核心文件提取自 **「中兴家族工具箱 1.3.1」**（`bin/res/NX711J/` 与 `bin/tool/Android/`）。**感谢「中兴家族工具箱」作者的整理与分享。**
:::

仓库目录：[`files/nx712j/unlock/`](https://github.com/geekdex/nx741j_lineageos/tree/main/files/nx712j/unlock)

| 文件 | 用途 | 大小 | GitHub 直链 | SHA256 |
| :--- | :--- | :--- | :--- | :--- |
| `devprg` | 9008 Firehose 引导 | 1.7 MB | [下载](https://raw.githubusercontent.com/geekdex/nx741j_lineageos/main/files/nx712j/unlock/devprg) | `b505c376...24c71` |
| `abl_unlock.elf` | 工程 ABL（写入 `abl_a`） | 1.0 MB | [下载](https://raw.githubusercontent.com/geekdex/nx741j_lineageos/main/files/nx712j/unlock/abl_unlock.elf) | `a36f938e...ab90` |
| `frp_unlock.img` | 解锁 FRP（写入 `frp`） | 512 KB | [下载](https://raw.githubusercontent.com/geekdex/nx741j_lineageos/main/files/nx712j/unlock/frp_unlock.img) | `3bb83db9...0bbd` |
| `SHA256SUMS.txt` | 校验清单 | — | [查看](https://raw.githubusercontent.com/geekdex/nx741j_lineageos/main/files/nx712j/unlock/SHA256SUMS.txt) | — |

## 三、开源 9008 工具 `edl`（已持久化到 Git 仓库）

| 工具 | 仓库内持久化副本 | 上游开源仓库 | 说明 |
| :--- | :--- | :--- | :--- |
| `bkerler/edl`（GPL-3.0） | [`tools/edl/`](https://github.com/geekdex/nx741j_lineageos/tree/main/tools/edl) | [github.com/bkerler/edl](https://github.com/bkerler/edl) | 已剔除无关大二进制（9.9 MB），含 `Drivers/` 规则 |

## 四、基础工具（官方直链）

| 工具 | 官方下载 | 说明 |
| :--- | :--- | :--- |
| Android SDK Platform-Tools（`adb` / `fastboot`） | [Google 开发者中国网站](https://developer.android.google.cn/studio/releases/platform-tools?hl=zh-cn)（[Windows](https://googledownloads.cn/android/repository/platform-tools-latest-windows.zip) / [macOS](https://googledownloads.cn/android/repository/platform-tools-latest-darwin.zip) / [Linux](https://googledownloads.cn/android/repository/platform-tools-latest-linux.zip)） | 解压即可使用 |
| Windows ADB / Fastboot 驱动 | [OEM USB 驱动](https://developer.android.google.cn/studio/run/oem-usb?hl=zh-cn) / [Google USB 驱动](https://developer.android.google.cn/studio/run/win-usb?hl=zh-cn) | 仅 Windows 需要 |
| 高通 9008 (EDL) 驱动 | [bkerler/edl Windows 安装脚本](https://github.com/geekdex/nx741j_lineageos/blob/main/tools/edl/install_edl_win10_win11.ps1) | 仅 Windows 需要 |

> 安装与验证见 [刷机工具准备](/devices/nx712j/tools-setup)。

## 五、校验 SHA256

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt
```

```powershell
# Windows PowerShell
Get-FileHash .\<文件名> -Algorithm SHA256
```
