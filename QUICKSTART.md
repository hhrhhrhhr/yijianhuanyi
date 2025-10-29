# 🚀 快速开始指南（TypeScript版本）

欢迎使用 Atelier AI！这个指南将帮助你在5分钟内启动网站。

## ⚡️ 一键启动

### macOS/Linux

```bash
chmod +x run.sh
./run.sh
```

### Windows

```bash
npm install
npm run dev
```

服务器启动后，打开浏览器访问：**http://localhost:5000**

---

## 📋 技术栈

✅ **TypeScript + Node.js**
- 无需Python环境
- 类型安全
- 现代化开发体验

✅ **Express框架**
- 轻量级Web框架
- 中间件支持
- 广泛的生态系统

✅ **Better-SQLite3**
- 同步API，代码简洁
- WAL模式，高性能
- 零配置

---

## 📦 安装步骤

### 1. 检查Node.js

确保安装了Node.js 18或更高版本：

```bash
node --version  # 应该显示 v18.x.x 或更高
```

如果未安装，从这里下载：https://nodejs.org/

### 2. 克隆或下载项目

```bash
cd /Users/g01d-01-0926/Downloads/yijianhuanyi
```

### 3. 安装依赖

```bash
npm install
```

这会安装：
- `express` - Web框架
- `cors` - 跨域支持
- `better-sqlite3` - SQLite数据库
- `typescript` - TypeScript编译器
- `tsx` - TypeScript执行器（开发用）

### 4. 启动开发服务器

```bash
npm run dev
```

你会看到：

```
🎨 Atelier AI server is running!
📍 Local: http://localhost:5000
🌐 Network: http://0.0.0.0:5000

✨ Press Ctrl+C to stop the server
```

---

## 🎯 功能清单

### ✅ 改进的视觉效果
- 动态渐变背景（`gradientShift`动画）
- 流畅的气泡动画效果
- 改进的按钮悬停动画
- 更好的阴影和光效
- 玻璃态模糊效果

### ✅ 视频展示
- Hero区域的背景视频
- Gallery区域的6个视频展示
- 所有视频自动播放、循环、静音
- 鼠标悬停放大效果

### ✅ Waitlist功能
- 完整的邮箱收集表单
- 实时邮箱格式验证
- 成功/失败消息提示
- 显示排队位置
- 防止重复提交
- SQLite数据库持久化

### ✅ TypeScript后端
- 类型安全的API
- Express RESTful接口
- CORS跨域支持
- 错误处理中间件

---

## 📁 项目结构

```
yijianhuanyi/
├── src/                   # TypeScript源代码
│   ├── server.ts         # Express服务器主文件
│   └── database.ts       # 数据库操作函数
├── dist/                  # 编译后的JavaScript（自动生成）
├── index.html             # 前端页面
├── package.json           # Node.js依赖配置
├── tsconfig.json          # TypeScript编译配置
├── waitlist.db           # SQLite数据库（自动生成）
├── run.sh                # 快速启动脚本
├── Dockerfile            # Docker配置
├── docker-compose.yml    # Docker Compose配置
└── 文档/
    ├── README.md         # 详细文档
    ├── QUICKSTART.md     # 本文件
    ├── DEPLOY.md         # 部署指南
    └── DOMAIN_SETUP.md   # 域名配置指南
```

---

## 🔧 常用命令

### 开发模式（带热重载）

```bash
npm run dev
```

修改 `src/` 下的文件会自动重启服务器。

### 生产模式

```bash
# 1. 编译TypeScript
npm run build

# 2. 运行编译后的代码
npm start
```

### 类型检查

```bash
npm run type-check
```

### 查看数据库

```bash
# 方法1: 使用sqlite3命令行
sqlite3 waitlist.db "SELECT * FROM waitlist;"

# 方法2: 使用Node.js
node -e "const db = require('better-sqlite3')('waitlist.db'); console.table(db.prepare('SELECT * FROM waitlist').all());"
```

### 导出邮箱列表

访问浏览器：
```
http://localhost:5000/api/waitlist/export
```

或使用curl：
```bash
curl http://localhost:5000/api/waitlist/export | jq
```

---

## 🌐 API使用示例

### 添加邮箱到Waitlist

```bash
curl -X POST http://localhost:5000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```

响应：
```json
{
  "message": "Successfully joined the waitlist! You are #1 in line.",
  "position": 1
}
```

### 获取统计信息

```bash
curl http://localhost:5000/api/waitlist
```

