# Deployment Guide

This guide covers deploying the Pregnancy Health Assistant frontend to various platforms.

## Prerequisites

- Node.js v14+ installed
- npm or yarn package manager
- Git (for version control)
- Project built: `npm run build`

---

## Local Development

### Setup

```bash
git clone <repository-url>
cd pregnacey-frontend
npm install
```

### Configuration

Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` with your backend URL:

```
REACT_APP_API_URL=http://localhost:3001/api
```

### Run

```bash
npm start
```

Visit `http://localhost:3000`

---

## Production Build

### Build

```bash
npm run build
```

This creates a `build/` folder with optimized production files (~3-4MB).

### Test Production Build Locally

```bash
npx serve -s build
```

Visit `http://localhost:3000`

---

## Deployment Platforms

### 1. Vercel (Recommended - Easiest)

**Pros:** Free tier, auto-deploy from GitHub, serverless functions

**Setup:**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import GitHub repository
5. Set environment variables:
   - `REACT_APP_API_URL=https://your-api.com/api`
6. Click "Deploy"

**Configuration (vercel.json):**

```json
{
  "env": {
    "REACT_APP_API_URL": "@api_url"
  },
  "buildCommand": "npm run build",
  "outputDirectory": "build"
}
```

---

### 2. Netlify

**Pros:** Easy setup, git integration, form handling

**Setup:**

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Add environment variables in Netlify UI
7. Deploy

**Netlify.toml:**

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[env]
  REACT_APP_API_URL = "https://your-api.com/api"
```

---

### 3. AWS Amplify

**Pros:** AWS ecosystem integration, CI/CD pipeline

**Setup:**

```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
amplify publish
```

**Or via AWS Console:**

1. Go to AWS Amplify
2. Connect Git repository
3. Configure build settings
4. Deploy

---

### 4. GitHub Pages

**Note:** Only works for static sites at `username.github.io`

**Setup:**

```bash
npm install --save-dev gh-pages
```

Update `package.json`:

```json
{
  "homepage": "https://username.github.io/pregnacey-frontend",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

Deploy:

```bash
npm run deploy
```

---

### 5. Docker & Docker Hub

**Dockerfile:**

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=builder /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

**Build and push:**

```bash
docker build -t username/pregnacey-frontend:1.0 .
docker tag username/pregnacey-frontend:1.0 username/pregnacey-frontend:latest
docker push username/pregnacey-frontend
```

**Run:**

```bash
docker run -p 3000:3000 \
  -e REACT_APP_API_URL=https://your-api.com/api \
  username/pregnacey-frontend:latest
```

---

### 6. Traditional Web Hosting (GoDaddy, Bluehost, etc.)

**Setup:**

1. Build project: `npm run build`
2. Upload `build/` folder contents to public_html via FTP
3. Create .htaccess for routing:

**.htaccess:**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

### 7. Heroku (Now Discontinued)

Alternative: Use Railway, Render, or Fly.io instead.

**Railway.app Setup:**

1. Create `Procfile`:
   ```
   web: npm install -g serve && serve -s build -l $PORT
   ```
2. Create `package.json` with build script
3. Push to GitHub
4. Connect to Railway.app
5. Deploy

---

## Environment Configuration

### Development (.env.development)

```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_DEBUG=true
```

### Staging (.env.staging)

```
REACT_APP_API_URL=https://staging-api.yourdomain.com/api
REACT_APP_DEBUG=true
```

### Production (.env.production)

```
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_DEBUG=false
```

---

## Performance Optimization

### 1. Image Optimization

```bash
npm install image-webpack-loader
```

### 2. Bundle Analysis

```bash
npm install --save-dev source-map-explorer
"analyze": "source-map-explorer 'build/static/js/*.js'"
npm run build
npm run analyze
```

### 3. Lazy Loading Components

```javascript
import { lazy, Suspense } from "react";

const ChatAssistant = lazy(() => import("./components/ChatAssistant"));

<Suspense fallback={<div>Loading...</div>}>
  <ChatAssistant />
</Suspense>;
```

---

## Security Checklist

- [ ] API URL is HTTPS in production
- [ ] Remove sensitive data from code
- [ ] Set security headers via backend:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Content-Security-Policy: default-src 'self'`
- [ ] Configure CORS correctly
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS only
- [ ] Regular dependency updates: `npm audit fix`

---

## Monitoring & Logging

### Error Tracking

**Sentry setup:**

```bash
npm install --save @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://your-sentry-dsn@sentry.io/project-id",
  environment: process.env.NODE_ENV,
});
```

### Analytics

```javascript
// Google Analytics
gtag.config("GA_MEASUREMENT_ID");
```

---

## Scaling Considerations

### CDN Integration

```javascript
// Use CDN for static assets
const CDN_URL = "https://cdn.yourdomain.com";
<img src={`${CDN_URL}/image.png`} />;
```

### Database & Backend

- Ensure backend can handle concurrent requests
- Use load balancer for multiple instances
- Implement caching (Redis)
- Monitor server performance

---

## Troubleshooting Deployment

### Build Fails

```bash
# Clear cache
rm -rf node_modules build
npm install
npm run build
```

### White screen on load

- Check browser console for errors
- Verify API URL in .env
- Check CORS settings on backend
- Verify homepage in package.json

### 404 errors for routes

- Ensure `_redirects` (Netlify) or `.htaccess` is in place
- Configure catch-all routing to `index.html`

### Memory issues during build

```bash
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

---

## Deployment Checklist

Before deploying:

- [ ] Build succeeds: `npm run build`
- [ ] No console errors in dev: `npm start`
- [ ] Environment variables set correctly
- [ ] API endpoints tested
- [ ] Security headers configured
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Backend API is live
- [ ] Error tracking setup
- [ ] Analytics tracking added

---

## Rollback Procedure

### Vercel

- Go to Deployments tab
- Click on previous deployment
- Click "Redeploy"

### Netlify

- Go to Deploys tab
- Click on previous deploy
- Select "Publish deploy"

### Docker

```bash
docker pull username/pregnacey-frontend:previous-tag
docker tag username/pregnacey-frontend:previous-tag username/pregnacey-frontend:latest
docker push username/pregnacey-frontend:latest
```

---

## Support & Resources

- React Deployment: https://create-react-app.dev/deployment/
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- AWS Amplify: https://docs.amplify.aws

---

**Last Updated:** 2024  
**Version:** 1.0.0
