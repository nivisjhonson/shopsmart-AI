# ShopSmart AI

ShopSmart AI is a complete full-stack responsive AI-powered mini e-commerce platform with modern UI, dark/light mode, AI chatbot support, and full authentication.

## ✨ Features

- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion for a premium, glassmorphic look
- **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop
- **Dark/Light Mode**: User preference saved locally
- **AI Chatbot**: Floating chatbot widget powered by Google Gemini API for shopping advice
- **Product Management**: Full backend with SQLite, Express, and Node.js
- **Shopping Cart**: Client-side state managed with Context API and LocalStorage
- **Authentication**: JWT-based secure auth using bcrypt
- **User Roles**: Admin dashboard routes reserved for users with Admin flag
- **Smooth Animations**: Powered by Framer Motion for beautiful page transitions
- **Product Search**: Search and filter products by category
- **Order Management**: Complete checkout experience with shipping and payment details

## 🛠️ Technology Stack

### Frontend
- React 19 (with Vite)
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Axios (HTTP client)
- React Router v7 (routing)
- React Hot Toast (notifications)

### Backend
- Node.js + Express.js
- SQLite (Sequelize ORM)
- JWT (authentication)
- bcryptjs (password hashing)
- Google Generative AI (Gemini)
- CORS (cross-origin requests)
- Express Validator

## 📋 Prerequisites

