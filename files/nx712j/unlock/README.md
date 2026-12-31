# Nubia Z50 Ultra (`NX712J`) 解锁与救砖核心文件

## 来源与致谢

本目录下的 4 个文件均提取自 **「中兴家族工具箱 1.3.1」**（原路径为工具箱内的 `bin/res/NX711J/` 与 `bin/tool/Android/`）。

**特别感谢「中兴家族工具箱」的作者**，没有这些公开整理的工程引导与解锁镜像，就无法实现脱离图形工具箱、基于开源工具的跨平台解锁流程。

> 说明：工具箱 `bin/conf/dev.csv` 中 `NX711J` 条目覆盖 `Z50 / Z50 Ultra / Z50 S Pro / Z60 S Pro`（Snapdragon 8 Gen 2 / UFS），已在 `NX712J` 真机验证可用。

## 文件清单与 SHA256

| 文件 | 大小 | 用途 |
| :--- | :--- | :--- |
| `devprg` | 1,735,524 B | 高通 9008 (EDL) Firehose 引导 |
| `abl_unlock.elf` | 1,048,576 B | 工程 ABL（写入 `abl_a` 以开放 Fastboot 解锁） |
| `frp_unlock.img` | 524,288 B | 解锁用 FRP 镜像（写入 `frp`） |
| `misc_torecovery.img` | 8,192 B | 强制进入 Recovery 的 `misc` 镜像（救砖备用） |

校验命令：

```bash
sha256sum -c SHA256SUMS.txt
```
