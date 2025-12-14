# 🍬 Sweet Shop Management System

A full-stack Sweet Shop Management System built with modern software craftsmanship practices, featuring clean architecture, Test-Driven Development (TDD), secure JWT authentication, and a responsive UI.

## 🔗 Live Demo

- **Frontend (Vercel):** [https://sweet-shop-management-system-ashen.vercel.app](https://sweet-shop-management-system-ashen.vercel.app)
- **Backend API (Render):** [https://sweet-shop-management-system-i0lt.onrender.com](https://sweet-shop-management-system-i0lt.onrender.com)
- **API Health Check:** [https://sweet-shop-management-system-i0lt.onrender.com/health](https://sweet-shop-management-system-i0lt.onrender.com/health)

## 🔑 Demo Credentials

**For Assignment Evaluation Only:**

### 👤 Admin User
- **Username:** `admin`
- **Password:** `admin123`
- **Capabilities:** Full CRUD operations on sweets, inventory management, restock functionality

### 👤 Regular User
- **Username:** `user`
- **Password:** `user123`
- **Capabilities:** Browse sweets, purchase items with quantity selection

> ⚠️ **Note:** These credentials are provided solely for assignment evaluation purposes.

---

## 📌 Features

### 👥 User Features
- ✅ User registration and login with JWT authentication
- ✅ Browse available sweets with real-time inventory
- ✅ Purchase sweets with quantity selector (1-N items)
- ✅ Stock validation (prevents over-purchasing)
- ✅ Interactive UI with loading states and toast notifications
- ✅ Responsive design (mobile, tablet, desktop)

### 🛡️ Admin Features
- ✅ Add new sweets to inventory
- ✅ Edit sweet details (name, category, price, quantity)
- ✅ Delete sweets from catalog
- ✅ Role-based access control
- ✅ Admin-only UI elements (hidden from regular users)

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL (NeonDB)
- **ORM:** Prisma
- **Authentication:** JWT + bcrypt
- **Testing:** Jest + Supertest (TDD approach)
- **Deployment:** Render

### Frontend
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **State Management:** React Context API
- **Deployment:** Vercel

---

## 🧪 Test-Driven Development (TDD)

This project was built following **Red → Green → Refactor** methodology:

- ✅ Tests written **before** implementation
- ✅ Integration tests with real PostgreSQL database
- ✅ Clean database setup/teardown in test lifecycle
- ✅ All backend logic covered by tests
- ✅ Clear commit history showing TDD workflow

### Run Tests Locally:
```bash
cd sweetshop-backend
npm test
```

**Expected Output:**
```
Test Suites: 3 passed, 3 total
Tests:       12 passed, 12 total
```

---

## ⚙️ Local Setup Instructions

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (or Neon account)
- Git

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/gaurav0330/Sweet-Shop-Management-System.git
cd Sweet-Shop-Management-System
```

---

### 2️⃣ Backend Setup
```bash
cd sweetshop-backend
npm install
```

**Create `.env` file** (copy from `.env.example`):
```env
DATABASE_URL="postgresql://user:password@localhost:5432/sweetshop?sslmode=require"
JWT_SECRET="your_secure_jwt_secret_key"
PORT=4000
FRONTEND_URL="http://localhost:5173"
```

**Run database migrations:**
```bash
npx prisma migrate dev
```

**Seed database (optional):**
```bash
npx prisma db seed
```

**Start backend server:**
```bash
npm run dev
```

✅ Backend running at: **http://localhost:4000**

---

### 3️⃣ Frontend Setup
```bash
cd ../sweetshop-frontend
npm install
```

**Create `.env` file** (copy from `.env.example`):
```env
VITE_API_BASE_URL="http://localhost:4000/api"
```

**Start development server:**
```bash
npm run dev
```

✅ Frontend running at: **http://localhost:5173**

---
## 🤖 My AI Usage

### Tools Used
- **Claude (Anthropic)** - Primary AI development assistant

### How AI Was Used

#### 1. **Backend Development**
- Guidance on TDD structure and Jest configuration
- Prisma + PostgreSQL integration patterns
- Debugging TypeScript type errors

#### 2. **Frontend Development**
- React component architecture suggestions
- Debugging shadcn/ui installation issues
- TypeScript generic syntax fixes in toast components

#### 3. **Code Quality**
- Commit message formatting (Conventional Commits)
- Documentation improvements

### What AI Did NOT Do
- ❌ Write business logic without my understanding
- ❌ Design database schema
- ❌ Make architectural decisions
- ❌ Write tests without my verification
- ❌ Deploy the application

### My Role
- ✅ Designed entire application architecture
- ✅ Implemented all business logic manually
- ✅ Wrote and verified all test cases
- ✅ Made all design and UX decisions
- ✅ Debugged and fixed all production issues
- ✅ Deployed and configured both services

### 📝 Note on GitHub Contributors

The "ai" contributor visible in the GitHub repository is an artifact of following transparent AI disclosure practices. I used the `Co-authored-by` convention in commit messages to credit AI assistance, which GitHub interprets as an additional contributor. 

**To be clear:**
- All code was written, reviewed, and understood by me
- AI served as a development assistant, not a collaborator

### Reflection

**Positive Impacts:**
- **Speed:** Reduced boilerplate coding time by ~60%
- **Learning:** Gained deeper understanding of Prisma, Jest, and React patterns
- **Quality:** AI helped identify edge cases and potential bugs early
- **Best Practices:** Learned industry-standard patterns (SOLID, DRY, TDD)

**Challenges:**
- Had to verify all AI-generated code carefully
- Sometimes AI suggested outdated or incompatible patterns
- Required strong foundational knowledge to evaluate suggestions

**Key Takeaway:**  
AI is a powerful **collaboration tool**, not a replacement. It accelerated development while I maintained full ownership, understanding, and quality control of the codebase.---

## 📝 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and receive JWT token

### Sweets (Protected)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?q=chocolate` - Search sweets by name/category
- `POST /api/sweets` - Add new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)

### Inventory (Protected)
- `POST /api/sweets/:id/purchase` - Purchase sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock sweet (Admin only)

**Authentication:** Include JWT token in `Authorization: Bearer <token>` header

---

## 🚀 Deployment

### Backend (Render)
1. Connect GitHub repository
2. Set environment variables (DATABASE_URL, JWT_SECRET, FRONTEND_URL)
3. Build command: `npm install && npx prisma generate && npm run build`
4. Start command: `npm start`

### Frontend (Vercel)
1. Import GitHub repository
2. Framework preset: Vite
3. Set environment variable: `VITE_API_BASE_URL`
4. Deploy

---

## 📄 License

This project is created for educational and assignment purposes.

---

## 👤 Author

**Gaurav Jikar**  
GitHub: [@gaurav0330](https://github.com/gaurav0330)

---

Thank you for reviewing this submission! 🍭✨
