# LeadsHub - Earnings Platform

A modern, full-stack web application for earning money through tasks, referrals, and sponsored activities.

## 🚀 Features

- **User Authentication** - Secure signup/login with JWT tokens
- **Dashboard** - Real-time earnings tracking and statistics
- **Task Marketplace** - Browse and complete paid tasks
- **Wallet System** - Track balance and earnings
- **Referral Program** - Earn 20% from referred users
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Updates** - Live balance and activity updates

## 📋 Tech Stack

### Frontend
- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL (ready to integrate)
- **Authentication**: JWT
- **Security**: CORS, bcryptjs

## 📁 Project Structure

```
LeadsAfricaClone/
├── frontend/                 # Next.js frontend application
│   ├── app/                  # App directory with routes
│   ├── components/           # Reusable React components
│   ├── lib/                  # Utility functions
│   ├── public/               # Static assets
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                  # Express.js backend API
│   ├── src/                  # TypeScript source files
│   ├── dist/                 # Compiled JavaScript (generated)
│   ├── package.json
│   └── tsconfig.json
├── package.json              # Root package.json (monorepo)
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL 12+ (for production)

### Installation

1. **Clone and navigate to project:**
```bash
cd LeadsAfricaClone
```

2. **Install dependencies:**
```bash
npm install
```

This installs dependencies for both frontend and backend (monorepo setup).

3. **Set up environment variables:**

**Frontend (.env.local):**
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Backend (.env):**
```bash
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/leads_db
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

### Development

**Run both frontend and backend:**
```bash
npm run dev
```

This runs concurrently:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

**Or run separately:**

Frontend only:
```bash
npm run dev -w frontend
```

Backend only:
```bash
npm run dev -w backend
```

### Building for Production

```bash
npm run build
```

```bash
npm start
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}
```

### User Endpoints

#### Get User Profile
```
GET /api/users/:id
```

#### Get User Earnings
```
GET /api/users/:id/earnings
```

### Task Endpoints

#### List Available Tasks
```
GET /api/tasks
```

#### Complete Task
```
POST /api/tasks/:id/complete
Content-Type: application/json

{
  "userId": "user-id-here"
}
```

## 🛠️ Development Guide

### Adding a New Feature

1. **Create components** in `frontend/components/`
2. **Create pages** in `frontend/app/`
3. **Add API routes** in `backend/src/`
4. **Update types** for TypeScript support
5. **Test** locally before committing

### Database Setup (Optional)

To connect PostgreSQL:

1. Create database:
```sql
CREATE DATABASE leads_db;
```

2. Update `DATABASE_URL` in `.env`

3. Create migration files in `backend/src/migrations/`

## 🔐 Security Features

- ✅ CORS protection
- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Input validation with Zod
- ✅ Environment variable protection
- ✅ TypeScript for type safety

## 📦 Dependencies

### Frontend
- next: Modern React framework
- react: UI library
- tailwindcss: Utility-first CSS
- axios: HTTP client
- lucide-react: Icon library
- zustand: State management

### Backend
- express: Web framework
- cors: Cross-Origin Resource Sharing
- pg: PostgreSQL client
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- zod: Schema validation
- uuid: Unique ID generation

## 🚀 Deployment

### Vercel (Frontend)
```bash
vercel deploy
```

### Render/Railway/Heroku (Backend)
```bash
git push
# Service auto-deploys
```

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For support, email support@leadshub.com or open an issue on GitHub.

## 🎯 Future Roadmap

- [ ] Real PostgreSQL database integration
- [ ] Email notifications
- [ ] Admin panel
- [ ] Mobile app
- [ ] Payment gateway integration
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Dark mode improvements
