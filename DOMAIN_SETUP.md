# 🌐 域名配置完全指南

这份指南将帮助你从零开始配置域名，让你的网站上线。

---

## 📝 准备工作

你需要：
1. 一个域名（例如：atelier-ai.com）
2. 一台服务器（云服务器或VPS）
3. 服务器的公网IP地址

---

## 1️⃣ 购买域名

### 推荐域名注册商

#### 国际域名注册商

| 注册商 | 优点 | 价格 | 链接 |
|--------|------|------|------|
| **Namecheap** | 价格便宜，管理界面简洁 | $8-15/年 | namecheap.com |
| **GoDaddy** | 知名品牌，支持多语言 | $12-20/年 | godaddy.com |
| **Cloudflare** | 注册+CDN一体，无额外费用 | 成本价 | cloudflare.com |
| **Google Domains** | Google产品，稳定可靠 | $12/年 | domains.google |

#### 中国域名注册商

| 注册商 | 优点 | 价格 | 链接 |
|--------|------|------|------|
| **阿里云（万网）** | 国内最大，备案方便 | ¥29-99/年 | aliyun.com |
| **腾讯云** | 价格实惠，新用户优惠 | ¥23-88/年 | dnspod.cn |
| **西部数码** | 老牌域名商 | ¥25-70/年 | west.cn |

### 域名选择建议

✅ **好的域名特征**：
- 简短易记（10个字符以内）
- 容易拼写
- 使用 `.com` 后缀（最常见）
- 避免数字和连字符
- 与品牌相关

❌ **避免**：
- 太长的域名
- 混淆的拼写
- 侵犯商标

### 示例域名

```
atelier-ai.com          ✅ 简洁专业
atelierai.co            ✅ 简短现代
atelier.ai              ✅ 完美（如果可用）
atelier-ai-fashion.com  ❌ 太长
atelier123.com          ❌ 包含数字
a-t-e-l-i-e-r.com       ❌ 太多连字符
```

---

## 2️⃣ 配置DNS

### 方法一：使用域名注册商的DNS

大多数域名注册商提供免费DNS服务。

#### 在Namecheap配置DNS

1. 登录Namecheap账户
2. 点击域名旁的 "Manage"
3. 找到 "Advanced DNS" 标签
4. 添加记录：

| Type | Host | Value | TTL |
|------|------|-------|-----|
| A Record | @ | 你的服务器IP | 自动 |
| A Record | www | 你的服务器IP | 自动 |

5. 保存更改

#### 在阿里云配置DNS

1. 登录阿里云控制台
2. 进入"域名" → "域名列表"
3. 点击域名后的"解析"
4. 添加解析记录：

| 记录类型 | 主机记录 | 解析线路 | 记录值 | TTL |
|---------|---------|---------|--------|-----|
| A | @ | 默认 | 你的服务器IP | 10分钟 |
| A | www | 默认 | 你的服务器IP | 10分钟 |

### 方法二：使用Cloudflare DNS（推荐）

Cloudflare提供免费的CDN和DDoS防护。

1. **注册Cloudflare账户**
   - 访问 cloudflare.com
   - 创建免费账户

2. **添加网站**
   - 点击 "Add a Site"
   - 输入你的域名
   - 选择 "Free" 计划

3. **配置DNS记录**
   
   | Type | Name | Content | Proxy Status | TTL |
   |------|------|---------|--------------|-----|
   | A | @ | 你的服务器IP | ✅ Proxied | Auto |
   | A | www | 你的服务器IP | ✅ Proxied | Auto |

4. **更新域名服务器**
   - Cloudflare会给你两个名称服务器（如：`ns1.cloudflare.com`）
   - 回到你的域名注册商
   - 将默认的名称服务器替换为Cloudflare的
   - 保存更改

5. **等待生效**
   - 通常需要几分钟到48小时
   - Cloudflare会发邮件通知你

---

## 3️⃣ 验证DNS配置

### 使用命令行验证

```bash
# 查询A记录
nslookup your-domain.com

# 或使用dig
dig your-domain.com

# 查询www子域名
nslookup www.your-domain.com
```

### 使用在线工具

- **DNSChecker**: https://dnschecker.org
- **WhatsMyDNS**: https://whatsmydns.net
- **DNS Propagation**: https://dnspropagation.net

**示例输出**（正确配置）：

```
Server:  8.8.8.8
Address: 8.8.8.8#53

Non-authoritative answer:
Name:    your-domain.com
Address: 123.45.67.89  ← 这应该是你的服务器IP
```

---

## 4️⃣ 配置Web服务器

### 使用Nginx（推荐）

#### 安装Nginx

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx -y

# CentOS
sudo yum install nginx -y
```

#### 创建配置文件

创建 `/etc/nginx/sites-available/atelier`：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # 重定向到HTTPS（稍后配置SSL后启用）
    # return 301 https://$server_name$request_uri;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 错误页面
    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
```

#### 启用站点