- Node.js v16+ ([Download](https://nodejs.org/))
- npm or yarn
- Google Gemini API Key ([Get free key](https://makersuite.google.com/app/apikey))
- Git

## 🚀 Quick Start

### 1. Clone or Extract Project

```bash
cd Mini\ E-commerce
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
JWT_SECRET=your_super_secret_key_change_in_production
GEMINI_API_KEY=your_google_gemini_api_key
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

In a new terminal, navigate to frontend:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📖 Project Structure

```
Mini E-commerce/
├── backend/
│   ├── config/
│   │   └── db.js                 # SQLite configuration
│   ├── controllers/
│   │   ├── userController.js     # Auth & user endpoints
│   │   ├── productController.js  # Product endpoints
│   │   └── chatController.js     # AI chat endpoint
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication
│   ├── models/
│   │   ├── User.js               # User model
│   │   └── Product.js            # Product model
│   ├── routes/
│   │   ├── userRoutes.js         # User endpoints
│   │   ├── productRoutes.js      # Product endpoints
│   │   └── chatRoutes.js         # Chat endpoint
│   ├── data/
│   │   ├── users.js              # Sample user data
│   │   └── products.js           # Sample product data
│   ├── .env                      # Environment variables (create this)
│   ├── .env.example              # Environment template
│   ├── server.js                 # Express app entry
│   ├── seeder.js                 # Database seeder
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx        # Navigation header
│   │   │   ├── Chatbot.jsx       # AI chatbot widget
│   │   │   ├── ProductCard.jsx   # Product card component
│   │   │   ├── HeroCarousel.jsx  # Hero section
│   │   │   └── ThemeToggle.jsx   # Dark mode toggle
│   │   ├── context/
│   │   │   └── ShopContext.jsx   # Global state management
│   │   ├── pages/
│   │   │   ├── HomePage.jsx      # Product listing
│   │   │   ├── ProductPage.jsx   # Single product detail
│   │   │   ├── CartPage.jsx      # Shopping cart
│   │   │   ├── CheckoutPage.jsx  # Checkout flow
│   │   │   ├── LoginPage.jsx     # User login
│   │   │   └── RegisterPage.jsx  # User registration
│   │   ├── config/
│   │   │   └── api.js            # API configuration
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # React entry point
│   │   └── App.css               # Global styles
│   ├── .env                      # Environment variables (create this)
│   ├── .env.example              # Environment template
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── postcss.config.js         # PostCSS config
│   ├── index.html                # HTML entry
│   └── package.json
│
├── DEPLOYMENT_GUIDE.md           # Deployment instructions
└── README.md                     # This file
```

## 🔑 Key Features Explained

### Authentication
- Users can register and login
- JWT tokens for secure session management
- Passwords hashed with bcrypt
- Admin role support

### Shopping Experience
- Browse products with search and filter
- Add to cart with quantity selection
- Persistent cart using localStorage
- Checkout with shipping and payment info
- Order confirmation page

### AI Chatbot
- Floating widget on all pages
- Powered by Google Gemini API
- Shopping recommendations
- Customer support assistance

### Theme Support
- Dark and light mode toggle
- User preference saved in localStorage
- Smooth transitions between themes

## 📝 API Endpoints

### Authentication
```
POST /api/users              - Register new user
POST /api/users/login        - Login user
GET  /api/users/profile      - Get user profile (protected)
```

### Products
```
GET  /api/products           - Get all products (with search/filter)
GET  /api/products/:id       - Get single product
POST /api/products           - Create product (admin only)
PUT  /api/products/:id       - Update product (admin only)
DELETE /api/products/:id     - Delete product (admin only)
```

### Chat
```
POST /api/chat               - Process chat message with AI
```

## 🔐 Default Test Accounts

You can use these accounts after server starts:

**Admin Account:**
- Email: `admin@example.com`
- Password: `password123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

## 🧪 Testing the Application

1. Start both backend and frontend
2. Open `http://localhost:5173` in your browser
3. Browse products on the home page
4. Search or filter products by category
5. Click on a product to view details
6. Add items to cart
7. Try the checkout flow
8. Test login/registration
9. Use the AI chatbot widget
10. Toggle dark/light mode

## 📦 Build for Production

### Build Frontend
```bash
cd frontend
npm run build
```

Creates optimized build in `frontend/dist/` folder.

### Production Backend
The backend runs as-is with Node.js, no build needed.

## 🚢 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for comprehensive deployment instructions including:
- Heroku
- Railway.app
- Render.com
- Docker
- Manual VPS deployment
- Environment configuration
- SSL/HTTPS setup
- Monitoring and maintenance

## 🔒 Security Considerations

- Change `JWT_SECRET` to a strong random string in production
- Never commit `.env` file with secrets
- Use HTTPS in production
- Keep dependencies updated: `npm audit`
- Validate all user inputs
- Implement rate limiting on API endpoints
- Use strong passwords for admin accounts

## 🐛 Troubleshooting

### Backend not starting
```bash
# Check Node version
node -v  # Should be v16+

# Clear node_modules
rm -rf node_modules
npm install
```

### Frontend not connecting to backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### Database errors
- SQLite database auto-initializes on first run
- Check backend logs for detailed errors
- Ensure write permissions in `backend/` directory

### Chatbot not responding
- Verify `GEMINI_API_KEY` is set correctly
- Check API key has Generative AI enabled
- Review API key usage on Google Cloud Console

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

ISC

## 📞 Support

For issues, questions, or feedback:
1. Check the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Review the code comments
3. Check console logs for errors
4. Verify all environment variables are set

## 🎉 Ready for Deployment?

Your application is production-ready! Follow the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) to deploy to your preferred hosting platform.

---

Built with ❤️ using React, Express, and Tailwind CSS

Seed the database with sample products and users:
\`\`\`bash
npm run start:seeder # Note: Or run 'node seeder.js' directly
\`\`\`

Start the backend server:
\`\`\`bash
npm run dev
\`\`\`

### 3. Frontend Setup

Navigate to the frontend directory:
\`\`\`bash
cd frontend
npm install
\`\`\`

Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The app will be running at \`http://localhost:5173\`.

## API Documentation

### Products

*   **GET /api/products**: Fetch all products (supports \`?keyword=\` query).
*   **GET /api/products/:id**: Fetch a single product by ID.
*   **POST /api/products**: Create a product (Admin only).
*   **PUT /api/products/:id**: Update a product (Admin only).
*   **DELETE /api/products/:id**: Delete a product (Admin only).

### Users

*   **POST /api/users**: Register a new user. Expects \`{ name, email, password }\`.
*   **POST /api/users/login**: Authenticate user and get token. Expects \`{ email, password }\`.
*   **GET /api/users/profile**: Get user profile (Protected).

### Chat

*   **POST /api/chat**: Ask the AI chatbot a question. Expects \`{ message }\`. Returns \`{ reply }\`.

## Deployment Instructions

### Frontend (Vercel)
1. Commit your code to GitHub.
2. Go to Vercel and import your repository.
3. Select the \`frontend\` directory as the Root Directory.
4. Set the Build Command to \`npm run build\`.
5. Set the Output Directory to \`dist\`.
6. Add an Environment Variable: \`VITE_API_URL\` pointing to your Render backend URL (e.g. \`https://shopsmart-backend.onrender.com\`).
*Note: You may need to update \`vite.config.js\` and axios base URL in production to use \`import.meta.env.VITE_API_URL\`.*

### Backend (Render)
1. Go to Render.com and create a new Web Service.
2. Connect your GitHub repository.
3. Select the \`backend\` directory as the Root Directory (or structure it as a standalone repo).
4. Set the Build Command to \`npm install\`.
5. Set the Start Command to \`npm start\` or \`node server.js\`.
6. Add the following Environment Variables:
   * \`MONGO_URI\`
   * \`JWT_SECRET\`
   * \`GEMINI_API_KEY\`
   * \`NODE_ENV=production\`

Enjoy ShopSmart AI!
