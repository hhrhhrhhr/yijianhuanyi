# 部署指南

本指南将帮助你将Atelier AI网站部署到生产环境。

## 目录
- [本地部署](#本地部署)
- [云服务器部署](#云服务器部署)
- [Docker部署](#docker部署)
- [域名配置](#域名配置)
- [SSL证书配置](#ssl证书配置)

---

## 本地部署

### 方法1：使用启动脚本（推荐）

```bash
chmod +x run.sh
./run.sh
```

### 方法2：手动启动

```bash
# 创建虚拟环境
python3 -m venv venv

# 激活虚拟环境
source venv/bin/activate  # macOS/Linux
# 或
venv\Scripts\activate  # Windows

# 安装依赖
pip install -r requirements.txt

# 运行服务器
python app.py
```

访问：`http://localhost:5000`

---

## 云服务器部署

推荐的云服务提供商：
- **阿里云** - 适合中国用户
- **腾讯云** - 适合中国用户
- **AWS** - 全球覆盖
- **DigitalOcean** - 简单易用
- **Vercel** - 静态网站（需要配置Serverless函数）

### 使用阿里云ECS部署

1. **购买ECS实例**
   - 选择Ubuntu 20.04或CentOS 7
   - 至少1核2GB内存
   - 配置安全组，开放80和443端口

2. **SSH连接到服务器**
   ```bash
   ssh root@your-server-ip
   ```

3. **安装依赖**
   ```bash
   # 更新系统
   apt update && apt upgrade -y
   
   # 安装Python和pip
   apt install python3 python3-pip python3-venv nginx -y
   ```

4. **上传代码**
   ```bash
   # 在本地电脑运行
   scp -r /Users/g01d-01-0926/Downloads/yijianhuanyi root@your-server-ip:/var/www/
   ```

5. **配置应用**
   ```bash
   cd /var/www/yijianhuanyi
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   pip install gunicorn
   ```

6. **使用systemd管理服务**
   
   创建 `/etc/systemd/system/atelier.service`：
   ```ini
   [Unit]
   Description=Atelier AI Web Application
   After=network.target

   [Service]
   User=www-data
   WorkingDirectory=/var/www/yijianhuanyi
   Environment="PATH=/var/www/yijianhuanyi/venv/bin"
   ExecStart=/var/www/yijianhuanyi/venv/bin/gunicorn -w 4 -b 127.0.0.1:5000 app:app

   [Install]
   WantedBy=multi-user.target
   ```

   启动服务：
   ```bash
   systemctl daemon-reload
   systemctl start atelier
   systemctl enable atelier
   systemctl status atelier
   ```

7. **配置Nginx反向代理**
   
   创建 `/etc/nginx/sites-available/atelier`：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;

       location / {
           proxy_pass http://127.0.0.1:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

   启用站点：
   ```bash
   ln -s /etc/nginx/sites-available/atelier /etc/nginx/sites-enabled/
   nginx -t
   systemctl reload nginx
   ```

---

## Docker部署

### 使用Docker Compose（推荐）

```bash
# 构建并启动
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止
docker-compose down
```

### 使用Docker命令

```bash
# 构建镜像
docker build -t atelier-ai .

# 运行容器
docker run -d \
  --name atelier \
  -p 5000:5000 \
  -v $(pwd)/data:/app/data \
  atelier-ai

# 查看日志
docker logs -f atelier

# 停止容器
docker stop atelier
docker rm atelier
```

---

## 域名配置

### 1. 购买域名

推荐域名注册商：
- **Namecheap** - 价格实惠
- **GoDaddy** - 知名品牌
- **Cloudflare** - 注册+CDN一体
- **阿里云（万网）** - 适合中国用户

### 2. 配置DNS

在域名控制台添加A记录：

| 类型 | 主机记录 | 记录值 | TTL |
|------|---------|--------|-----|
| A | @ | your-server-ip | 600 |
| A | www | your-server-ip | 600 |

### 3. 等待DNS生效

通常需要几分钟到48小时。检查DNS是否生效：

```bash
nslookup your-domain.com
```

---

## SSL证书配置

使用Let's Encrypt免费SSL证书：

### 1. 安装Certbot

```bash
apt install certbot python3-certbot-nginx -y
```

### 2. 获取证书

```bash
certbot --nginx -d your-domain.com -d www.your-domain.com
```

按提示输入邮箱，同意条款。

### 3. 自动续期

Certbot会自动添加续期任务。测试续期：

```bash
certbot renew --dry-run
```

### 4. 更新后的Nginx配置

Certbot会自动修改Nginx配置，添加SSL相关设置：

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## Serverless部署（Vercel）

虽然Vercel主要用于静态网站，但可以使用Serverless函数实现后端功能。

### 1. 安装Vercel CLI

```bash
npm install -g vercel
```

### 2. 创建 `vercel.json`

```json
{
  "version": 2,
  "builds": [
    {
      "src": "app.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "app.py"
    }
  ]
}
```

### 3. 部署

```bash
vercel
```

**注意**：Vercel的免费计划有限制，SQLite可能不适合（因为文件系统是只读的）。建议使用PostgreSQL或其他云数据库。

---

## 环境变量配置

生产环境建议使用环境变量：

创建 `.env` 文件：

```env
FLASK_ENV=production
DATABASE=/var/www/yijianhuanyi/waitlist.db
SECRET_KEY=your-secret-key-here
```

修改 `app.py` 使用环境变量：

```python
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE = os.getenv('DATABASE', 'waitlist.db')
```

安装 `python-dotenv`：

```bash
pip install python-dotenv
```

---

## 性能优化

### 1. 启用Gzip压缩

在Nginx配置中添加：

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
gzip_min_length 1000;
```

### 2. 使用CDN

将静态资源（CSS、JS、图片、视频）托管到CDN：
- **Cloudflare** - 免费CDN
- **阿里云CDN**
- **腾讯云CDN**

### 3. 数据库优化

添加索引：

```sql
CREATE INDEX idx_email ON waitlist(email);
CREATE INDEX idx_created_at ON waitlist(created_at);
```

---

## 监控和维护

### 1. 日志管理

查看应用日志：

```bash
# systemd服务
journalctl -u atelier -f

# Docker
docker logs -f atelier
```

### 2. 数据库备份

创建自动备份脚本 `/var/www/yijianhuanyi/backup.sh`：

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
cp /var/www/yijianhuanyi/waitlist.db /var/www/yijianhuanyi/backups/waitlist_$DATE.db
# 删除7天前的备份
find /var/www/yijianhuanyi/backups -name "waitlist_*.db" -mtime +7 -delete
```

添加到crontab（每天凌晨2点备份）：

```bash
crontab -e
# 添加：
0 2 * * * /var/www/yijianhuanyi/backup.sh
```

---

## 故障排查

### 问题：502 Bad Gateway

检查应用是否运行：

```bash
systemctl status atelier
```

查看错误日志：

```bash
journalctl -u atelier -n 50
```

### 问题：数据库锁定

SQLite在高并发下可能锁定。解决方案：
1. 升级到PostgreSQL或MySQL
2. 增加超时时间
3. 使用连接池

### 问题：静态文件404

确保Flask正确配置静态文件目录，或使用Nginx直接服务静态文件。

---

## 安全建议

1. **防火墙**：只开放必要端口（80, 443, 22）
2. **SSH密钥**：禁用密码登录，使用SSH密钥
3. **定期更新**：保持系统和依赖包更新
4. **限流**：使用Nginx限制请求频率
5. **备份**：定期备份数据库和代码
6. **HTTPS**：强制使用HTTPS
7. **环境变量**：敏感信息不要硬编码

---

## 成本估算

### 阿里云方案（月付）
- ECS轻量应用服务器（1核2GB）：¥24-50/月
- 域名：¥10-100/年
- SSL证书：免费（Let's Encrypt）
- **总计**：约¥30-60/月

### AWS方案（月付）
- EC2 t2.micro（1核1GB）：免费套餐1年
- Route53域名：$12/年
- CloudFront CDN：按使用量计费
- **总计**：$0-20/月（首年）

---

需要帮助？查看 [README.md](README.md) 或提交Issue。

