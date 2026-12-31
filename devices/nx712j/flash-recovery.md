---
title: 刷入 LineageOS Recovery · NX712J
description: 校验 SHA256 后通过 Fastboot 为 Nubia Z50 Ultra (NX712J) 刷入 vbmeta、boot、init_boot、dtbo、vendor_boot 与 recovery 启动链镜像。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS Recovery, fastboot flash, vbmeta, vendor_boot
  - - meta
    - property: og:title
      content: 刷入 LineageOS Recovery · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: 校验 SHA256 后通过 Fastboot 为 Nubia Z50 Ultra (NX712J) 刷入 vbmeta、boot、init_boot、dtbo、vendor_boot 与 recovery 启动链镜像。
---

# 第二步：刷入 LineageOS Recovery（Nubia Z50 Ultra / `NX712J`）

> **前置条件**：已完成 [刷机工具准备](/devices/nx712j/tools-setup) 与 [第一步：解锁 Bootloader](/devices/nx712j/unlock-bootloader)，且 `fastboot getvar unlocked` 返回 `yes`。
> **目标**：刷入启动链与 Recovery 七件套，使设备能够进入 LineageOS Recovery 以安装系统。
> **主线系统**：Windows（命令在 PowerShell / 命令提示符中执行；Linux / macOS 命令相同，仅校验方式不同）。

::: warning 严格按顺序操作
以下 7 个镜像**必须来自同一个发布版本**，切勿混用旧版 `vendor_boot.img` 或原厂 `vbmeta.img`，否则可能无法进入系统或出现启动异常。任何一条命令输出非 `OKAY` 时请立即停止。
:::

## 基本准备要求

1. 确认设备已解锁 Bootloader：`fastboot getvar unlocked` 返回 `unlocked: yes`。
2. 前往 [下载与更新日志](/devices/nx712j/downloads) 下载 **`images/`** 目录中的全部 7 个镜像与 `SHA256SUMS.txt`，放到电脑上的同一目录。
3. 在该目录校验 SHA256：
   - **Windows（PowerShell）**：逐个比对，输出应与 [下载与更新日志](/devices/nx712j/downloads) 第三节的 SHA256 一致：
     ```powershell
     Get-ChildItem *.img | ForEach-Object {
       "$($_.Name)  $((Get-FileHash $_.FullName -Algorithm SHA256).Hash.ToLower())"
     }
     ```
     或使用命令提示符：`certutil -hashfile boot.img SHA256`（逐个文件替换文件名）。
   - **Linux / macOS**：
     ```bash
     sha256sum -c SHA256SUMS.txt    # 预期每行输出 OK
     ```
   校验不通过请重新下载，不要刷入损坏的镜像。
4. 手机电量 ≥ 50%，USB 数据线直连电脑主板 USB 口。

::: info 无需额外驱动
本步全程在 Fastboot 下完成，只要 [刷机工具准备](/devices/nx712j/tools-setup) 中的 ADB / Fastboot USB 驱动已装好即可，**不需要再装高通 9008 驱动**（那是解锁时用的）。
:::

## 1. 进入 Fastboot（Bootloader）模式

解锁完成后设备已清空数据，若尚未重新开启 USB 调试，请先完成开机向导并打开 **设置 → 系统 → 开发者选项 → USB 调试**，授权电脑。

1. 连接手机与电脑，在终端执行：
   ```powershell
   adb reboot bootloader
   ```
2. 确认设备已被 Fastboot 识别：
   ```powershell
   fastboot devices
   ```
   **预期输出**：`<设备序列号>    fastboot`。若输出为空，检查设备管理器中的「Android Bootloader Interface」驱动（[刷机工具准备](/devices/nx712j/tools-setup)）并更换数据线 / USB 口；更多见 [常见问题](/devices/nx712j/faq)。
3. （可选）查看当前活动槽位，通常是 `a` 或 `b`：
   ```powershell
   fastboot getvar current-slot
   ```

## 2. 刷入启动链与 Recovery 镜像

在终端中切换到解压后的 **`images/`** 目录，**依次**执行以下 7 条命令：

```powershell
fastboot flash --disable-verity --disable-verification vbmeta vbmeta.img
fastboot flash --disable-verity --disable-verification vbmeta_system vbmeta_system.img
fastboot flash boot boot.img
fastboot flash init_boot init_boot.img
fastboot flash dtbo dtbo.img
fastboot flash vendor_boot vendor_boot.img
fastboot flash recovery recovery.img
```

**预期结果**：每一条命令都输出 `Sending '...'` → `Writing '...'` → `OKAY`。若某条报 `FAILED (remote: ...)`，请停止并排查，不要继续后续命令。

::: warning 首次刷入前请核对分区名
分区名为 `vbmeta`、`vbmeta_system`、`boot`、`init_boot`、`dtbo`、`vendor_boot`、`recovery`，共 7 个，缺一不可。不要刷 `abl`、`frp` 或 `super` 等分区。
:::

## 3. 重启进入 LineageOS Recovery

所有命令均显示 `OKAY` 后，直接重启进入 Recovery：

```powershell
fastboot reboot recovery
```

稍等片刻，屏幕会进入带有 **LineageOS Logo** 的 Recovery 界面。看到主菜单（包含 `Factory reset`、`Apply update`、`Reboot system now` 等选项）即表示本步完成。

::: info 电量读取说明
自 `2026-12-30` 构建起，Recovery 已修复 ADSP 动态加载与 `firmware_class.path`，`fastboot getvar battery-voltage` / `battery-soc` 会上报真实电量。若仍使用旧版 `2026-12-28` Recovery，则可能固定显示 `100%+` 假电量。
:::

::: tip 无法进入 Recovery？
若重启后卡在 Nubia Logo 或黑屏，请按 [常见问题](/devices/nx712j/faq) 第 4 节逐项检查：7 个镜像是否同版本、是否已格式化 Data、电量是否充足。
:::

---

下一步：[第三步：安装 LineageOS 系统 →](/devices/nx712j/install-os)
