---

name: PostgreSQL
url: https://www.postgresql.org/
open:
tags: [数据管理]
logo: attachments/logos/postgresql-org.webp
description: PostgreSQL 是功能强大的开源对象关系数据库，以严格遵循 SQL 标准、支持 JSONB、数组与自定义类型、MVCC 并发控制著称，可通过 PostGIS 等扩展增强能力，被称作「最先进的开源数据库」，适合复杂业务、地理信息与数据分析。
rss:
permalink:

---

## 标准兼容与丰富数据类型

PostgreSQL 以对 SQL 标准的严格实现闻名，支持外键、视图、事务和复杂查询。除常规类型外，它还原生支持 JSONB、数组、枚举和自定义类型，可在关系模型里灵活存储半结构化数据，减少额外引入文档数据库的必要。

## 并发、扩展与可靠性

通过 MVCC 多版本并发控制，读写操作互不阻塞，适合高并发场景。它提供强大的扩展机制：PostGIS 把数据库变成地理信息系统，pg_trgm 做模糊匹配，还有全文检索、分区表等能力。WAL 日志与时间点恢复为数据安全提供保障。

## 谁在选择 PostgreSQL

凭借稳定、功能全面和许可宽松，PostgreSQL 被大量互联网公司、科研机构与政府系统采用，也是许多 ORM 框架的默认后端。它适合数据结构复杂、查询逻辑重、对完整性要求高的业务；相比 MySQL，更偏向「功能优先」的设计取向。
