---

name: Flameshot
url: https://flameshot.org/
open:
tags: [录屏截图]
logo: attachments/logos/flameshot-org.webp
description: 开源免费的截图工具里,Flameshot 把截完图就地标注这件事做得足够顺手。框选区域后直接画箭头、加序号、打马赛克、写文字,还能一键传图床,Windows、macOS、Linux 全平台可用,适合常写教程、提 issue 的开发者。
rss:
permalink:


---


## Flameshot 怎么设置快捷键

装好后先别急着用,默认可能没有全局热键或与系统冲突。Windows 和 macOS 版在托盘图标右键进入配置页,自己绑定全局快捷键,常用方案是 Print Screen 键绑截图、再配一个组合键绑不带标注的纯截图。Linux 下各桌面环境不同:GNOME 在设置的键盘快捷键里添加自定义命令 flameshot gui;KDE 在系统设置的快捷键页绑定。注意 Wayland 会话下全局热键可能失效,需要按官方文档配置 Portal 权限或改用桌面自带绑定。配置支持导出导入,换电脑把旧配置搬过去,热键和偏好一次性就位。

## Flameshot 免费吗,开源协议是什么

完全免费且开源,代码托管在 GitHub,采用 GPL-3.0 协议,无广告、无会员、无功能阉割,所有标注功能全量开放。项目用 C++ 和 Qt 编写,社区活跃,issue 几天内通常有回复。安装方式:Windows 去官网或 GitHub Releases 下载安装包;macOS 可用 Homebrew 执行 brew install --cask flameshot;主流 Linux 发行版的软件仓库直接包管理器安装。公司环境也能合规使用,截图产出的图片归你,商用没有授权顾虑。终端里执行 flameshot gui 也能直接呼出截图,写进脚本可以做到定时抓屏。

## Flameshot 和 Snipaste、ShareX 对比

三者定位不同。Flameshot 的长项是标注工具集:箭头、矩形、椭圆、序号计数、文字、马赛克、高亮全在一排工具栏里,截完即标,适合写文档配图;Snipaste 的强项是贴图,截图可以钉在桌面上当参考层,标注功能相对简单;ShareX 是重型选手,自动加水印、自动上传、自动 OCR 的流水线无人能敌,但学习成本高。轻量带标注选 Flameshot,贴图工作流选 Snipaste,要自动化流水线选 ShareX。三款都免费,按场景共存,不必二选一。

## Flameshot 的标注功能怎么用

呼出截图框选区域后,工具条出现在选区周边,从左到右依次是画笔、直线、箭头、矩形、椭圆、文字、序号、马赛克、高亮等。几个实用细节:序号工具每点一次自动递增数字,写步骤教程不用手动编号;马赛克支持涂抹打码,处理聊天记录截图必备;所有形状画完后再拖动控制点还能微调,颜色和粗细可即时更换。标注完成后点工具条上的复制按钮直接进剪贴板,或选保存到本地、上传图床。提醒:文字标注要先选字号再落笔,画布上不能事后改字号。工具条最右侧是撤销和重做,标错不用重截,回退一步再来。

## Linux 下 Flameshot 常见问题

最常见的是 Wayland 下无法截图或截出黑屏,原因是对截图协议支持不一:GNOME 需要安装 xdg-desktop-portal 并授权截图权限;KDE 的 Wayland 会话已原生支持;Sway 用户要按文档开启对应权限配置。其次是托盘图标不显示,GNOME 需要装 AppIndicator 扩展。多显示器用户注意配置里的多屏支持开关。偶发更新后配置丢失,配置文件在 .config/flameshot 下,升级前备份。总体而言 X11 会话最稳,Wayland 问题先查官方专页。不想动系统仓库的话还有 AppImage 打包,下载单个文件就能跑,跨发行版通用。