响应：
```json
{
  "total": 1,
  "last_signup": "2025-10-29 01:30:00"
}
```

---

## 🎨 自定义配置

### 修改端口

方法1 - 环境变量：
```bash
PORT=3000 npm run dev
```

方法2 - 创建 `.env` 文件：
```env
PORT=3000
NODE_ENV=development
```

### 修改颜色主题

编辑 `index.html` 中的CSS变量：

```css
:root {
    --charcoal: #111111;    /* 主背景色 */
    --volt-green: #CEFF00;  /* 强调色 - 改成你喜欢的颜色 */
    --white: #FFFFFF;       /* 文字颜色 */
    --grey: #888888;        /* 次要文字颜色 */
}
```

### 替换视频

编辑 `index.html`，找到视频标签并替换 `src`：

```html
<video autoplay loop muted playsinline>
    <source src="你的视频URL" type="video/mp4">
</video>
```

免费视频资源：
- **Mixkit**: https://mixkit.co/free-stock-video/
- **Pexels**: https://www.pexels.com/videos/
- **Pixabay**: https://pixabay.com/videos/

---

## 🐛 故障排查

### 问题1: 端口已被占用

**错误信息**:
```
Error: listen EADDRINUSE: address already in use :::5000
```

**解决方案**:

```bash
# 查找占用端口的进程
lsof -i :5000

# 杀死进程
kill -9 <PID>

# 或使用其他端口
PORT=3000 npm run dev
```

### 问题2: 找不到模块

**错误信息**:
```
Cannot find module 'express'
```

**解决方案**:

```bash
# 删除node_modules重新安装
rm -rf node_modules package-lock.json
npm install
```

### 问题3: TypeScript编译错误

**解决方案**:

```bash
# 清理编译产物
rm -rf dist

# 重新编译
npm run build

# 检查类型错误
npm run type-check
```

### 问题4: 数据库错误

**错误信息**:
```
SqliteError: attempt to write a readonly database
```

**解决方案**:

```bash
# 检查文件权限
ls -la waitlist.db

# 修改权限
chmod 644 waitlist.db
```

---

## 📊 下一步

### 基础配置
- [ ] 购买域名
- [ ] 配置云服务器
- [ ] 设置SSL证书
- [ ] 配置CDN

### 功能扩展
- [ ] 添加邮件通知
  ```bash
  npm install nodemailer
  ```
- [ ] 集成Google Analytics
- [ ] 添加管理后台
- [ ] 实现速率限制
  ```bash
  npm install express-rate-limit
  ```

### 内容优化
- [ ] 替换品牌Logo
- [ ] 更新文案
- [ ] 使用自己的视频
- [ ] 添加更多案例

---

## 💡 专业提示

### 1. 使用PM2管理进程

```bash
# 安装PM2
npm install -g pm2

# 启动应用
npm run build
pm2 start dist/server.js --name atelier-ai

# 开机自启
pm2 startup
pm2 save

# 查看日志
pm2 logs atelier-ai

# 重启
pm2 restart atelier-ai
```

### 2. 设置数据库备份

创建备份脚本 `backup.sh`：

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p backups
cp waitlist.db backups/waitlist_$DATE.db
# 只保留最近7天的备份
find backups -name "waitlist_*.db" -mtime +7 -delete
echo "Backup created: backups/waitlist_$DATE.db"
```

添加到crontab（每天凌晨2点）：
```bash
crontab -e
# 添加：
0 2 * * * /path/to/yijianhuanyi/backup.sh
```

### 3. 监控性能

```bash
# 安装clinic
npm install -g clinic

# 分析性能
clinic doctor -- node dist/server.js
```

---

## 🚀 部署到生产环境

详细部署指南请查看：[DEPLOY.md](DEPLOY.md)

快速部署命令：

```bash
# 1. 编译
npm run build

# 2. 使用PM2启动
pm2 start dist/server.js --name atelier-ai -i max

# 3. 配置Nginx反向代理
# 参考 DOMAIN_SETUP.md
```

---

## 📞 需要帮助？

- 📖 查看 [README.md](README.md) 了解详细信息
- 🌐 查看 [DOMAIN_SETUP.md](DOMAIN_SETUP.md) 配置域名
- 🚀 查看 [DEPLOY.md](DEPLOY.md) 部署到服务器

---

**祝你好运！🎉**

TypeScript版本比Python版本更快、更稳定、类型更安全！
