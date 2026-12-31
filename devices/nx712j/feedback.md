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

# 问题反馈与讨论（`NX712J`）

交流 **Nubia Z50 Ultra (`NX712J`) LineageOS 24.0** 使用体验或反馈问题。使用 GitHub 账号即可直接评论；提交前请留意隐藏日志/截图中的手机号、IMEI、MAC 等隐私信息。

<GiscusFeedback
  term="nx712j-feedback"
  device="Nubia Z50 Ultra (NX712J)"
  issue-label="device:nx712j"
/>

::: details 反馈 Bug 时建议附带的信息与日志命令（点击展开）
若遇到崩溃、无法开机、信号/通话异常等 Bug，建议使用上方 **「提交结构化 Bug Issue」**，并尽量附带：

1. **构建版本**：例如 `lineage-24.0-20261231-UNOFFICIAL-NX712J`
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

反馈前也可先查阅 [常见问题（FAQ）](/devices/nx712j/faq) 或 [机型概览与已知问题](/devices/nx712j/#功能适配状态)。
:::
