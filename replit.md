# KPSS GPT - Adaptive Exam Platform

## Overview

KPSS GPT is a Turkish educational technology (EdTech) platform designed for KPSS exam preparation (Turkish civil service examination). The application provides an adaptive quiz system with multiple exam types (Lisans, Önlisans, Ortaöğretim), subject-based question banks, performance tracking, and a freemium monetization model with ad-supported free tier and VIP subscription options.

The platform includes a secondary blog/CMS functionality with a dashboard for content management, built on a full-stack TypeScript architecture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: Zustand with persistence for quiz progress and user stats
- **Data Fetching**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: REST endpoints with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)

### Data Storage
- **Database**: PostgreSQL (provisioned via Replit)
- **Schema Management**: Drizzle Kit for migrations
- **Local State**: Zustand persist middleware for client-side data (quiz progress, user preferences)

### Application Structure
```
client/           # React frontend
  src/
    components/   # UI components (quiz screens, modals, navigation)
    pages/        # Route components (Home, Blog, Dashboard)
    hooks/        # Custom React hooks (use-posts, use-toast)
    data/         # Static question bank data
    stores/       # Zustand state stores
server/           # Express backend
  routes.ts       # API endpoint definitions
  storage.ts      # Database access layer
  db.ts           # Drizzle connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle table definitions
  routes.ts       # API contract definitions with Zod
```

### Key Design Patterns
- **Type-safe API contracts**: Shared Zod schemas between client and server ensure type safety
- **Storage abstraction**: IStorage interface for database operations enables testing
- **Component-based screens**: Each quiz screen (HomeScreen, QuizScreen, StatsScreen) is a self-contained component
- **Freemium model**: Ad popup every 10 questions for free users, with VIP upgrade via Shopier

## External Dependencies

### Core Services
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Shopier**: VIP subscription payment processing (external link: shopier.com/kpssgpt)

### Frontend Libraries
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **zustand**: Client state management
- **date-fns**: Date formatting
- **react-hook-form + zod**: Form validation
- **wouter**: Client-side routing

### Backend Libraries
- **drizzle-orm + drizzle-zod**: Database ORM and schema validation
- **express + express-session**: HTTP server and sessions
- **connect-pg-simple**: PostgreSQL session store

### UI Framework
- **shadcn/ui**: Pre-built accessible components based on Radix UI
- **Tailwind CSS**: Utility-first styling
- **lucide-react**: Icon library

### Development Tools
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development