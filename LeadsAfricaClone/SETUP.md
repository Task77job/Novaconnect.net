# 🚀 LeadsHub - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies

```bash
cd LeadsAfricaClone
npm install
```

### Step 2: Create Environment Files

**Frontend - `frontend/.env.local`:**
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Backend - `backend/.env`:**
```
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/leads_db
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

### Step 3: Run Development Servers

```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 📍 What's Included

### ✅ Completed Features
- [x] Project structure with monorepo setup
- [x] Next.js 15 frontend with TypeScript
- [x] Express.js backend API with TypeScript
- [x] User authentication (register/login)
- [x] Dashboard with statistics
- [x] Landing page
- [x] Sign up page
- [x] Login page
- [x] API client utilities
- [x] Tailwind CSS styling
- [x] Responsive design
- [x] Dark mode ready

### 📋 Ready to Build
- [ ] Database integration (PostgreSQL)
- [ ] Payment processing
- [ ] Advanced task system
- [ ] Referral tracking
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics

## 🎨 Pages Created

### Frontend Pages
- `/` - Landing page with features
- `/signup` - User registration
- `/login` - User login
- `/dashboard` - Main dashboard with stats

### Backend API Endpoints
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/users/:id` - Get user profile
- `GET /api/tasks` - List tasks
- `POST /api/tasks/:id/complete` - Complete task
- `GET /api/users/:id/earnings` - Get user earnings

## 🧪 Test the App

1. **Open** http://localhost:3000
2. **Click** "Sign Up"
3. **Fill** in your details:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
4. **Submit** and you'll be redirected to login
5. **Login** with your credentials
6. **View** the dashboard

## 🛠️ Development Workflow

### Running Individual Services

**Frontend Only:**
```bash
npm run dev -w frontend
```

**Backend Only:**
```bash
npm run dev -w backend
```

### Building for Production

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

## 📂 Project Structure

```
LeadsAfricaClone/
├── frontend/
│   ├── app/               # Next.js app directory
│   │   ├── page.tsx       # Landing page
│   │   ├── layout.tsx     # Root layout
│   │   ├── globals.css    # Global styles
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── login/         # Login page
│   │   └── signup/        # Sign up page
│   ├── components/        # Reusable components
│   ├── lib/               # Utilities & API client
│   ├── public/            # Static assets
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── tailwind.config.js
├── backend/
│   ├── src/
│   │   └── index.ts       # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
├── package.json           # Root monorepo config
└── README.md
```

## 🚀 Next Steps

1. **Connect Database** - Set up PostgreSQL and update migrations
2. **Add Payment Processing** - Integrate Stripe or PayPal
3. **Build More Features** - Tasks, referrals, withdrawals
4. **Deploy** - Push to Vercel (frontend) and Render (backend)

## 💡 Tips

- **Hot Reload**: Both frontend and backend support hot reloading
- **TypeScript**: Full type safety across the entire stack
- **Dark Mode**: Built-in with Tailwind CSS
- **Mobile Ready**: Responsive design included
- **API Documentation**: Check README.md for full API docs

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (frontend)
npx kill-port 3000

# Kill process on port 5000 (backend)
npx kill-port 5000
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Database Connection Error
- Make sure PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists

## 📧 Support

For issues or questions, check the README.md or open an issue on GitHub.

---

**Happy coding! 🎉**
