# BloodConnect Olongapo - Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

1. **Push to GitHub** (follow GITHUB_SETUP.md instructions first)

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your `bloodconnect-olongapo` repository
   - Configure project:
     - Framework Preset: Next.js
     - Root Directory: `./`
     - Build Command: `npm run build`
     - Install Command: `npm install`

3. **Set Environment Variables** in Vercel:
   ```
   DATABASE_URL=your-postgresql-url-here
   NEXTAUTH_SECRET=your-secure-secret-here
   EMAIL_SERVER_HOST=smtp.gmail.com
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER=your-email@gmail.com
   EMAIL_SERVER_PASSWORD=your-gmail-app-password
   EMAIL_FROM=BloodConnect Olongapo <your-email@gmail.com>
   ```

4. **Deploy**: Click "Deploy" and wait for build to complete

### Option 2: Netlify

1. **Connect GitHub repo** to Netlify
2. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. **Set environment variables** (same as above)

### Option 3: Railway

1. **Connect GitHub repo** to Railway
2. **Add PostgreSQL database** service
3. **Set environment variables**
4. **Deploy automatically** on push

## 🗄️ Database Setup for Production

### PostgreSQL Setup

1. **Update `prisma/schema.prisma`**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. **Get PostgreSQL URL** from your hosting provider:
   - Vercel: Vercel Postgres
   - Railway: Railway PostgreSQL
   - Supabase: Supabase Database
   - PlanetScale: PlanetScale Database

3. **Run database migrations**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

## 📧 Gmail SMTP Setup

### Enable Gmail App Passwords

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_SERVER_PASSWORD`

### Environment Variables for Email
```env
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=bloodconnect@yourdomain.com
EMAIL_SERVER_PASSWORD=your-16-character-app-password
EMAIL_FROM=BloodConnect Olongapo <bloodconnect@yourdomain.com>
```

## 🔒 Security Checklist

- [ ] Set secure `NEXTAUTH_SECRET` (use: `openssl rand -base64 32`)
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS (automatic on Vercel/Netlify)
- [ ] Set up proper CORS if needed
- [ ] Configure rate limiting for APIs
- [ ] Set up database connection pooling

## 🌍 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `bloodconnect.olongapo.gov.ph`)
3. Configure DNS records as instructed

### DNS Configuration
```
Type: CNAME
Name: bloodconnect (or @)
Value: your-vercel-app-name.vercel.app
```

## 📊 Monitoring & Analytics

### Vercel Analytics
- Enable in Project Settings → Analytics
- Monitor performance and usage

### Error Monitoring
- Set up Sentry for error tracking
- Monitor API response times
- Set up health check endpoints

## 🔧 Performance Optimization

1. **Enable caching**:
   ```typescript
   // In API routes
   export const revalidate = 60; // Cache for 60 seconds
   ```

2. **Optimize images**:
   - Use Next.js Image component
   - Set up proper image optimization

3. **Database optimization**:
   - Add proper indexes
   - Use connection pooling
   - Implement query optimization

## 🚨 Emergency Procedures

### Database Backup
```bash
# PostgreSQL backup
pg_dump $DATABASE_URL > backup.sql

# Restore
psql $DATABASE_URL < backup.sql
```

### Scaling Considerations
- Monitor concurrent users
- Set up database read replicas if needed
- Consider CDN for static assets
- Implement Redis for session storage

## 📞 Support Contacts

- **Technical Support**: developer@yourcompany.com
- **City Health Office**: bloodconnect@olongapo.gov.ph
- **Emergency**: +63 (047) 222-2324

## 🔄 CI/CD Pipeline (Optional)

### GitHub Actions Workflow
```yaml
name: Deploy to Production
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - run: npm ci
    - run: npm run build
    - run: npm run test
    # Deploy steps here
```

## 🏥 Go-Live Checklist

- [ ] All environment variables configured
- [ ] Database schema deployed
- [ ] Email system tested
- [ ] Admin accounts created
- [ ] Sample data added
- [ ] Performance tested
- [ ] Security audit completed
- [ ] Backup procedures in place
- [ ] Monitoring set up
- [ ] Documentation updated
- [ ] Staff training completed

---

**Ready to save lives with BloodConnect Olongapo!** 🩸❤️