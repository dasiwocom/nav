---

name: MariaDB
url: https://mariadb.org/
open:
tags: [数据管理]
logo: attachments/logos/mariadb-org.webp
description: MariaDB 是 MySQL 的开源分支，由 MySQL 原作者主导，保持与 MySQL 良好的兼容性，采用 GPL 许可，提供 InnoDB 与 Aria 存储引擎、复制与 Galera 集群，并被众多 Linux 发行版默认集成，适合寻求自由、稳定关系数据库的网站与企业。
rss:
permalink:

---

## 从 MySQL 分叉而来

MariaDB 由 MySQL 创始人 Michael 「Monty」 Widenius 发起，目的是在 MySQL 被商业公司掌控后保留一个真正开源的关系数据库。它尽量保持与 MySQL 的协议和语法兼容，许多应用只需更换连接驱动即可平滑迁移。项目由基金会治理，发展路线不受单一厂商左右，社区贡献活跃。

## 存储引擎与集群能力

MariaDB 默认使用 InnoDB 事务引擎，并提供 Aria、MyISAM 等可选引擎以适应不同负载。复制方面支持主从复制和基于 Galera 的多主同步集群，可对写入做高可用；线程池和查询优化器也让并发场景下的表现更稳定可靠。

## 发行版生态与使用场景

作为自由软件，MariaDB 被 Red Hat、Debian、Ubuntu 等主流 Linux 发行版作为默认 MySQL 替代纳入仓库，安装升级非常方便。对于搭建网站后台、内容管理系统或需要可靠 SQL 数据库又希望规避商业授权的团队，它是成熟稳妥的选择。
