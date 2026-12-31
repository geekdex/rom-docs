---
title: 安装 LineageOS 24.0 · NX712J
description: 在 LineageOS Recovery 中格式化 Data，通过 adb sideload 安装 Nubia Z50 Ultra (NX712J) 的 LineageOS 24.0 完整刷机包并重启进入系统。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS 24.0, adb sideload, Format data, Android 17
  - - meta
    - property: og:title
      content: 安装 LineageOS 24.0 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: 在 LineageOS Recovery 中格式化 Data，通过 adb sideload 安装 Nubia Z50 Ultra (NX712J) 的 LineageOS 24.0 完整刷机包并重启进入系统。
---

# 第三步：安装 LineageOS 系统（Nubia Z50 Ultra / `NX712J`）

> **前置条件**：已完成 [第二步：刷入 Recovery](/devices/nx712j/flash-recovery)，设备当前位于 LineageOS Recovery 主菜单。
> **目标**：格式化 Data，通过 `adb sideload` 安装完整刷机包，重启进入 LineageOS 24.0。

::: warning 严格按顺序操作
本页步骤仅适用于 LineageOS 24.0 在 `NX712J` 上的安装。格式化 Data 会再次清空 `/data`，请确认个人资料已备份；任何一步失败时请先停止并查看 [常见问题](/devices/nx712j/faq)。
:::

## 基本准备要求

1. 设备已进入 LineageOS Recovery 主菜单。
2. 前往 [下载与更新日志](/devices/nx712j/downloads) 下载最新的完整刷机包 `lineage-24.0-20261231-UNOFFICIAL-NX712J.zip` 及 `SHA256SUMS.txt`，放在电脑上的已知目录。
3. 校验 SHA256（Windows PowerShell）：
   ```powershell
   (Get-FileHash .\lineage-24.0-20261231-UNOFFICIAL-NX712J.zip -Algorithm SHA256).Hash.ToLower()
   ```
   应与 [下载与更新日志](/devices/nx712j/downloads) 中的 `ca2868e8…acd1f` 一致；Linux / macOS 可用 `sha256sum -c SHA256SUMS.txt`。校验不通过请重新下载。
4. 手机电量 ≥ 50%。
5. 电脑已安装 Android SDK Platform-Tools（`adb`），若未安装见 [刷机工具准备](/devices/nx712j/tools-setup)（官方下载：[Google 开发者中国网站 · SDK 平台工具](https://developer.android.google.cn/studio/releases/platform-tools?hl=zh-cn)）。

::: info 无需额外驱动
本步在 Recovery 下通过 `adb sideload` 完成，沿用 [刷机工具准备](/devices/nx712j/tools-setup) 中的 ADB / Fastboot USB 驱动即可，**不需要高通 9008 驱动**。
:::

## 1. 格式化 Data（首次刷入必做）

在 Recovery 主菜单中依次选择：

1. **Factory reset**
2. **Format data/factory reset**
3. **Format data**

确认格式化操作，等待左下角提示格式化完成（此操作会清空 `/data` 并显示确认文本），然后点击左上角**返回按钮**回到 Recovery 主菜单。

::: info 为什么必须格式化 Data？
从原厂 Android 15 或其他系统切换到本适配时，`/data` 中的加密与文件结构不兼容，仅做 Wipe 不够，必须执行 **Format data** 才能正常开机。
:::

## 2. 使用 `adb sideload` 安装刷机包

1. 在 Recovery 主菜单中依次选择：
   - **Apply update**
   - **Apply from ADB**
2. 屏幕会显示 `Now send the package you want to apply to the device with "adb sideload <filename>"...`，此时在电脑终端执行（将文件名替换为你下载的**真实路径**）：
   ```powershell
   adb sideload lineage-24.0-20261231-UNOFFICIAL-NX712J.zip
   ```
3. 等待传输与安装完成（通常 2–5 分钟）。
   - **预期结果**：手机屏幕显示安装完成且**没有红色报错**，电脑终端输出 `Total xfer: 1.00x`。

::: info 进度停在 47% 是正常现象
`adb sideload` 结束时，电脑终端经常会停在 `serving: '...' (~47%)` 并随后输出 `Total xfer: 1.00x`。这是因为进度百分比按压缩包传输量计算，而安装在设备端继续解压写入；**以手机屏幕是否显示安装完成、有无红色报错为准**。
:::

::: warning 出现红色报错怎么办？
若手机屏幕出现 `E: ...` 或红色错误提示，说明安装失败，**不要重启**。先确认 zip 文件 SHA256 校验通过、已执行 Format data、数据线连接稳定，然后重新执行 `adb sideload`。
:::

## 3. 重启进入 LineageOS

1. 安装完成后，返回 Recovery 主菜单（若仍在 sideload 界面，选择 **Go Back** 或 **←**）。
2. 选择 **Reboot system now**。
3. **首次开机约需 1–3 分钟**，耐心等待开机动画结束，即可进入 LineageOS 初始化向导。

::: tip 刷机完成后的小贴士
- 本版本已内置国内网络连通性检测配置，未插手机卡连接国内 Wi-Fi 时一般不会出现感叹号/叉号；若仍有，见 [常见问题](/devices/nx712j/faq) 第 5 节。
- 如首次启动异常卡在 Logo，可重启回 Recovery 再执行一次 **Format data/factory reset**。
- 后续有新版本时，可在 Recovery 中直接 `Apply update → Apply from ADB` 刷入新包（无需再次解锁 Bootloader）。
:::

## 全部完成！

你现在已经安装了 LineageOS 24.0 (`NX712J`)。建议：

- 查阅 [机型概览与功能状态](/devices/nx712j/) 了解已验证功能与已知问题；
- 遇到问题先查 [常见问题](/devices/nx712j/faq)；
- 关注 [下载与更新日志](/devices/nx712j/downloads) 获取后续版本。
