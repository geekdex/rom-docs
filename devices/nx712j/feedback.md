---
title: 问题反馈与讨论 · NX712J
description: Nubia Z50 Ultra (NX712J) LineageOS 24.0 社区反馈与讨论页面。基于 GitHub Discussions (giscus) 与 GitHub Issues。
head:
  - - meta
    - name: keywords
      content: Nubia Z50 Ultra, NX712J, LineageOS 24.0, 问题反馈, 评论, GitHub Discussions, Issues
  - - meta
    - property: og:title
      content: 问题反馈与讨论 · Nubia Z50 Ultra (NX712J)
  - - meta
    - property: og:description
      content: 提交 Nubia Z50 Ultra (NX712J) LineageOS 24.0 的使用体验、建议或 Bug 反馈。
---

# 问题反馈与讨论（Z50 Ultra / `NX712J`）

欢迎在这里交流 **Nubia Z50 Ultra (`NX712J`) LineageOS 24.0** 的使用体验、提出建议，或反馈遇到的问题。

::: tip 反馈前建议先查看
- [常见问题（FAQ）](/devices/nx712j/faq) —— 多数刷机、9008 识别与双卡问题已有排查方法
- [机型概览与已知问题](/devices/nx712j/#功能适配状态) —— 确认是否为已知待修项
:::

## 如何提供有效反馈

如果你遇到崩溃、无法开机、信号/通话异常等 Bug，**建议使用下方「提交结构化 Bug Issue」**，并在描述中尽量附带：

1. **构建版本**：例如 `lineage-24.0-20261230-UNOFFICIAL-NX712J`
2. **刷机方式**：全新安装（已格式化 Data）还是脏刷升级
3. **复现步骤**：具体操作与实际现象（对比预期现象）
4. **日志（如方便）**：
   ```bash
   # 抓取崩溃日志
   adb logcat -d -b crash > crash.txt

   # 抓取完整系统日志（复现后尽快执行）
   adb logcat -d > logcat.txt

   # 抓取当前内核日志（可能需要 root）
   adb shell su -c dmesg > dmesg.txt
   ```

::: warning 注意隐私安全
上传日志或截图前，请务必**隐藏手机号、IMEI、MAC 地址、Wi-Fi 密码或个人账号信息**。
:::

## 评论与反馈区

下方评论区由 **giscus** 驱动，数据存储在 `geekdex/rom-docs` 仓库的 **GitHub Discussions** 中，使用 GitHub 账号即可回复、点赞与参与楼中楼讨论。

<GiscusFeedback
  term="nx712j-feedback"
  device="Nubia Z50 Ultra (NX712J)"
  issue-label="device:nx712j"
/>
