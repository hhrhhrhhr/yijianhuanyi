# Atelier AI - Fashion Video Generation Landing Page

一个现代化的AI时尚视频生成平台落地页，包含动画效果、视频展示和邮箱收集功能。

## 功能特点

- 🎨 **现代设计**：采用暗黑主题配合荧光绿点缀，打造时尚科技感
- 🎬 **视频背景**：动态视频背景提升视觉冲击力
- ✨ **动画效果**：流畅的气泡动画和渐变背景
- 📧 **邮箱收集**：完整的waitlist功能，使用SQLite存储
- 📱 **响应式设计**：完美适配各种设备

## 技术栈

### 前端
- HTML5 + CSS3
- 原生JavaScript
- Google Fonts (Bebas Neue, IBM Plex Mono)
- 视频资源来自Mixkit

### 后端
- **TypeScript** - 类型安全
- **Node.js 18+** - 运行时环境
- **Express** - Web框架
- **Better-SQLite3** - SQLite数据库
- **CORS** - 跨域支持

## 快速开始

### 前置要求

- Node.js 18.0 或更高版本
- npm 或 yarn

### 1. 安装依赖

```bash
npm install
```

### 2. 运行开发服务器

```bash
npm run dev
```

或使用启动脚本：

```bash
chmod +x run.sh
./run.sh
```

### 3. 访问网站

打开浏览器访问：**http://localhost:5000**

## 可用脚本

- `npm run dev` - 启动开发服务器（带热重载）
- `npm run build` - 编译TypeScript到JavaScript
- `npm start` - 运行生产版本
- `npm run type-check` - 检查TypeScript类型错误

## API 端点

### POST /api/waitlist
添加邮箱到waitlist

**请求体：**
```json
{
  "email": "user@example.com"
}
```

**成功响应（200）：**
```json
{
  "message": "Successfully joined the waitlist! You are #42 in line.",
  "position": 42
}
```

**错误响应：**
- `400` - 邮箱格式无效
- `409` - 邮箱已存在
- `500` - 服务器错误

### GET /api/waitlist
获取waitlist统计信息

**响应：**
```json
{
  "total": 42,
  "last_signup": "2025-10-29 01:30:00"
}
```

### GET /api/waitlist/export
导出所有waitlist邮箱（⚠️ 生产环境需要添加认证）

**响应：**
```json
{
  "emails": [
    {
      "email": "user1@example.com",
      "created_at": "2025-10-29 09:00:00"
    }
  ]
}
```

## 项目结构

```
yijianhuanyi/
├── src/
│   ├── server.ts          # Express服务器
│   └── database.ts        # 数据库操作
├── dist/                  # 编译后的JavaScript（自动生成）
├── index.html             # 前端页面
├── package.json           # Node.js依赖
├── tsconfig.json          # TypeScript配置
├── waitlist.db           # SQLite数据库（运行后自动生成）
├── run.sh                # 快速启动脚本
├── Dockerfile            # Docker配置
├── docker-compose.yml    # Docker Compose配置
├── .env.example          # 环境变量示例
├── .gitignore           # Git忽略文件
├── README.md            # 本文件
├── DEPLOY.md            # 部署指南
├── DOMAIN_SETUP.md      # 域名配置指南
└── QUICKSTART.md        # 快速开始指南
```

## 数据库结构

### waitlist 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键，自增 |
| email | TEXT | 邮箱地址（唯一） |
| created_at | TIMESTAMP | 创建时间 |

## 部署指南

### 使用 PM2 部署（生产环境推荐）

1. 安装PM2：
```bash
npm install -g pm2
```

2. 编译TypeScript：
```bash
npm run build
```

3. 使用PM2启动：
```bash
pm2 start dist/server.js --name atelier-ai
pm2 save
pm2 startup
```

### 使用 Docker 部署

```bash
# 构建镜像
docker build -t atelier-ai .

# 运行容器
docker run -d \
  --name atelier \
  -p 5000:5000 \
  -v $(pwd)/data:/app/data \
  atelier-ai
```

或使用 Docker Compose：

```bash
docker-compose up -d
```

### 域名配置

详细步骤请查看：[DOMAIN_SETUP.md](DOMAIN_SETUP.md)

#### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
PORT=5000
NODE_ENV=production
DATABASE_PATH=./waitlist.db
```

## 开发建议

### 1. 生产环境安全

- ✅ 为 `/api/waitlist/export` 添加认证
- ✅ 使用环境变量管理配置
- ✅ 启用HTTPS
- ✅ 添加速率限制（使用 `express-rate-limit`）
- ✅ 设置 `NODE_ENV=production`

### 2. 性能优化

- ✅ 使用CDN加速静态资源
- ✅ 启用Gzip压缩（Nginx）
- ✅ 压缩视频文件
- ✅ 使用PM2集群模式

### 3. 功能扩展

可以添加的功能：
- 📧 邮件通知（使用 Nodemailer）
- 📊 Google Analytics集成
- 🔐 管理后台（查看waitlist）
- 📱 社交媒体分享按钮
- 🌐 国际化支持

## 常用操作

### 查看数据库

```bash
# 使用better-sqlite3 CLI
npx better-sqlite3 waitlist.db

# 或使用sqlite3
sqlite3 waitlist.db "SELECT * FROM waitlist;"
```

### 备份数据库

```bash
cp waitlist.db waitlist_backup_$(date +%Y%m%d).db
```

### 查看日志（PM2）

```bash
pm2 logs atelier-ai
```

### 重启服务（PM2）

```bash
pm2 restart atelier-ai
```

## 故障排查

### 端口已被占用

```bash
# 查找占用5000端口的进程
lsof -i :5000

# 或使用其他端口
PORT=3000 npm run dev
```

### TypeScript编译错误

```bash
# 检查类型错误
npm run type-check

# 清理并重新构建
rm -rf dist
npm run build
```

### 数据库锁定

如果遇到 "database is locked" 错误：
- Better-SQLite3使用WAL模式，并发性能更好
- 如果仍有问题，考虑升级到PostgreSQL

## 浏览器支持

- ✅ Chrome (最新)
- ✅ Firefox (最新)
- ✅ Safari (最新)
- ✅ Edge (最新)
- ⚠️ IE11 不支持

## 性能指标

- 首次加载：< 2秒
- 交互响应：< 100ms
- Lighthouse评分：90+

## License

MIT License

## 相关链接

- [TypeScript文档](https://www.typescriptlang.org/docs/)
- [Express文档](https://expressjs.com/)
- [Better-SQLite3文档](https://github.com/WiseLibs/better-sqlite3)

---

**Made with ❤️ for the future of fashion**

需要帮助？查看 [QUICKSTART.md](QUICKSTART.md) 或 [DEPLOY.md](DEPLOY.md)
