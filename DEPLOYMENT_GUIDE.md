# 🚀 部署指南 - 获得公网域名

## 方案对比

| 平台 | 免费额度 | 域名 | 难度 | 推荐度 |
|------|---------|------|------|--------|
| **Railway** | $5/月 | ✅ 自动 `.railway.app` | ⭐ 超简单 | ⭐⭐⭐⭐⭐ |
| **Render** | 免费层 | ✅ 自动 `.onrender.com` | ⭐⭐ 简单 | ⭐⭐⭐⭐ |
| **Vercel** | 免费 | ✅ 自动 `.vercel.app` | ⭐⭐ 简单 | ⭐⭐⭐ |
| **阿里云** | 需付费 | ❌ 需购买 | ⭐⭐⭐⭐ 复杂 | ⭐⭐⭐ |

---

## 🥇 推荐：Railway.app 部署（5分钟）

### 步骤 1：注册账号

1. 访问 https://railway.app/
2. 点击 **"Start a New Project"**
3. 使用 GitHub 账号登录（推荐）

### 步骤 2：连接 GitHub

```bash
# 1. 提交代码到 Git
cd /Users/g01d-01-0926/Downloads/yijianhuanyi
git add .
git commit -m "Initial commit: Atelier AI"

# 2. 在 GitHub 创建仓库
# 访问 https://github.com/new
# 仓库名：atelier-ai
# 设为 Private（推荐）

# 3. 推送代码
git remote add origin https://github.com/你的用户名/atelier-ai.git
git branch -M main
git push -u origin main
```

### 步骤 3：Railway 部署

1. **创建新项目**
   - 在 Railway 点击 **"New Project"**
   - 选择 **"Deploy from GitHub repo"**
   - 选择你刚创建的 `atelier-ai` 仓库

2. **自动部署**
   - Railway 会自动检测到 Node.js 项目
   - 自动运行 `npm install` 和 `npm run build`
   - 等待 3-5 分钟完成部署

3. **获取域名**
   - 部署成功后，点击项目
   - 点击 **"Settings"** → **"Networking"**
   - 点击 **"Generate Domain"**
   - 你会得到：`https://你的项目名.up.railway.app`

### 步骤 4：测试

访问你的域名：`https://你的项目名.up.railway.app`

✅ 完成！你的网站已上线！

---

## 🥈 备选：Render.com 部署

### 步骤 1：注册

访问 https://render.com/ 并注册

### 步骤 2：创建 Web Service

1. 点击 **"New"** → **"Web Service"**
2. 连接 GitHub 仓库
3. 配置：
   - **Name**: `atelier-ai`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

4. 点击 **"Create Web Service"**

### 步骤 3：获取域名

部署完成后，你会得到：`https://atelier-ai.onrender.com`

---

## 🥉 备选：Vercel 部署（最快）

### 步骤 1：安装 Vercel CLI

```bash
npm install -g vercel
```

### 步骤 2：部署

```bash
cd /Users/g01d-01-0926/Downloads/yijianhuanyi
vercel
```

按提示操作：
- 登录 Vercel 账号
- 确认项目设置
- 等待部署完成

你会得到：`https://atelier-ai.vercel.app`

**注意**：Vercel 的 Serverless 环境可能不支持 SQLite，建议使用 Railway 或 Render。

---

## 🌐 绑定自定义域名

### 购买域名

推荐平台：
- **Namecheap** - $8-15/年
- **GoDaddy** - $12-20/年
- **Cloudflare** - 成本价
- **阿里云** - ¥29-99/年

### 在 Railway 绑定域名

1. 在 Railway 项目中，点击 **"Settings"** → **"Networking"**
2. 点击 **"Custom Domain"**
3. 输入你的域名：`atelier-ai.com`
4. 复制 Railway 提供的 DNS 记录

### 在域名注册商配置 DNS

添加 CNAME 记录：

| 类型 | 名称 | 值 |
|------|------|-----|
| CNAME | @ | xxx.up.railway.app |
| CNAME | www | xxx.up.railway.app |

等待 5-30 分钟生效。

---

## 📊 部署后检查清单

- [ ] 网站可以访问
- [ ] 图片正常显示
- [ ] 特效正常运行
- [ ] 邮箱收集功能正常
- [ ] 数据库正常工作
- [ ] HTTPS 已启用（自动）

---

## 🔧 环境变量配置

在 Railway 中设置环境变量：

```
NODE_ENV=production
PORT=5000
```

---

## 📈 监控和日志

### Railway 日志

在项目页面点击 **"Logs"** 查看实时日志

### 查看数据库

```bash
# 导出数据
curl https://你的域名.railway.app/api/waitlist/export
```

---

## 🚨 常见问题

### Q: 部署后数据库丢失？

A: Railway 免费层重启后可能丢失数据。升级到付费计划或使用外部数据库（PostgreSQL）。

### Q: 如何更新网站？

A: 修改代码后：
```bash
git add .
git commit -m "Update"
git push
```
Railway 会自动重新部署。

### Q: 域名没生效？

A: 检查 DNS 配置，等待最多 48 小时传播。

---

## 💰 成本估算

### Railway
- 免费 $5/月额度
- 超出后按使用量计费
- 预计成本：$0-5/月

### 自定义域名
- .com 域名：$10-15/年
- .ai 域名：$50-100/年

### 总成本
- 最低：**$0/月** + $10/年域名
- 推荐：**$5/月** + $10/年域名

---

## 🎉 快速开始

**最简单的方式（5分钟）：**

1. 提交代码到 GitHub
2. 注册 Railway.app
3. 连接 GitHub 仓库
4. 点击部署
5. 生成域名

**完成！你的网站已上线！** 🚀

---

需要帮助？查看：
- Railway 文档：https://docs.railway.app/
- Render 文档：https://render.com/docs
- Vercel 文档：https://vercel.com/docs

