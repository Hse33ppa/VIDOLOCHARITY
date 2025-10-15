# replit.md

## Overview

This is a full-stack web application for Vidolo, a charity organization focused on education, healthcare, and sustainable development initiatives. The application is built as a modern React-based charity website with a Node.js/Express backend and PostgreSQL database using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18+** with TypeScript for type safety
- **Wouter** for client-side routing (lightweight React router)
- **Tailwind CSS** for styling with CSS custom properties for theming
- **shadcn/ui** component library with Radix UI primitives
- **TanStack React Query** for server state management
- **Vite** as the build tool and development server

### Backend Architecture
- **Express.js** server with TypeScript
- RESTful API structure with routes prefixed under `/api`
- Middleware for request logging and JSON parsing
- Error handling with standardized error responses
- Development-only Vite integration for hot module replacement

### Database Architecture
- **PostgreSQL** as the primary database
- **Drizzle ORM** for database operations and migrations
- **Neon Database** as the serverless PostgreSQL provider
- Database schema defined in TypeScript with Zod validation
- Migration support through Drizzle Kit

## Key Components

### Frontend Components
- **Header**: Responsive navigation with mobile menu (hamburger)
- **Footer**: Contact information and quick links
- **Pages**: Home, About, Team, Get Involved, Contact, and 404
- **UI Components**: Comprehensive shadcn/ui component library
- **Animations**: Intersection Observer-based animated counters
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Backend Components
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **Route Registration**: Centralized route management system
- **Middleware Stack**: Request logging, JSON parsing, error handling
- **Development Tools**: Vite integration for development mode

### Database Schema
- **Users Table**: Basic user management with username/password
- **Schema Validation**: Drizzle-Zod integration for type-safe operations
- **Migration System**: Version-controlled database changes

## Data Flow

1. **Client Requests**: React components make API calls through TanStack Query
2. **API Processing**: Express routes handle requests with middleware processing
3. **Data Layer**: Storage interface abstracts database operations
4. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
5. **Response Flow**: JSON responses with standardized error handling

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **drizzle-orm** & **drizzle-kit**: Database ORM and migration tools
- **express**: Web application framework
- **react** & **react-dom**: Frontend framework
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight React router

### UI Dependencies
- **@radix-ui/***: Primitive UI components
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Dependencies
- **vite**: Build tool and development server
- **typescript**: Type checking and compilation
- **tsx**: TypeScript execution for Node.js

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React application to `dist/public`
2. **Backend Build**: esbuild compiles TypeScript server to `dist/index.js`
3. **Database Migration**: Drizzle pushes schema changes to production database

### Environment Configuration
- **Development**: Uses Vite dev server with HMR and Replit integration
- **Production**: Serves static files through Express with compiled backend
- **Database**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

### Scripts
- `npm run dev`: Development mode with hot reloading
- `npm run build`: Production build for both frontend and backend
- `npm run start`: Production server startup
- `npm run db:push`: Push database schema changes

## Technical Specifications

### Color Scheme
- **Primary**: Navy Blue (#3B4A7A)
- **Background**: Light Yellow-Cream (#F9F7CE)
- **Foreground**: Dark Blue-Gray (#434773)
- **Secondary**: Cream (#F5F2E8)

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Performance Considerations
- Lazy loading with React Query
- Optimized bundle splitting through Vite
- Intersection Observer for animations
- Serverless database for scaling