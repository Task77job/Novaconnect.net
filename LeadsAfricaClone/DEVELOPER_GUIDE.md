# LeadsHub - Developer Reference Guide

## Project Overview

LeadsHub is a full-stack earnings platform built with:
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL (ready for integration)
- **Architecture**: Monorepo with npm workspaces

---

## 🚀 Quick Commands

### Install & Run
```bash
cd LeadsAfricaClone
npm install                 # Install all dependencies
npm run dev                 # Run both frontend and backend
npm run build              # Build for production
npm start                  # Start production servers
npm run type-check        # Check TypeScript types
```

### Development
```bash
npm run dev -w frontend   # Frontend only (http://localhost:3000)
npm run dev -w backend    # Backend only (http://localhost:5000)
```

### Cleanup
```bash
rm -rf node_modules dist   # Clean installation
npm install                # Reinstall everything
```

---

## 📁 Key Files & Directories

### Frontend
```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── dashboard/page.tsx # Dashboard
│   ├── login/page.tsx     # Login
│   ├── signup/page.tsx    # Sign up
│   └── tasks/page.tsx     # Tasks
├── components/            # Reusable components
├── lib/                   # Utilities & API client
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

### Backend
```
backend/
├── src/
│   └── index.ts           # Main Express server
├── dist/                  # Compiled JS (generated)
├── package.json
├── tsconfig.json
└── .env
```

---

## 🔧 Configuration Files

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/leads_db
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

---

## 📚 API Endpoints (Current)

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/:id` - Get profile
- `GET /api/users/:id/earnings` - Get earnings

### Tasks
- `GET /api/tasks` - List all tasks
- `POST /api/tasks/:id/complete` - Complete task

---

## 🧩 Component Structure

### Page Components
- `/app/page.tsx` - Landing page (public)
- `/app/signup/page.tsx` - Sign up (public)
- `/app/login/page.tsx` - Login (public)
- `/app/dashboard/page.tsx` - Dashboard (protected)
- `/app/tasks/page.tsx` - Tasks (protected)

### Utility Functions
- `/lib/api.ts` - API client and endpoints

### Styling
- `/app/globals.css` - Global styles
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS plugins

---

## 🔐 Authentication Flow

### Sign Up
1. User fills form → `/api/auth/register`
2. Backend creates user in mock data
3. User redirected to login
4. User logs in → `/api/auth/login`
5. Token saved to localStorage
6. User redirected to dashboard

### Local Storage
```javascript
localStorage.setItem('token', response.data.token);
localStorage.setItem('user', JSON.stringify(response.data.user));
```

---

## 🎨 Styling System

### Tailwind Classes
- `bg-blue-600` - Blue background
- `text-white` - White text
- `rounded-lg` - Rounded corners
- `hover:` - Hover states
- `dark:` - Dark mode

### Custom Colors
Primary color: `#0ea5e9` (sky-500)
See `tailwind.config.js` for full palette

### Responsive Design
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)
- Mobile-first approach

---

## 🚀 Adding New Features

### Add a New API Endpoint (Backend)

1. Create handler in `backend/src/index.ts`:
```typescript
app.get('/api/new-endpoint', (req, res) => {
  try {
    // Your logic here
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ error: 'Error message' });
  }
});
```

2. Add to `frontend/lib/api.ts`:
```typescript
export const newAPI = {
  fetch: () => apiClient.get('/api/new-endpoint'),
};
```

### Add a New Page (Frontend)

1. Create directory: `frontend/app/new-page/`
2. Create file: `frontend/app/new-page/page.tsx`
3. Add route to navigation

### Add Styling

Use Tailwind utility classes directly in JSX:
```jsx
<div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
  Content
</div>
```

---

## 🧪 Testing Credentials

**Frontend Test Account:**
```
Email: test@example.com
Password: password123
First Name: Test
Last Name: User
```

**API Test:**
```bash
# Create account
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

---

## 🐛 Debugging Tips

### Frontend
- Open DevTools: `F12` or `Ctrl+Shift+I`
- Check console for errors
- Use `localStorage` inspection
- Enable React DevTools extension

### Backend
- Check terminal output for logs
- Add `console.log()` statements
- Use `NODE_ENV=development` for verbose errors
- Check `.env` file settings

### Network Issues
- Verify `NEXT_PUBLIC_API_URL` in frontend
- Check `FRONTEND_URL` in backend
- Ensure both servers are running
- Check CORS settings in Express

---

## 📦 Dependencies Overview

### Frontend
- **next**: React framework
- **react**: UI library
- **tailwindcss**: Styling
- **axios**: HTTP client
- **zustand**: State management (optional)
- **lucide-react**: Icons

### Backend
- **express**: Web framework
- **cors**: Cross-origin support
- **pg**: PostgreSQL driver
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT tokens
- **zod**: Validation
- **uuid**: ID generation

---

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Express.js Docs](https://expressjs.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

---

## 📝 Code Style Guidelines

### TypeScript
```typescript
// Prefer explicit types
const user: IUser = { /* ... */ };

// Use interfaces for objects
interface IUser {
  id: string;
  email: string;
  name: string;
}

// Arrow functions preferred
const handleClick = () => { /* ... */ };
```

### React/TSX
```jsx
// Use functional components
export default function MyComponent() {
  const [state, setState] = useState('');
  
  return <div>{/* JSX */}</div>;
}

// Prefer inline styles through Tailwind
<div className="flex items-center gap-4">
```

### CSS/Tailwind
```jsx
// Mobile-first responsive
<div className="text-sm md:text-lg lg:text-xl">
  Responsive text
</div>
```

---

## 🚀 Deployment Checklist

- [ ] Update environment variables
- [ ] Run `npm run build`
- [ ] Test production build locally
- [ ] Set `NODE_ENV=production`
- [ ] Enable all security headers
- [ ] Set up database backups
- [ ] Configure monitoring/logging
- [ ] Set up CI/CD pipeline
- [ ] Configure custom domain
- [ ] Enable HTTPS/SSL

---

## 📧 Support Resources

- Check [README.md](./README.md) for full documentation
- See [SETUP.md](./SETUP.md) for quick start
- Review [ROADMAP.md](./ROADMAP.md) for features
- See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for DB info

---

**Happy coding! 🎉**
