# Quick Start Guide

## ⚡ 5-Minute Setup (Windows)

### Step 1: Double-click the setup script
```
setup.bat
```
This will:
- Install all dependencies
- Create `.env` files
- Show you next steps

### Step 2: Configure your API keys
Edit `backend/.env`:
```env
JWT_SECRET=your-super-secret-key-here (any random string)
GEMINI_API_KEY=your-google-api-key (get free at makersuite.google.com)
```

### Step 3: Start backend (Command Prompt 1)
```
cd backend
npm run dev
```
✓ Should see: "Server running on port 5000"

### Step 4: Start frontend (Command Prompt 2)
```
cd frontend
npm run dev
```
✓ Should see: "VITE v8.0.16 ready in xxx ms"

### Step 5: Open in browser
```
http://localhost:5173
```

---

## 🧪 Test the App

1. **Register**: Click "Sign up now" → Create account
2. **Login**: Use test account:
   - Email: `admin@example.com`
   - Password: `password123`
3. **Browse**: Click products to view details
4. **Shop**: Add items to cart → Go to checkout
5. **Chat**: Click the chat icon → Ask about products

---

## 📦 Build for Production

```bash
cd frontend
npm run build
```

Creates optimized build in `frontend/dist/`

---

## 🚀 Deploy to Production

Choose one:

### Railway.app (Easiest)
1. Push to GitHub
2. Connect GitHub to Railway
3. Deploy!

### Heroku
```bash
heroku create shopsmart-backend
heroku create shopsmart-frontend
# Follow DEPLOYMENT_GUIDE.md for full steps
```

### Any Cloud Platform
- Use Docker (see DEPLOYMENT_GUIDE.md)
- Or manual VPS setup (see DEPLOYMENT_GUIDE.md)

---

## 🆘 Troubleshooting

### Backend won't start
```bash
cd backend
npm install
npm run dev
```

### Frontend shows errors
```bash
cd frontend
npm install
npm start
```

### Can't connect to backend
- Verify backend is running on port 5000
- Check VITE_API_URL in frontend/.env

### Chatbot not working
- Verify GEMINI_API_KEY is correct in backend/.env
- Check API quota at console.cloud.google.com

---

## 📚 More Information

- **Full Setup**: See `SETUP_GUIDE.md`
- **Deployment**: See `DEPLOYMENT_GUIDE.md`
- **What Was Fixed**: See `FIXES_SUMMARY.md`
- **Overview**: See `README.md`

---

## ✅ You're Ready!

Your app is production-ready. Start with Step 1 above! 🎉
