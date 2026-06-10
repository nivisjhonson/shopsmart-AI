# Deployment Guide - ShopSmart AI

This guide provides step-by-step instructions to deploy your ShopSmart AI e-commerce application to production.

## Prerequisites

- Node.js v16+ installed
- npm or yarn package manager
- Git (for version control)
- A server/hosting platform (Heroku, Railway, Render, DigitalOcean, AWS, etc.)
- Google Gemini API Key

## Project Structure

```
Mini E-commerce/
├── backend/          # Express.js server
├── frontend/         # React (Vite) application
└── README.md
```

## Local Development Setup

### 1. Clone/Setup Backend

```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
GEMINI_API_KEY=your_google_gemini_api_key
NODE_ENV=development
```

Test the backend:
```bash
npm run dev
```

The server should be running at `http://localhost:5000`

### 2. Setup Frontend

```bash
cd frontend
npm install
```

Create `.env` file in frontend directory:
```env
VITE_API_URL=http://localhost:5000
```

Test the frontend:
```bash
npm run dev
```

The app should be running at `http://localhost:5173`

## Build for Production

### Backend Build

The backend doesn't require a build step since it uses Node.js directly.

### Frontend Build

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deployment Options

### Option 1: Heroku Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku Apps**
   ```bash
   heroku create shopsmart-backend
   heroku create shopsmart-frontend
   ```

3. **Deploy Backend**
   ```bash
   cd backend
   heroku git:remote -a shopsmart-backend
   git push heroku main
   heroku config:set JWT_SECRET=your_secret GEMINI_API_KEY=your_key NODE_ENV=production
   ```

4. **Deploy Frontend**
   ```bash
   cd frontend
   heroku create shopsmart-frontend
   echo "VITE_API_URL=https://shopsmart-backend.herokuapp.com" > .env.production
   npm run build
   git push heroku main
   ```

### Option 2: Railway.app Deployment

1. **Create Railway Account** - https://railway.app

2. **Link Your Repository**
   - Connect GitHub repository to Railway
   - Set up auto-deploy

3. **Configure Environment Variables**
   - Backend: `JWT_SECRET`, `GEMINI_API_KEY`, `NODE_ENV=production`
   - Frontend: `VITE_API_URL=https://your-backend-url.railway.app`

### Option 3: Render.com Deployment

1. **Backend Service**
   - Create new Web Service
   - Connect GitHub repository
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Add environment variables

2. **Frontend Service**
   - Create new Static Site
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Add environment variables

### Option 4: Docker Deployment (for Any Cloud Platform)

Create `Dockerfile` for backend:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

Create `Dockerfile` for frontend:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
    location /api {
        proxy_pass http://backend-service:5000;
    }
}
```

### Option 5: Manual VPS Deployment (DigitalOcean, AWS EC2, etc.)

1. **SSH into your server**
   ```bash
   ssh root@your_server_ip
   ```

2. **Install Node.js and npm**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   ```

4. **Clone Repository**
   ```bash
   git clone your_repo_url
   cd Mini\ E-commerce
   ```

5. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with production values
   sudo pm2 start server.js --name "shopsmart-backend"
   sudo pm2 startup
   sudo pm2 save
   ```

6. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   echo "VITE_API_URL=https://your-backend-url.com" > .env.production
   npm run build
   sudo apt-get install nginx
   sudo cp -r dist/* /var/www/html/
   ```

7. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/default
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your_domain.com;
       root /var/www/html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

8. **Enable HTTPS (SSL)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your_domain.com
   ```

## Environment Variables Checklist

### Backend (.env)
- [ ] `PORT` - Port number (default: 5000)
- [ ] `JWT_SECRET` - Strong random string (change from default!)
- [ ] `GEMINI_API_KEY` - Your Google Gemini API key
- [ ] `NODE_ENV` - Set to `production`

### Frontend (.env.production)
- [ ] `VITE_API_URL` - Backend URL (e.g., https://api.yourdomain.com)

## Post-Deployment Checklist

- [ ] Backend API is accessible and responding
- [ ] Frontend loads successfully
- [ ] Login/Registration works
- [ ] Products load from backend
- [ ] Shopping cart functionality works
- [ ] Checkout process completes
- [ ] AI Chatbot responds (with valid Gemini API key)
- [ ] Dark/Light theme toggle works
- [ ] Responsive design works on mobile
- [ ] HTTPS is enabled
- [ ] SSL certificate is valid

## Monitoring & Maintenance

### Check Backend Health
```bash
curl https://your-backend-url.com
# Should return: "API is running..."
```

### Check Frontend Health
```bash
curl https://your-frontend-url.com
# Should return the HTML page
```

### View Backend Logs (PM2)
```bash
pm2 logs shopsmart-backend
```

### Monitor Performance
- Monitor server CPU, memory, and disk usage
- Set up uptime monitoring (UptimeRobot, etc.)
- Enable error tracking (Sentry, etc.)

## Troubleshooting

### Frontend not connecting to Backend
- Verify `VITE_API_URL` is correct
- Check CORS settings on backend
- Ensure backend is running and accessible

### Build failures
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node -v` (should be v16+)
- Check build logs for specific errors

### Database issues (SQLite)
- The app uses SQLite for data storage
- Database file: `backend/database.sqlite`
- Data resets on server restart (by design with `force: true`)
- For persistent data, modify `server.js` to use `force: false`

### Gemini API errors
- Verify API key is correct
- Check rate limits on your API key
- Ensure API key has Generative AI enabled

## Performance Optimization

1. **Enable compression** in Nginx/Express
2. **Use CDN** for static assets
3. **Enable caching headers**
4. **Optimize images** in product data
5. **Monitor bundle size**: `npm run build -- --report`

## Security Considerations

1. **Change JWT_SECRET** to a strong random string
2. **Use HTTPS/SSL** in production
3. **Keep dependencies updated**: `npm audit`
4. **Implement rate limiting** on API endpoints
5. **Sanitize user inputs**
6. **Use strong passwords** for admin accounts
7. **Monitor for CVEs**: `npm audit`

## Support & Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev)

## License

ISC
