# ShopSmart AI - Setup & Deployment Checklist

## ✅ Pre-Deployment Verification

Before deploying to production, ensure all items are checked:

### Code Quality
- [ ] No console.error() messages in the app
- [ ] No broken imports or undefined variables
- [ ] All pages render without errors
- [ ] All API endpoints respond correctly
- [ ] No hardcoded API URLs (use environment variables)

### Environment Configuration
- [ ] `.env` file created in backend (not committed to git)
- [ ] `.env` file created in frontend (not committed to git)
- [ ] `JWT_SECRET` is set to a strong random value
- [ ] `GEMINI_API_KEY` is valid and has API quota
- [ ] `NODE_ENV` is set to `production` in backend
- [ ] Database is seeded with sample data

### Backend Testing
- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts server successfully
- [ ] GET `/api/products` returns product list
- [ ] POST `/api/users` (register) works
- [ ] POST `/api/users/login` works
- [ ] Protected routes require valid JWT token
- [ ] Error handling works correctly

### Frontend Testing
- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts dev server successfully
- [ ] All pages load without errors
- [ ] Navigation between pages works smoothly
- [ ] API calls connect to backend correctly
- [ ] Dark/Light mode toggle works
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] LocalStorage persists cart and user info
- [ ] Search and filter functionality works

### Features Verification
- [ ] User Registration works
- [ ] User Login works
- [ ] Add to Cart works
- [ ] Cart persistence works (localStorage)
- [ ] Remove from Cart works
- [ ] Product filtering by category works
- [ ] Product search works
- [ ] Checkout flow completes
- [ ] AI Chatbot responds with Gemini API
- [ ] Theme toggle saves preference
- [ ] All images load correctly

### Security Checklist
- [ ] No sensitive data in source code
- [ ] `.env` file is in `.gitignore`
- [ ] `node_modules/` is in `.gitignore`
- [ ] `.env.example` file provides template
- [ ] Passwords are hashed with bcrypt
- [ ] JWT tokens have expiration
- [ ] CORS is configured for production domain
- [ ] No SQL injection vulnerabilities
- [ ] Input validation on all endpoints

## 🚀 Quick Local Setup

### First Time Setup (5 minutes)

```bash
# Clone/Extract the project
cd Mini\ E-commerce

# Backend Setup
cd backend
npm install
cp .env.example .env
# Edit .env with your keys
npm run dev

# In new terminal - Frontend Setup
cd frontend
npm install
cp .env.example .env.production
# Edit .env.production with backend URL
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🐳 Docker Deployment (Optional)

### Build Docker Images

```bash
# Backend
cd backend
docker build -t shopsmart-backend:latest .
docker run -p 5000:5000 --env-file .env shopsmart-backend:latest

# Frontend
cd frontend
docker build -t shopsmart-frontend:latest .
docker run -p 3000:80 shopsmart-frontend:latest
```

### Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - PORT=5000
      - JWT_SECRET=${JWT_SECRET}
      - GEMINI_API_KEY=${GEMINI_API_KEY}
      - NODE_ENV=production
    volumes:
      - ./backend/database.sqlite:/app/database.sqlite

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://backend:5000
    depends_on:
      - backend
```

## 📋 Deployment Steps

### Step 1: Prepare for Deployment

```bash
# Verify environment files
ls -la backend/.env
ls -la frontend/.env.production

# Build frontend for production
cd frontend
npm run build

# Verify build output
ls -la dist/
```

### Step 2: Choose Hosting Platform

Recommended options:
1. **Heroku** (Easiest, good for beginners)
2. **Railway.app** (Simple, good free tier)
3. **Render.com** (Similar to Heroku)
4. **DigitalOcean App Platform** (More control)
5. **AWS/Azure** (Most scalable)

### Step 3: Configure Environment Variables

For your chosen platform, set these environment variables:

