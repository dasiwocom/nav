---

name: Docker
url: https://www.docker.com/
open:
tags: [运维工具, 实用资源]
logo: attachments/logos/docker-com.webp
description: Docker 是开源的容器化平台，把应用及依赖打包成轻量容器，实现一次构建、到处运行，彻底改变了软件的开发与部署方式。它提供镜像、容器与编排工具，配合 Docker Hub 共享镜像，适合开发者、运维构建可移植、易扩展的应用环境。
rss:
permalink:

---

## 容器解决了什么

传统部署常遇到在我机器上能跑的尴尬，Docker 用容器把应用和它依赖的库、配置一起封装，保证开发、测试、生产环境一致。容器比虚拟机轻得多，秒级启动、资源共享更高效。一条 docker run 命令就能拉起 MySQL、Nginx 等服务，搭环境、做实验不必再污染本机，是微服务与 DevOps 的基础设施。

## 镜像与 Compose 编排

Docker 的生态围绕镜像（只读模板）和 Dockerfile（构建脚本）展开，镜像可推送到 Docker Hub 或私有仓库共享。多容器应用用 Docker Compose 定义：在 docker-compose.yml 里写明 Web、数据库、缓存等服务，一条命令即可整体启动。掌握这两个工具，基本就能应付本地开发和中小型部署；大规模集群则交给 Kubernetes。
