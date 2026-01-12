# ScheduleGPT

An AI-powered academic schedule optimizer that helps students create optimal study schedules based on their course preferences and constraints.

## 🏗️ Architecture

- **Frontend:** SvelteKit with TypeScript
- **Backend:** NestJS with TypeScript
- **Database:** NEON PostgreSQL (serverless)
- **ORM:** Prisma
- **AI:** Google Gemini 3 Flash API
- **Deployment:** cPanel (O2Switch) with Docker Compose for local development

## 📋 Prerequisites

- Node.js 20+ and npm
- NEON PostgreSQL account (https://neon.tech)
- Google Gemini API key (https://aistudio.google.com)
- Git
- Docker (optional, for local development)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Install dependencies
make install
```

### 2. Configure Environment

Copy `.env.example` files and configure:

**Backend (.env)**
```bash
cd schedulegpt-backend
cp .env.example .env
```

Edit `.env` with:
- `DATABASE_URL`: Your NEON PostgreSQL connection string
- `GEMINI_API_KEY`: Your Google Gemini API key

### 3. Setup Database

```bash
# Generate Prisma client
make db-generate

# Push schema to NEON database
make db-push
```

### 4. Run Development Servers

```bash
make dev
```

Or run separately:
```bash
# Terminal 1: Frontend
cd schedulegpt-frontend
npm run dev

# Terminal 2: Backend
cd schedulegpt-backend
npm run start:dev
```

Access:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API Docs (Swagger): http://localhost:3001/api

## 📁 Project Structure

```
scheduleGPT/
├── schedulegpt-frontend/          # SvelteKit frontend
│   ├── src/
│   │   ├── routes/               # Pages (programs, courses, schedules)
│   │   ├── components/           # Reusable UI components
│   │   └── stores/               # Svelte stores for state
│   └── package.json
│
├── schedulegpt-backend/           # NestJS backend
│   ├── src/
│   │   ├── modules/              # Feature modules
│   │   │   ├── programs/         # Programs module
│   │   │   ├── courses/          # Courses module
│   │   │   ├── schedules/        # Schedules module
│   │   │   ├── optimization/     # AI optimization module
│   │   │   └── preferences/      # Preferences module
│   │   └── common/               # Common utilities
│   ├── prisma/
│   │   └── schema.prisma         # Database schema
│   └── package.json
│
├── docker-compose.yml             # Docker setup for local development
├── Makefile                       # Build and deployment automation
└── README.md
```

## 🔧 Available Commands

### Development
- `make install` - Install all dependencies
- `make dev` - Start both development servers
- `make dev-frontend` - Start frontend only
- `make dev-backend` - Start backend only

### Database
- `make db-generate` - Generate Prisma client
- `make db-push` - Push schema to database
- `make db-migrate` - Run migrations

### Build & Test
- `make build` - Build frontend and backend
- `make test` - Run all tests
- `make clean` - Clean build artifacts

### Deployment
- `make deploy-frontend` - Deploy frontend to cPanel
- `make deploy-backend` - Deploy backend to cPanel
- `make deploy` - Deploy both

## 🔑 Environment Variables

### Backend
- `DATABASE_URL` - NEON PostgreSQL connection string
- `PORT` - Backend port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `GEMINI_API_KEY` - Google Gemini API key
- `GEMINI_MODEL` - Model name (default: gemini-3-flash)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend
- `VITE_API_URL` - Backend API URL (default: http://localhost:3001)

## 🗄️ Database Schema

- `program` - Academic programs
- `course` - Course offerings
- `schedule` - Generated schedules
- `scheduled_session` - Course sessions in schedules
- `preference` - User preferences
- `optimization_job` - AI optimization jobs

## 🚢 Deployment

### Docker (Local Development)

```bash
docker-compose up
```

### cPanel (Production)

1. Update `Makefile` with your cPanel credentials
2. Run:
```bash
make deploy
```

Or manually deploy via Git:
```bash
# On cPanel server
git clone <your-repo-url>
cd scheduleGPT
npm install --omit=dev
npm run build
pm2 start dist/main.js --name schedulegpt-api
```

## 📚 Documentation

- [Architecture Document](./_bmad-output/planning-artifacts/architecture.md)
- [NestJS Documentation](https://docs.nestjs.com)
- [SvelteKit Documentation](https://kit.svelte.dev)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NEON Documentation](https://neon.tech/docs)

## 🤝 Contributing

This project uses the BMM (Business Model Management) workflow for development and architecture decisions.

## 📄 License

[Your License Here]
