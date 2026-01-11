# Gym Workout Management Backend API

Backend API for Gym Workout Management built with NestJS, Prisma ORM, and PostgreSQL.

## Features

- ✅ **Workout Management**: Create and manage workout plans, days, and exercises
- ✅ **Google Authentication**: OAuth2 authentication with Google (mobile app compatible)
- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **Prisma ORM**: Type-safe database access with PostgreSQL
- ✅ **RESTful API**: Clean API endpoints for workout operations
- ✅ **TypeScript**: Full type safety across the application

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. **Clone the repository** and navigate to the project directory:
   ```bash
   cd GymApp-Backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/gym_app_db?schema=public"
   PORT=3000
   NODE_ENV=development
   ```
   
   Replace `username`, `password`, and `gym_app_db` with your PostgreSQL credentials and database name.

4. **Generate Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations**:
   ```bash
   npm run prisma:migrate
   ``` 
   
## Migration Commands

### Create a new migration
```bash
npm run prisma:migrate
```

### Reset database (Drops all data)
```bash
npx prisma migrate reset
```

### View migration history
```bash
npx prisma migrate status
```

## Running the Application

### Development mode
```bash
npm run start:dev
```