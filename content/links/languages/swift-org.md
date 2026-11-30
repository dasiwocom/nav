---

name: Swift
url: https://www.swift.org/
open:
tags: [开发文档]
logo: attachments/logos/swift-org.webp
description: Swift 官网是苹果开源的语言门户，提供编译器下载、版本演进说明、标准库文档与社区资源。它兼顾脚本般的简洁与编译性能，是 iOS/macOS 开发主力，并延伸到服务端与命令行，适合 Apple 平台及跨平台开发者。
rss:
permalink:


---

## Swift 官网是什么：苹果开源的语言门户

swift.org 是苹果开源的 Swift 语言官方网站，提供编译器下载、版本演进说明、标准库文档和社区资源。Swift 于 2014 年发布，2015 年开源，兼顾脚本般的简洁语法与编译型语言的性能，是 iOS、macOS、watchOS 和 tvOS 开发的主力语言，并逐步延伸到服务端与命令行。

## Swift 为什么兼顾脚本感与编译性能

Swift 的语法简洁现代：类型推断让变量声明更短，可选类型（Optional）把空值处理显式化，协议扩展和泛型让代码既灵活又安全。它采用编译器优化，生成的代码性能接近 C，同时保留了脚本语言般的表达力， playground 和 REPL 可以即时看到结果。

## Swift 版本演进与 ABI 稳定

Swift 的版本迭代较快，language 与标准库都有明显变化。Swift 5 实现了 ABI 稳定，意味着应用二进制接口不再随语言版本剧变，开发者可以更放心地发布库和使用系统 Swift 运行时；同时它带来了模块稳定性，改善了大规模项目的编译体验。

## Swift 标准库与文档在哪查

swift.org 的 Documentation 栏目提供语言指南、标准库参考和大量示例。标准库中的 Array、Dictionary、String、Set 以及协议（如 Collection、Sequence）设计得很讲究，理解它们有助于写出地道的 Swift 代码。

## Swift 服务端与命令行：Swift on Server

Swift 并不局限于 Apple 设备。Swift 基金会推动的服务端生态提供了 Vapor、Hummingbird 等 Web 框架，以及 SwiftNIO 这一高性能异步网络框架，后者也是许多基础设施组件的基石。命令行方面，用 Swift 编写的 swift-format、SourceKit-LSP 等工具展示了它在开发者工具领域的潜力。

## Swift 与 Objective-C 混编及迁移

在 Apple 平台的历史项目中，Swift 与 Objective-C 常常共存。Swift 可以直接调用 Objective-C 的类和 C 的 API，通过桥接头文件（Bridging Header）暴露给 Swift；反向调用则需要 @objc 标记和生成的头文件。

## Swift 学习路径与注意事项

推荐路径是：先在 swift.org 下载并安装工具链（macOS 用户通常使用 Xcode 附带的 Swift），再用官方的"A Swift Tour"快速过一遍语法，接着跟着语言指南系统学习，最后选定方向深入——Apple 应用开发需配合 Xcode 与 SwiftUI，服务端则研究 Vapor 或 SwiftNIO。
