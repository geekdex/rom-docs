---
title: Nubia Z50 Ultra (NX712J) 适配概览
description: Nubia Z50 Ultra (NX712J / PQ82A11) LineageOS 24.0 (Android 17) 非官方社区适配：已验证功能、已知问题、刷机前准备与特殊启动模式。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, PQ82A11, LineageOS 24.0, Android 17, 适配状态, 刷机准备
  - - meta
    - property: og:title
      content: Nubia Z50 Ultra (NX712J) · LineageOS 24.0 适配概览
  - - meta
    - property: og:description
      content: Nubia Z50 Ultra (NX712J / PQ82A11) LineageOS 24.0 (Android 17) 非官方社区适配：已验证功能、已知问题、刷机前准备与特殊启动模式。
---

# Nubia Z50 Ultra (`NX712J`)

### codename: `NX712J`

**LineageOS 24.0 (Android 17) · 非官方 (`UNOFFICIAL`) 适配**

::: warning 当前版本：测试版（Beta）
本版本目前适合折腾与测试用户，**不建议作为主力机盲刷日用**。请先阅读下方的 [已真机验证正常](#已真机验证正常) 与 [已知问题 / 尚未验证](#已知问题-尚未验证)，确认可接受后再开始刷机。
:::

## 下载

- [下载与更新日志](/devices/nx712j/downloads) —— 包含解锁 + Recovery 基础准备包、完整刷机包与各文件 SHA256。

## 安装教程

请严格按顺序完成以下步骤，每一步都包含逐条命令、预期输出与异常处理：

0. [刷机工具准备（adb / fastboot / Windows 驱动）](/devices/nx712j/tools-setup) —— 从 Google 开发者中国网站安装 Platform-Tools 与所需 USB 驱动
1. [第一步：解锁 Bootloader](/devices/nx712j/unlock-bootloader) —— 开启 OEM 解锁、9008 备份与写入工程 `abl`/`frp`、Fastboot 执行解锁
2. [第二步：刷入 LineageOS Recovery](/devices/nx712j/flash-recovery) —— 校验基础准备包并刷入 7 个启动链镜像
3. [第三步：安装 LineageOS 系统](/devices/nx712j/install-os) —— 格式化 Data、`adb sideload` 安装、重启进入系统

## 真机截图

以下为 `NX712J` 运行 LineageOS 24.0（Android 17，截自 `20261231` 构建）的实际屏幕截图：

<div class="nl-shot-grid">
  <figure>
    <img src="/images/devices/nx712j/homescreen.png" alt="Nubia Z50 Ultra LineageOS 24.0 桌面" loading="lazy" />
    <figcaption>Trebuchet 桌面主页</figcaption>
  </figure>
  <figure>
    <img src="/images/devices/nx712j/app-drawer.png" alt="Nubia Z50 Ultra LineageOS 24.0 应用抽屉" loading="lazy" />
    <figcaption>内置应用抽屉</figcaption>
  </figure>
  <figure>
    <img src="/images/devices/nx712j/about-android17.png" alt="Nubia Z50 Ultra Android 17 系统版本信息" loading="lazy" />
    <figcaption>Android 17 版本信息</figcaption>
  </figure>
</div>

## 特殊启动模式

| 模式 | 进入方式 |
| :--- | :--- |
| **Fastboot / Bootloader** | 系统内 `adb reboot bootloader`（无需按实体键） |
| **FastbootD（刷写分区用）** | 系统内 `adb reboot fastboot`；Bootloader 下 `fastboot reboot fastboot` |
| **LineageOS Recovery** | 系统内 `adb reboot recovery`；或 Fastboot 下 `fastboot reboot recovery` |
| **9008 / EDL** | 系统内 `adb reboot edl`（屏幕黑屏属正常现象） |
| **Recovery（变砖时）** | 9008 向 `misc` 分区写入 `boot-recovery\0` |

::: info 实体按键说明
本机测试机音量+键硬件断路损坏，因此全流程使用 ADB 命令进入各模式；解锁确认界面仅需 **音量减键 + 电源键**。实测 Nubia ABL 会忽略 `bootonce-bootloader`，但 **100% 响应 `boot-recovery\0`**。
:::

## 设备基本信息

| 项目 | 信息 |
| :--- | :--- |
| **机型 / 代号** | `NX712J` / `PQ82A11` (`CN_PQ82A11`) |
| **芯片平台** | Qualcomm Snapdragon 8 Gen 2 (`SM8550` / `kalama`) |
| **原厂基线** | Android 15 (`CN_PQ82A11-user 15 AQ3A.240812.002`) |
| **适配系统** | LineageOS 24.0 (Android 17, `UNOFFICIAL`) |
| **分区架构** | A/B 动态分区 (`super` = 10 GiB) |
| **当前最新版本** | `2027-01-01`（详见 [下载与更新日志](/devices/nx712j/downloads)） |

## 功能适配状态

以下为 **当前最新版本 `2027-01-01`** 的实测适配状态；变更记录与校验信息请查看 [下载与更新日志](/devices/nx712j/downloads)。

### 已真机验证正常
- 120Hz 亮屏显示、触摸屏、原生自动亮度（原厂 49 点亮度曲线）、USB / ADB / MTP / USB Gadget
- Wi-Fi（2.4GHz / 5GHz 扫描、连接、自动回连、出厂 MAC 正常、内置国内网络连通性检测）
- 相机（4/4 颗镜头全部正常：`.5x` 超广角 / `1x` 主摄 / `2.3x` 潜望长焦 / 屏下前摄；拍照、手电筒正常）
- 视频录制（原生 `4K@30fps`：`.5x / 1x / 2.3x`；原生 `4K@60fps` 与 `1080p@60fps`：`1x / 2.3x`；立体声 AAC 48kHz 与 Glimpse 硬解播放正常）
- 16:9 前摄区域动态纯黑遮罩（`Nx712jUdcMask`，仅在前摄打开时生效）
- 音频（双艾为 `aw882xx` 扬声器外放正常、麦克风录音正常）
- 蓝牙（开启与扫描正常，0 崩溃）
- 硬件传感器（33/33 运行正常）、震动马达（`oneshot` 正常）
- **屏下指纹**（Goodix `gf95xx` UDFPS 录入、锁屏图标样式、HBM 自动关闭与解锁均已验证正常）
- **Recovery / FastbootD 电量读取**（ADSP 动态加载与 `firmware_class.path` 已修复，`battery-voltage` / `battery-soc` 上报真实电量）
- **电池使用情况与功耗统计**（已合入原厂 `power_profile.xml` 并迁移至 Android 17 格式，亮屏时间与耗电归因正常）
- **双卡 DSDS、5G `NR_SA`、IMS/VoNR 通话与短信/数据**（中国广电 `46015` `n41` + 中国联通 `46001` `n78` 同时 5G 在网与 IMS 注册；VoNR/VoLTE 通话听筒、免提、静音与话筒均已真机人耳确认正常；双卡互发及 `10099`/`10010` 短信与移动数据均正常）

### 已知问题 / 尚未验证
- **安全性未最终收敛**：当前 SELinux 仍为 `permissive`，且保留早期调试用 ADB 配置。
- **`fastboot getvar battery-soc-ok` 报 `Fastboot HAL not found`**：未打包独立 Fastboot HAL，不影响 `battery-voltage` / `battery-soc` 正常读取。
- **脏刷提醒**：若从早期不含 `CarrierConfigResTarget` 的版本脏刷升级，需清理 `/data/user_de/0/com.android.phone/files/carrierconfig-*.xml` 旧缓存后重启/重载 `com.android.phone`，否则已缓存运营商（如中国联通 `carrierId=1436`）可能无法启用 VoLTE/VoNR。
- **无害日志噪声**：`vendor_cnd` 查询缺失的 `vendor.qti.data.nwmgr.INwMgr`；`QTI PowerHAL` 打印 `Failed to acquire lock`。
- **尚未验证**：NFC 刷卡、红外遥控、GPS 室外定位、高功率快充。

## 刷机前准备清单

开始之前，请确认你已经准备好：

1. **完整备份手机数据**（解锁 Bootloader 和格式化 Data 会清空所有资料）。
2. **手机电量 ≥ 50%**（建议充至 80% 以上）。
3. **可靠的 USB 数据线**，直连电脑主板 USB 口（不要经过不稳定扩展坞）。
4. 电脑已安装 Android SDK **Platform-Tools**（`adb` 和 `fastboot`），Windows 还需安装对应 USB 驱动，详见 [刷机工具准备](/devices/nx712j/tools-setup)（官方下载：[Google 开发者中国网站 · SDK 平台工具](https://developer.android.google.cn/studio/releases/platform-tools?hl=zh-cn)）：
   ```bash
   adb version
   fastboot --version
   ```
5. 前往 [下载与更新日志](/devices/nx712j/downloads) 下载对应的 **基础准备包** 与 **完整刷机包**，并核对 SHA256。

## 遇到问题

- [常见问题](/devices/nx712j/faq)
- [问题反馈与讨论](/devices/nx712j/feedback) —— 在线评论（GitHub Discussions）或提交 Bug Issue
