---

name: Kotlin
url: https://kotlinlang.org/
open:
tags: [开发文档]
logo: attachments/logos/kotlinlang-org.svg
description: Kotlin 官网是 JetBrains 主导的语言门户，提供安装、互动教程、标准库文档及 Android、后端与多平台（KMP）指南。它语法简洁、与 Java 完全互操作，是 Android 首选语言，适合移动端和服务端开发者。
rss:
permalink:


---

## Kotlin 官网是什么？JetBrains 主导的语言门户

kotlinlang.org 是 Kotlin 语言的官方网站，由 JetBrains 主导维护，提供安装方式、互动教程、标准库文档以及针对 Android、后端和多平台（KMP）的专门指南。Kotlin 运行在 JVM 上，语法简洁且与 Java 完全互操作，自 2017 年起被 Google 宣布为 Android 官方首选语言。

## Kotlin 为什么能成为 Android 首选语言

Kotlin 在 Android 领域的地位来自几个实打实的优势。语法上，它用数据类、空安全类型、扩展函数和 when 表达式大幅减少样板代码，同样的功能往往比 Java 更短；空安全机制把 NullPointerException 从运行时提前到编译期，显著降低了崩溃率。

## Kotlin 官方教程与 Koans 怎么练

官网的 Getting started 栏目提供从安装编译器到写第一个程序的完整流程，并有面向不同背景的教程：Java 开发者可以看"Kotlin for Java developers"快速对照语法差异，新手则适合从基础语法章节顺次学习。

## Kotlin 多平台 KMP 能解决什么问题

Kotlin Multiplatform（KMP）是官网重点推广的方向，目标是在 Android、iOS、Web、桌面和后端之间共享代码。典型做法是把业务逻辑、数据模型和网络层写成公共模块，UI 层仍用各平台原生技术（Android 用 Jetpack Compose，iOS 用 SwiftUI），从而在保证原生体验的同时减少重复开发。

## Kotlin 与 Java 互操作：迁移现有项目的要点

Kotlin 与 Java 同跑在 JVM 上，互操作是它能平稳落地的关键。现有 Java 代码可以原样保留，Kotlin 文件直接调用 Java 类，反之亦然；Gradle 与 Maven 都支持混合编译。迁移时常见的注意点包括：Java 的可空类型在 Kotlin 中视为平台类型，需要显式处理；注解、静态方法和 SAM 转换有专门的调用写法。

## Kotlin 后端开发：Ktor 与 Spring Boot 支持

除了 Android，Kotlin 在服务端也有一席之地。Ktor 是 JetBrains 推出的轻量异步框架，天然支持协程，适合构建微服务和 API；Spring Boot 自 5.0 起正式支持 Kotlin，提供 Kotlin 专用的 DSL 与扩展，让依赖注入和配置写得更简洁。

## Kotlin 上手路线与常见疑问

推荐的上手路线是：先安装 IntelliJ IDEA 或 Android Studio，按官网指引配好环境，再用 Koans 和基础教程过一遍语法，接着跟着 Android 或后端方向的专项文档做一个小项目。常见疑问包括"Kotlin 会不会取代 Java"（更多是共存与渐进迁移）、"协程和线程有什么区别"（协程是用户态的轻量调度单元）、"学习成本高不高"（有 Java 基础的人上手很快）。
