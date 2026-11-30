---

name: Flathub
url: https://flathub.org/
open:
tags: [应用下载]
logo: attachments/logos/flathub-org.svg
description: Flathub 是 Linux 桌面最活跃的 Flatpak 应用仓库，汇集 GIMP、VS Code 等应用。应用以沙盒运行、权限可控，依赖由统一运行时提供，一次安装即可在 Fedora、Ubuntu、Arch 上使用。
rss:
permalink:


---

## Flathub 是什么：Linux 桌面最活跃的 Flatpak 应用仓库

Flathub 是 Linux 桌面上最活跃的 Flatpak 应用仓库，汇集了 GIMP、VS Code、LibreOffice 等大量桌面应用。它解决的核心问题是：让 Linux 用户不再因发行版不同而四处找包，通过一个统一来源获取最新版本的图形应用。Flathub 上的应用以 Flatpak 格式打包，自带运行时依赖，与系统发行版相对解耦，因此 Fedora、Ubuntu、Arch 用户都能安装到相同版本。对新手而言，Flathub 相当于 Linux 世界的“应用商店”，把复杂的依赖问题交给打包者处理。

## Flathub 怎么安装应用：命令行与图形界面

在 Flathub 安装应用有两种常见方式：命令行与图形界面。命令行用户可先安装 flatpak 并添加 Flathub 远程源，再用 flatpak install 命令安装目标应用；图形界面用户则可在 GNOME Software、KDE Discover 等软件中心里直接搜索 Flathub 应用并安装，操作与手机应用商店类似。安装后在应用菜单启动即可，更新可通过 flatpak update 或软件中心统一完成。建议新手从图形界面入手，熟练后再用命令行管理，效率更高。

## Flathub 沙盒运行与权限可控机制

Flathub 上的应用默认运行在沙盒中，与系统其他部分隔离，权限可控是其重要特性。一款应用默认只能访问自己的数据目录，若需读取主目录、访问网络或摄像头，需显式授权，用户可通过 flatpak override 或图形权限工具查看与调整。这种机制限制了恶意或有缺陷应用的影响范围，提升桌面安全性。例如，一个图片查看器不该有联网权限，你就可以把它关掉。理解并善用权限控制，是发挥 Flathub 安全优势的关键。

## Flathub 统一运行时依赖：一次安装跨发行版

Flathub 应用依赖由统一运行时（runtime）提供，这是它能跨发行版的关键。常见的 Freedesktop 与 GNOME 运行时由社区维护，应用共享这些基础库，避免每个软件各自捆绑一份。好处是同一应用在不同发行版上版本一致、界面统一，开发者也不必为 Ubuntu、Fedora、Arch 分别打包。代价是首次安装某个运行时可能占用几百 MB 磁盘空间，但多个应用共享后边际成本很低。对网络条件有限的用户，可留意运行时体积，优先安装常用应用。

## Flathub 和 Snap Store、发行版软件中心对比

Flathub 常与 Snap Store、发行版自带软件中心被拿来比较。Flathub 基于 Flatpak，社区驱动、应用更新快，权限模型清晰；Snap Store 由 Canonical 运营，snap 包同样跨发行版，但与 Ubuntu 生态结合更紧；发行版软件中心则来源官方、与系统集成度最高，但版本可能偏旧。三者并非互斥，许多 Linux 用户会同时启用。若你在 Fedora 上想用最新版 GIMP，Flathub 通常是首选；若追求与系统包管理一致，则发行版仓库更稳妥。

## Flathub 适合谁用：Fedora、Ubuntu 与 Arch 用户

Flathub 适合各类 Linux 桌面用户，尤其是 Fedora、Ubuntu、Arch 等主流发行版使用者。开发者可用它快速获取最新版工具，设计师可用它安装 GIMP、Inkscape 等创作软件，普通用户则把它当应用商店获取日常软件。由于沙盒与权限机制，注重安全的用户也能从中受益。需要注意的是，Flathub 以图形应用为主，命令行工具仍需依赖发行版包管理器；部分闭源软件或需要深度系统集成的应用，可能不在仓库中，需要另寻渠道。

## Flathub 常见问题：依赖体积与更新失败

Flathub 的常见问题包括首次下载体积大、更新失败与应用启动慢。首次安装运行时会占用较多空间，属正常现象，后续应用共享即可；更新失败多因远程源配置异常或网络中断，可运行 flatpak update 查看报错，或检查 remote 是否正确。应用启动慢有时是沙盒首次索引导致，稍等即可。遇到权限问题，可用 flatpak permissions 检查授权。保持 flatpak 与运行时为最新版，能减少兼容性问题；若某应用长期不更新，可到 Flathub 页面反馈。
