.PHONY: help install build deploy clean test frontend-backend backend-frontend

# Default target
help:
	@echo "ScheduleGPT Makefile"
	@echo ""
	@echo "Targets:"
	@echo "  install         - Install all dependencies (frontend and backend)"
	@echo "  build           - Build frontend and backend"
	@echo "  test            - Run all tests"
	@echo "  clean           - Clean build artifacts"
	@echo "  deploy-frontend - Deploy frontend to cPanel"
	@echo "  deploy-backend  - Deploy backend to cPanel"
	@echo "  deploy          - Deploy both frontend and backend"
	@echo "  dev             - Start development servers"
	@echo "  db-push         - Push Prisma schema to NEON database"
	@echo "  db-generate     - Generate Prisma client"
	@echo ""

# Installation
install:
	@echo "Installing dependencies..."
	cd schedulegpt-frontend && npm install
	cd schedulegpt-backend && npm install

# Build
build:
	@echo "Building projects..."
	cd schedulegpt-frontend && npm run build
	cd schedulegpt-backend && npm run build

# Database operations
db-generate:
	cd schedulegpt-backend && npx prisma generate

db-push:
	cd schedulegpt-backend && npx prisma db push

db-migrate:
	cd schedulegpt-backend && npx prisma migrate dev

# Tests
test:
	@echo "Running tests..."
	cd schedulegpt-frontend && npm run test
	cd schedulegpt-backend && npm run test

# Clean
clean:
	@echo "Cleaning build artifacts..."
	cd schedulegpt-frontend && rm -rf .svelte-kit node_modules/.vite
	cd schedulegpt-backend && rm -rf dist node_modules/.prisma

# Development
dev:
	@echo "Starting development servers..."
	@echo "Frontend: http://localhost:5173"
	@echo "Backend: http://localhost:3001"
	@make dev-backend & make dev-frontend

dev-frontend:
	cd schedulegpt-frontend && npm run dev

dev-backend:
	cd schedulegpt-backend && npm run start:dev

# Deployment to cPanel (replace with your SSH details)
DEPLOY_USER=your_cpanel_username
DEPLOY_HOST=your_cpanel_host
FRONTEND_PATH=~/public_html/schedulegpt
BACKEND_PATH=~/schedulegpt-api

deploy-frontend:
	@echo "Deploying frontend to cPanel..."
	cd schedulegpt-frontend && npm run build
	ssh $(DEPLOY_USER)@$(DEPLOY_HOST) "mkdir -p $(FRONTEND_PATH)"
	scp -r schedulegpt-frontend/build/* $(DEPLOY_USER)@$(DEPLOY_HOST):$(FRONTEND_PATH)/
	@echo "Frontend deployed!"

deploy-backend:
	@echo "Deploying backend to cPanel..."
	cd schedulegpt-backend && npm run build
	ssh $(DEPLOY_USER)@$(DEPLOY_HOST) "mkdir -p $(BACKEND_PATH)"
	scp -r schedulegpt-backend/dist/* $(DEPLOY_USER)@$(DEPLOY_HOST):$(BACKEND_PATH)/
	scp schedulegpt-backend/package.json $(DEPLOY_USER)@$(DEPLOY_HOST):$(BACKEND_PATH)/
	scp schedulegpt-backend/prisma/schema.prisma $(DEPLOY_USER)@$(DEPLOY_HOST):$(BACKEND_PATH)/prisma/
	ssh $(DEPLOY_USER)@$(DEPLOY_HOST) "cd $(BACKEND_PATH) && npm install --omit=dev && npx prisma generate"
	ssh $(DEPLOY_USER)@$(DEPLOY_HOST) "cd $(BACKEND_PATH) && pm2 restart schedulegpt-api || pm2 start dist/main.js --name schedulegpt-api"
	@echo "Backend deployed!"

deploy:
	@echo "Deploying both frontend and backend..."
	@make deploy-frontend
	@make deploy-backend
	@echo "All services deployed!"