```bash
# 创建符号链接
sudo ln -s /etc/nginx/sites-available/atelier /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重新加载Nginx
sudo systemctl reload nginx
```

---

## 5️⃣ 配置SSL证书（HTTPS）

### 使用Let's Encrypt（免费）

#### 安装Certbot

```bash
# Ubuntu/Debian
sudo apt install certbot python3-certbot-nginx -y

# CentOS
sudo yum install certbot python3-certbot-nginx -y
```

#### 获取证书

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

按提示操作：
1. 输入邮箱地址
2. 同意服务条款（输入 Y）
3. 选择是否重定向HTTP到HTTPS（选择 2 - 重定向）

#### 验证SSL

访问：`https://your-domain.com`

你应该看到浏览器地址栏的锁图标 🔒

#### 自动续期

Let's Encrypt证书有效期90天，需要定期续期。

Certbot会自动配置续期，测试一下：

```bash
sudo certbot renew --dry-run
```

查看续期任务：

```bash
sudo systemctl list-timers | grep certbot
```

---

## 6️⃣ 完整配置示例

### Nginx配置（SSL已启用）

```nginx
# HTTP - 重定向到HTTPS
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    return 301 https://$server_name$request_uri;
}

# HTTPS
server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

    # SSL证书
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # SSL优化
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # 安全头
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    gzip_min_length 1000;

    # 代理到Flask应用
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # 日志
    access_log /var/log/nginx/atelier_access.log;
    error_log /var/log/nginx/atelier_error.log;
}
```

---

## 7️⃣ 测试完整流程

### 1. 检查应用运行

```bash
curl http://localhost:5000/api/waitlist
```

应该返回：

```json
{
  "last_signup": null,
  "total": 0
}
```

### 2. 检查Nginx代理

```bash
curl http://your-domain.com/api/waitlist
```

### 3. 检查HTTPS

```bash
curl https://your-domain.com/api/waitlist
```

### 4. 浏览器测试

打开浏览器访问：
- `https://your-domain.com`
- `https://www.your-domain.com`

测试功能：
- ✅ 页面正常显示
- ✅ 视频正常播放
- ✅ 邮箱表单可以提交
- ✅ 地址栏显示锁图标

---

## 8️⃣ 常见问题

### DNS未生效

**症状**：访问域名显示无法连接

**解决**：
1. 等待DNS传播（最多48小时，通常几分钟）
2. 清除本地DNS缓存：
   ```bash
   # macOS
   sudo dscacheutil -flushcache
   
   # Windows
   ipconfig /flushdns
   
   # Linux
   sudo systemd-resolve --flush-caches
   ```
3. 使用 `nslookup` 验证DNS

### 502 Bad Gateway

**症状**：Nginx返回502错误

**原因**：Flask应用未运行

**解决**：
```bash
# 检查Flask应用
ps aux | grep python

# 如果未运行，启动它
cd /var/www/yijianhuanyi
source venv/bin/activate
python app.py
```

### SSL证书获取失败

**症状**：Certbot报错

**可能原因**：
1. DNS未生效
2. 防火墙阻止80端口
3. Nginx配置错误

**解决**：
```bash
# 检查80端口
sudo netstat -tlnp | grep :80

# 检查防火墙
sudo ufw status

# 开放80和443端口
sudo ufw allow 80
sudo ufw allow 443
```

### 网站慢

**优化建议**：
1. 使用Cloudflare CDN
2. 压缩视频文件
3. 启用Gzip
4. 使用缓存

---

## 9️⃣ 域名邮箱配置（可选）

如果你想使用 `contact@your-domain.com` 这样的专业邮箱：

### 使用Cloudflare Email Routing（免费）

1. 登录Cloudflare
2. 选择你的域名
3. 进入 "Email" → "Email Routing"
4. 添加目标邮箱（你的个人邮箱）
5. 创建转发规则：
   - `contact@your-domain.com` → `your-email@gmail.com`
   - `hello@your-domain.com` → `your-email@gmail.com`

### 使用Google Workspace（付费）

- 价格：$6/用户/月
- 包含Gmail、Drive、Calendar等
- 专业可靠

---

## 🎉 完成清单

配置完成后，你应该有：

- [x] 购买了域名
- [x] 配置了DNS记录
- [x] 设置了Nginx反向代理
- [x] 配置了SSL证书（HTTPS）
- [x] 网站可以通过 `https://your-domain.com` 访问
- [x] 邮箱收集功能正常工作
- [x] 视频正常播放

---

## 📚 相关文档

- [README.md](README.md) - 项目概览
- [DEPLOY.md](DEPLOY.md) - 详细部署指南
- [QUICKSTART.md](QUICKSTART.md) - 快速开始

---

**祝你配置成功！🚀**

如有问题，可以参考官方文档：
- Nginx: https://nginx.org/en/docs/
- Let's Encrypt: https://letsencrypt.org/docs/
- Cloudflare: https://developers.cloudflare.com/

