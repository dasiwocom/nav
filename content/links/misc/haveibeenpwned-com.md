---

name: Have I Been Pwned
url: https://haveibeenpwned.com/
open:
tags: [网络安全, 实用资源]
logo: attachments/logos/haveibeenpwned-com.svg
description: Have I Been Pwned 是安全研究者 Troy Hunt 运营的数据泄露查询服务，输入邮箱即可查询是否出现在已知泄密库中，并提供 Pwned Passwords 密码泄露检测、域名监控和 API，适合担心账号安全的用户。
rss:
permalink:

---

## 邮箱泄露查询与通知

在首页输入常用邮箱，服务会列出它出现在哪些公开的数据泄露事件中，包括事件名称、泄露时间和涉及的数据类型，让你知道哪些平台需要尽快改密。若邮箱尚未泄密，可以订阅 Notify Me，一旦该地址出现在新的泄露记录里就会收到邮件提醒。查询不要求注册，日常体检很方便。

## 密码检测与接口调用

Pwned Passwords 检查某个密码是否曾在泄露事件中出现，只返回匹配次数而不传输完整密码，采用 k 匿名方式保护隐私。开发者可通过 API 把这个能力接入注册或改密流程，设置弱密码时即时提示。企业用户还能按域名监控邮箱泄露情况，适合安全运营团队。
