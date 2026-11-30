---

name: Rust
url: https://www.rust-lang.org/
open:
tags: [开发文档]
logo: attachments/logos/rust-lang-org.svg
description: Rust 官网是这门系统编程语言的官方门户，提供 rustup 安装方式、Rust 程序设计语言电子书、标准库文档与年度用户调查。Rust 以所有权机制保障内存安全且无 GC，适合系统编程、WebAssembly 与高性能服务开发。
rss:
permalink:


---

## Rust 官网是什么：系统编程语言的官方门户

rust-lang.org 是 Rust 语言的官方网站，提供 rustup 安装方式、《Rust 程序设计语言》电子书、标准库文档和年度用户调查。Rust 是一门专注于安全与性能的系统编程语言，由 Mozilla 发起、现由 Rust 基金会与社区共同维护。

## Rust 所有权机制为什么能保障内存安全

Rust 的内存安全来自编译期的所有权（ownership）系统：每个值在同一时刻只有一个所有者，所有者离开作用域时值自动释放；借用规则确保引用要么只有一个可变引用，要么有多个不可变引用，不能并存。这套规则让悬垂指针、重复释放、数据竞争等常见 bug 在编译阶段就被拦截，无需运行时 GC 开销。

## rustup 与工具链：Rust 的安装方式

官网推荐用 rustup 安装 Rust，它会同时安装编译器 rustc、包管理器 cargo 和工具链管理组件。rustup 的好处是可以轻松切换稳定版（stable）、测试版（beta）和 nightly 版，也能为不同项目固定工具链版本。

## 《Rust 程序设计语言》电子书怎么读

官网提供的"Rust 程序设计语言"（俗称 The Book）是公认最权威的入门书，中文版可在官网免费在线阅读。它从安装、猜数字小游戏开始，依次讲变量、数据类型、所有权、结构体、枚举、错误处理、泛型、trait、生命周期，再到并发和项目实战。

## Cargo 与 crates.io：Rust 的包生态

Cargo 是 Rust 的构建系统与包管理器，负责依赖解析、编译、测试和文档生成。新建项目用 cargo new，构建用 cargo build，运行测试用 cargo test，一条命令搞定常见流程。依赖来自 crates.io 这一官方包仓库，在 Cargo.toml 中声明即可，Cargo.lock 锁定精确版本以保证可重复构建。

## Rust 适合哪些场景：系统、Wasm 与高性能服务

Rust 的第一个主场是系统编程：操作系统组件、浏览器引擎（如 Firefox 的部分模块）、数据库和虚拟化工具都在采用它。凭借无 GC 的可预测性能和内存安全，它也很适合编写高性能网络服务、命令行工具（如 ripgrep、fd）和嵌入式程序。

## Rust 学习曲线与常见疑问

Rust 的学习曲线相对陡峭，主要难点在所有权、借用检查和生命周期这些全新概念上。常见疑问包括"和 C++ 比优势在哪"（内存安全由编译器保证，无需手动管理）、"开发效率低吗"（前期编译检查严格，但能减少后期调试）、"会不会取代 C++"（更多是互补）。
