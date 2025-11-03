# Deployment Guide - Support Portal

This guide covers deploying the Support Portal to production environments.

## Pre-Deployment Checklist

- [ ] All environment variables configured securely
- [ ] Database backups created
- [ ] Tests passing (if applicable)
- [ ] Git repository clean with all changes committed
- [ ] SSL/HTTPS certificates obtained
- [ ] Domain configured
- [ ] Monitoring and logging set up
- [ ] Performance optimized (images, assets)

## Deployment Options

### Option 1: Heroku Deployment

#### Prerequisites
- Heroku account
- Heroku CLI installed
- MongoDB Atlas account (or Heroku add-on)

#### Steps

1. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your-mongodb-atlas-uri
   heroku config:set JWT_SECRET=your-production-secret
   heroku config:set GOOGLE_CLIENT_ID=your-google-client-id
   heroku config:set NODE_ENV=production
   ```

3. **Add Build Script** (package.json)
   ```json
   {
     "scripts": {
       "build": "cd client && npm run build && cd ..",
       "start": "node server/index.js",
       "postbuild": "npm run build"
     }
   }
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Update Google OAuth**
   - Add `https://your-app-name.herokuapp.com` to authorized redirect URIs

### Option 2: AWS EC2 Deployment

#### Prerequisites
- AWS account
- EC2 instance (Ubuntu 20.04)
- Elastic IP for static IP
- Security groups configured

#### Steps

1. **SSH into Instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-public-ip
   ```

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm
   curl https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
   sudo apt install -y mongodb-org
   ```

3. **Clone Repository**
   ```bash
   cd /home/ubuntu
   git clone your-repo-url support-portal
   cd support-portal
   npm install
   cd client
   npm install
   cd ..
   ```

4. **Create Environment File**
   ```bash
   nano .env
   # Add environment variables
   ```

5. **Build Frontend**
   ```bash
   npm run build
   ```

6. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   pm2 start server/index.js --name "support-portal"
   pm2 startup
   pm2 save
   ```

7. **Configure Nginx**
   ```bash
   sudo apt install -y nginx
   sudo nano /etc/nginx/sites-available/default
   ```

   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
       }
   }
   ```

8. **Start Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

9. **Set Up SSL (Let's Encrypt)**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Option 3: DigitalOcean App Platform

#### Steps

1. **Connect Repository**
   - Go to DigitalOcean App Platform
   - Create new app
   - Connect your GitHub repository

2. **Configure Service**
   - Set build command: `npm install && cd client && npm install && cd .. && npm run build`
   - Set run command: `npm start`

3. **Add Environment Variables**
   - Add all .env variables in App Platform dashboard

4. **Configure Static Site**
   - Add web service for client/build folder

5. **Deploy**
   - Click deploy button

### Option 4: Docker & Docker Compose

#### Dockerfile
Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy root package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy server files
COPY server ./server

# Copy client files
COPY client ./client

# Install client dependencies and build
WORKDIR /app/client
RUN npm install
RUN npm run build

# Return to root
WORKDIR /app

# Expose ports
EXPOSE 5000

# Start server
CMD ["npm", "run", "server"]
```

#### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/support-portal
      - JWT_SECRET=${JWT_SECRET}
      - GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID}
    depends_on:
      - mongo

  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

#### Deploy
```bash
docker-compose up -d
```

## Post-Deployment Configuration

### 1. Update Google OAuth URIs

In Google Cloud Console:
- Add your production domain to authorized redirect URIs
- Example: `https://your-domain.com`

### 2. Database Backups

```bash
# MongoDB Atlas: Automated backups (free tier: daily)
# Self-hosted MongoDB:
mongodump --uri="mongodb://localhost:27017/support-portal" --out=/backups/

# Restore from backup
mongorestore --uri="mongodb://localhost:27017/support-portal" /backups/support-portal/
```

### 3. Monitoring & Logging

**Application Monitoring:**
- Set up error tracking (Sentry, LogRocket)
- Monitor performance (New Relic, DataDog)
- Alert on errors and slowdowns

**Log Aggregation:**
- Collect logs centrally (ELK Stack, Splunk)
- Monitor authentication failures
- Track API usage

### 4. Performance Optimization

**Frontend:**
- Enable gzip compression
- Minify CSS and JavaScript
- Optimize images
- Use CDN for static assets

**Backend:**
- Enable caching headers
- Implement database indexing
- Use Redis for session caching
- Monitor query performance

### 5. Security Hardening

```bash
# Update packages regularly
npm audit fix

# Use HTTPS everywhere
# Set security headers in Nginx/Apache
# Implement rate limiting
# Enable CORS for specific domains only
# Use environment variables for secrets
```

## Scaling Considerations

### Horizontal Scaling
- Load balancer (AWS ELB, Nginx)
- Multiple app instances
- Session storage (Redis)
- Database replication

### Vertical Scaling
- Increase server resources
- Upgrade database tier
- Increase cache size

### Database Optimization
- Create indexes on frequently queried fields
- Archive old data
- Implement pagination
- Use connection pooling

## Troubleshooting Deployment

### Issue: App crashes on startup
```bash
# Check logs
heroku logs --tail  # Heroku
pm2 logs           # PM2
journalctl -u app  # Systemd
```

### Issue: Database connection timeout
- Check database security groups
- Verify connection string
- Increase timeout settings
- Check network connectivity

### Issue: CORS errors in production
- Update CORS configuration with production domain
- Verify API endpoint is correct
- Check browser console for specific errors

### Issue: Static files not loading
- Verify build process completed
- Check file permissions
- Verify correct serving directory
- Check web server configuration

## Monitoring Checklist

- [ ] Application uptime (99.9%+ target)
- [ ] API response times (< 500ms)
- [ ] Error rate (< 0.1%)
- [ ] Database query performance
- [ ] Server resource usage (CPU, Memory, Disk)
- [ ] User activity logs
- [ ] Failed authentication attempts
- [ ] API rate limiting effectiveness

## Rollback Procedure

```bash
# Git rollback
git revert <commit-hash>
git push

# Database backup restore
mongorestore --drop --uri="mongodb://..." /backup-path/

# Docker rollback
docker-compose down
docker-compose up -d  # With previous image
```

## Cost Estimation

**Monthly costs (approximate):**
- Hosting: $5-50 (depending on provider)
- Database: $0-50 (MongoDB Atlas free to $57+)
- CDN (optional): $20+
- Domain: $10-15
- SSL: Free (Let's Encrypt) or $10/year

## Production Best Practices

1. **Security**
   - Keep dependencies updated
   - Use environment variables for secrets
   - Enable HTTPS/SSL
   - Implement rate limiting
   - Regular security audits

2. **Reliability**
   - Set up automated backups
   - Monitor uptime
   - Implement logging
   - Create disaster recovery plan
   - Test failover scenarios

3. **Performance**
   - Optimize database queries
   - Use caching
   - Compress assets
   - Monitor response times
   - Scale horizontally as needed

4. **Maintenance**
   - Schedule maintenance windows
   - Document procedures
   - Keep dependencies updated
   - Monitor error rates
   - Review logs regularly

## Support

For deployment-specific questions:
- Check hosting provider documentation
- Review application logs
- Contact provider support
- Post on Stack Overflow with specific error messages

Good luck with your deployment! 🚀
