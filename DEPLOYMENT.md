# Deployment Guide for Hostinger VPS

This guide will help you deploy the Genius Apps Solutions website to your Hostinger VPS.

## Prerequisites

- Hostinger VPS with Node.js 18+ installed
- Domain: geniusappssolutions.com
- MongoDB Atlas connection (or local MongoDB)
- PM2 installed globally (for process management)
- Nginx installed (for reverse proxy)

## Step 1: Server Setup

### 1.1 Install Node.js and PM2

```bash
# Install Node.js 18+ (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 globally
sudo npm install -g pm2
```

### 1.2 Install Nginx

```bash
sudo apt update
sudo apt install nginx -y
```

## Step 2: Upload Your Project

### 2.1 Transfer Files to VPS

```bash
# Using SCP (from your local machine)
scp -r . user@your-vps-ip:/var/www/genius-apps-solutions

# Or use SFTP/FTP client
```

### 2.2 SSH into Your VPS

```bash
ssh user@your-vps-ip
cd /var/www/genius-apps-solutions
```

## Step 3: Install Dependencies

```bash
npm install --production
```

## Step 4: Environment Configuration

Create `.env.production` file:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://geniusappsolu:sslj@cluster0.dqkklnk.mongodb.net/gas?retryWrites=true&w=majority&appName=Cluster0

# JWT Secret (CHANGE THIS!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Next.js Configuration
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0

# Domain
NEXT_PUBLIC_SITE_URL=https://geniusappssolutions.com
```

## Step 5: Build the Application

```bash
npm run build
```

## Step 6: Configure PM2

```bash
# Start the application with PM2
pm2 start ecosystem.config.cjs

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

## Step 7: Configure Nginx Reverse Proxy

Create `/etc/nginx/sites-available/geniusappssolutions.com`:

```nginx
server {
    listen 80;
    server_name geniusappssolutions.com www.geniusappssolutions.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name geniusappssolutions.com www.geniusappssolutions.com;

    # SSL Certificate (update paths after SSL setup)
    ssl_certificate /etc/letsencrypt/live/geniusappssolutions.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/geniusappssolutions.com/privkey.pem;
    
    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json application/javascript;

    # Proxy to Next.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 200 60m;
        add_header Cache-Control "public, immutable";
    }

    # Cache images
    location ~* \.(jpg|jpeg|png|gif|ico|svg|webp|avif)$ {
        proxy_pass http://localhost:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/geniusappssolutions.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## Step 8: SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain SSL certificate
sudo certbot --nginx -d geniusappssolutions.com -d www.geniusappssolutions.com

# Auto-renewal is set up automatically
```

## Step 9: Firewall Configuration

```bash
# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Allow SSH (if not already allowed)
sudo ufw allow 22/tcp

# Enable firewall
sudo ufw enable
```

## Step 10: Verify Deployment

1. Visit https://geniusappssolutions.com
2. Check PM2 status: `pm2 status`
3. Check logs: `pm2 logs genius-apps-solutions`
4. Check Nginx: `sudo systemctl status nginx`

## Useful Commands

### PM2 Commands
```bash
pm2 status                    # Check app status
pm2 logs genius-apps-solutions  # View logs
pm2 restart genius-apps-solutions # Restart app
pm2 stop genius-apps-solutions   # Stop app
pm2 monit                    # Monitor resources
```

### Nginx Commands
```bash
sudo nginx -t                # Test configuration
sudo systemctl reload nginx   # Reload Nginx
sudo systemctl restart nginx  # Restart Nginx
sudo systemctl status nginx   # Check status
```

### Update Application
```bash
cd /var/www/genius-apps-solutions
git pull                      # If using git
npm install --production
npm run build
pm2 restart genius-apps-solutions
```

## Troubleshooting

### Port Already in Use
If port 3000 is in use, change it in `.env.production`:
```env
PORT=3001
```

Then update Nginx proxy_pass to match.

### MongoDB Connection Issues
- Verify MongoDB Atlas IP whitelist includes your VPS IP
- Check MONGODB_URI in `.env.production`

### SSL Certificate Issues
- Ensure DNS A record points to your VPS IP
- Wait for DNS propagation (can take up to 48 hours)
- Verify domain ownership

## Security Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Update MongoDB password
- [ ] Configure firewall (UFW)
- [ ] Set up SSL certificate
- [ ] Enable automatic security updates
- [ ] Configure fail2ban (optional)
- [ ] Set up regular backups

## Monitoring

Consider setting up:
- PM2 monitoring dashboard
- Uptime monitoring (UptimeRobot, Pingdom)
- Error tracking (Sentry)
- Analytics (Google Analytics)
