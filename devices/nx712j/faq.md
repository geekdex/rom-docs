---
title: 常见问题 · NX712J
description: Nubia Z50 Ultra (NX712J) 刷机与解锁常见问题排查：按键损坏进入 Fastboot/Recovery、9008 识别失败、卡 Logo、网络检测、切回原厂槽位与电量显示说明。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, 9008 EDL, Fastboot, Recovery, 常见问题
  - - meta
    - property: og:title
      content: 常见问题 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: Nubia Z50 Ultra (NX712J) 刷机与解锁常见问题排查：按键损坏进入 Fastboot/Recovery、9008 识别失败、卡 Logo、网络检测、切回原厂槽位与电量显示说明。
---

# 常见问题（Z50 Ultra / `NX712J`）

## 1. 音量+键损坏，怎么进 Fastboot 或 Recovery？

系统可正常开机时，直接通过电脑命令重启，无需按实体键：

```bash
adb reboot bootloader   # 进入 Fastboot
adb reboot recovery     # 进入 Recovery
adb reboot edl          # 进入 9008 EDL 模式
```

## 2. 解锁时 `adb reboot edl` 后电脑识别不到 9008（`05c6:9008`）怎么办？

按以下顺序排查：

1. **换线换口**：使用支持数据传输的可靠 USB 数据线，直连电脑主板 USB 口（不要经过扩展坞 / USB Hub）。
2. **Windows**：在设备管理器中查看是否出现 `Qualcomm HS-USB QDLoader 9008`（或 libusb 设备），若显示黄色感叹号，运行本仓库 [`tools/edl/install_edl_win10_win11.ps1`](https://github.com/geekdex/nx741j_lineageos/blob/main/tools/edl/install_edl_win10_win11.ps1) 或安装标准 Qualcomm 9008 驱动后重新插拔，详见 [刷机工具准备](/devices/nx712j/tools-setup)。ADB / Fastboot 驱动见 Google 官方 [OEM USB 驱动程序](https://developer.android.google.cn/studio/run/oem-usb?hl=zh-cn) 页面。
3. **Linux**：运行 `lsusb | grep -i 05c6` 确认端口；若能看到 `05c6:9008` 但 `edl.py` 报权限错误或端口占用，执行：
   ```bash
   sudo modprobe -r qcserial
   sudo udevadm control --reload-rules && sudo udevadm trigger
   ```
   然后重新插拔数据线。
4. 确认手机已进入 9008：**屏幕全黑、无显示、无震动属于正常现象**。

## 3. `fastboot flashing get_unlock_ability` 返回 `0` 怎么办？

说明工程解锁镜像未生效。请回到 [第一步](/devices/nx712j/unlock-bootloader) 检查：

1. 确认写入的是 **`abl_a`**（本机活动槽位为 `_a`）的 `abl_unlock.elf`，以及 `frp` 的 `frp_unlock.img`；
2. 写入后重启进入 Fastboot，再次执行 `fastboot flashing get_unlock_ability`，期望返回 `1` 后再执行 `fastboot flashing unlock`。

## 4. 刷入后一直卡在 Nubia Logo 或黑屏怎么办？

按顺序检查以下 3 项：

1. 是否已在 Recovery 中执行过 **Factory reset → Format data/factory reset**？
2. [第二步](/devices/nx712j/flash-recovery) 刷入的 7 个配套镜像是否来自同一发布版本？
3. 手机是否真的有电？**不要相信 Recovery / FastbootD 里显示的 `100%+`**，建议先接充电器充电后再重试。

## 5. 未插手机卡时 Wi-Fi 显示感叹号 / 叉号？

本版本已内置国内网络连通性检测 RRO（默认指向 `http(s)://www.google.cn/generate_204`，含 `gstatic.cn` 备选）。如仍受特殊网络影响，可临时通过 ADB 调整：

```bash
adb shell settings put global captive_portal_http_url https://www.google.cn/generate_204
adb shell settings put global captive_portal_mode 0
```

## 6. 如何切回原厂系统？

如果另一个槽位（例如 `_a`）仍保留原厂 Android 15，可在 Fastboot 下直接切回：

```bash
fastboot set_active a
fastboot reboot
```

本站不提供原厂回滚固件，如需完整回滚，请自行准备对应机型（`CN_PQ82A11` · Android 15）的官方固件与回滚条件。

## 7. Recovery / FastbootD 电量显示与 `battery-soc-ok` 报错说明

自 `2026-12-30` 构建起，Recovery 已通过挂载 `modem` 分区、设置 `firmware_class.path=/firmware/image` 并按 `remoteproc*/name` 动态启动 ADSP，**`battery-voltage` 与 `battery-soc` 已能上报真实电量**（旧版 `2026-12-28` Recovery 会固定显示 `100%+` 假电量）。

在 FastbootD 中查询 `fastboot getvar battery-soc-ok` 时仍会提示 `Fastboot HAL not found`，原因是未打包独立 `android.hardware.fastboot` HAL，**不影响实际电量读取与刷机**。

## 8. `fastboot flash` 报 `FAILED (remote: 'unknown command')` 怎么办？

这是 Nubia Z50 Ultra **原厂零售版 ABL 在 Bootloader Fastboot（`is-userspace: no`）下的已知限制**（即使 `unlocked: yes` 也会拒绝 `flash:` 命令）。

解决方法：**先切换到 FastbootD（`is-userspace: yes`）再刷写**：

```bash
fastboot reboot fastboot         # 若当前已在 Bootloader
# 或在开机状态下直接：adb reboot fastboot
fastboot getvar is-userspace     # 必须返回 is-userspace: yes
```

确认返回 `is-userspace: yes` 后，再重新执行 [第二步](/devices/nx712j/flash-recovery) 中的 7 条 `fastboot flash` 命令，FastbootD 会自动匹配当前活动槽位（如 `vbmeta_b`、`boot_b`）。