**Backend:**
- `PORT=5000`
- `JWT_SECRET=<generate-strong-random-string>`
- `GEMINI_API_KEY=<your-api-key>`
- `NODE_ENV=production`

**Frontend:**
- `VITE_API_URL=<your-backend-url>`

### Step 4: Deploy

Follow the platform-specific instructions in [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

### Step 5: Post-Deployment Testing

```bash
# Test Backend Health
curl https://your-backend-url.com
# Should see: "API is running..."

# Test Frontend Load
curl https://your-frontend-url.com
# Should see HTML content

# Test API Endpoints
curl https://your-backend-url.com/api/products
# Should return JSON array of products
```

## 🔧 Troubleshooting

### Issue: "Cannot find module 'dotenv'"
```bash
cd backend
npm install dotenv
```

### Issue: "Port 5000 already in use"
```bash
# Change PORT in .env or use different port
lsof -i :5000  # Find process
kill -9 <PID>  # Kill process
```

### Issue: "Frontend can't connect to Backend"
1. Verify backend is running
2. Check VITE_API_URL in frontend .env
3. Check CORS headers in backend
4. Look at browser console for errors

### Issue: "Gemini API errors"
1. Verify API key is correct
2. Check API key is enabled in Google Cloud Console
3. Ensure quota isn't exceeded
4. Check request format

### Issue: "Database errors"
1. Ensure write permissions in backend directory
2. Check for database file: `backend/database.sqlite`
3. Delete database and restart to reseed

## 📊 Performance Optimization Tips

1. **Enable Gzip Compression**
   ```bash
   npm install compression
   ```

2. **Set Cache Headers**
   ```javascript
   app.use(express.static('dist', {
     maxAge: '1d',
     etag: false
   }));
   ```

3. **Use CDN for Static Assets**
   - Upload frontend dist to CDN
   - Update frontend URLs

4. **Monitor Performance**
   - Add error tracking (Sentry)
   - Monitor uptime (UptimeRobot)
   - Track API response times

5. **Database Optimization**
   - Add indexes if using real database
   - Archive old data periodically
   - Monitor query performance

## 🔐 Production Security Checklist

- [ ] HTTPS/SSL enabled
- [ ] Strong JWT secret (min 32 characters)
- [ ] API rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] CORS restricted to your domain
- [ ] Sensitive data not logged
- [ ] Regular dependency updates
- [ ] Security headers configured
- [ ] Backup strategy in place
- [ ] Monitoring and alerting setup

## 📱 Mobile Optimization

The app is fully responsive and mobile-optimized:

- Touch-friendly buttons and inputs
- Optimized images for mobile
- Mobile-first CSS
- Fast page transitions
- Smooth animations on mobile

Test on actual devices before deployment!

## ✨ Future Enhancements

Potential features for future versions:

- [ ] Payment gateway integration (Stripe)
- [ ] Order history and tracking
- [ ] Wishlist feature
- [ ] Product reviews and ratings
- [ ] Real-time inventory management
- [ ] Email notifications
- [ ] Push notifications
- [ ] Admin dashboard
- [ ] Advanced analytics
- [ ] Recommendation engine

## 📞 Support Resources

- [Node.js Docs](https://nodejs.org/docs/)
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com/)
- [Vite Docs](https://vitejs.dev)
- [Sequelize Docs](https://sequelize.org/)
- [Google Gemini Docs](https://ai.google.dev/)

## ✅ Final Sign-Off

Before deploying to production, ensure:

- [ ] All items in "Code Quality" section are checked
- [ ] All items in "Features Verification" section are checked
- [ ] All items in "Security Checklist" section are checked
- [ ] Environment variables are securely stored
- [ ] Database is properly seeded
- [ ] API endpoints respond correctly
- [ ] Frontend builds successfully
- [ ] No console errors or warnings
- [ ] Team has reviewed the code
- [ ] Rollback plan is in place

**Status: ✅ Ready for Production Deployment**

---

Congratulations! Your ShopSmart AI application is ready for production! 🎉
