# Sauki Data Links - Project Documentation

## Overview

Sauki Data Links is a data reselling platform for Nigerian telecommunications providers (MTN, Airtel, Glo). The application allows users to browse and purchase mobile data bundles through a clean, iOS-inspired interface. Built as a full-stack TypeScript application using React and Express, it emphasizes a premium, minimalist user experience following Apple Human Interface Guidelines.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety and component composition
- Vite as the build tool and development server for fast hot module replacement
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching

**UI Component Library**
- Shadcn UI components based on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- iOS-inspired glassmorphism design system with soft neutrals and minimalist aesthetics

**Design Philosophy**
The application follows strict design guidelines emphasizing ultra-minimalist, premium aesthetics inspired by Apple's Human Interface Guidelines. Key principles include:
- Glassmorphism effects with backdrop blur and transparency
- Soft, neutral color palette (whites, light grays) with no saturated colors
- Generous spacing and breathing room between elements
- Thin iOS-style icons and SF Pro-inspired typography
- Rounded corners (16-28px) throughout the interface

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Node.js HTTP server with production-ready error handling
- Middleware pipeline for JSON parsing, URL encoding, and request logging

**Storage Layer**
- In-memory storage implementation (`MemStorage`) using JavaScript Maps
- Storage interface (`IStorage`) designed for future database integration
- User management with CRUD operations (get, create, find by username)

**Build & Deployment**
- ESBuild for bundling server code with selective dependency bundling
- Separate client and server build processes
- Production mode serves static files from built client bundle
- Development mode uses Vite middleware for hot module replacement

### Data Model

**User Schema** (Drizzle ORM)
- PostgreSQL table definition using Drizzle
- Fields: id (UUID), username (unique text), password (text)
- Zod validation schemas for type-safe insertion

The application is configured for PostgreSQL via Drizzle ORM but currently uses in-memory storage, allowing for seamless database integration when needed.

### Routing & State Management

**Client-Side Routing**
- Wouter provides lightweight routing with pattern matching
- Catch-all 404 page for undefined routes
- Router component wraps application with QueryClientProvider and TooltipProvider

**Server-Side Routing**
- API routes prefixed with `/api`
- Request logging middleware tracks method, path, status, duration
- Static file serving with fallback to index.html for SPA support

### Development Workflow

**Development Mode**
- Vite dev server with HMR enabled on `/vite-hmr` path
- Dynamic template reloading with cache-busting via nanoid
- Runtime error overlay for improved debugging
- Replit-specific plugins for cartography and dev banner (when in Replit environment)

**Production Build**
- Two-phase build: client (Vite) then server (ESBuild)
- Selective bundling of server dependencies to reduce syscalls
- Bundled dependencies include database drivers, authentication libraries, payment processors
- External dependencies reduce bundle size for faster cold starts

## External Dependencies

### Database & ORM
- **Drizzle ORM** - Type-safe PostgreSQL ORM with schema definitions
- **@neondatabase/serverless** - Serverless PostgreSQL driver for Neon
- **connect-pg-simple** - PostgreSQL session store (configured but not actively used)

### UI Component Libraries
- **Radix UI** - Headless accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Lucide React** - Icon library with iOS-style thin icons
- **Embla Carousel** - Carousel/slider functionality

### State & Form Management
- **TanStack Query** - Async state management for server data
- **React Hook Form** - Form state and validation
- **Zod** - Runtime type validation and schema definition

### Development Tools
- **TypeScript** - Type checking across client and server
- **ESBuild** - Fast JavaScript bundler for production builds
- **Vite** - Development server and client bundler
- **PostCSS** - CSS processing with Tailwind and Autoprefixer

### Utilities
- **nanoid** - Unique ID generation
- **date-fns** - Date manipulation and formatting
- **clsx/tailwind-merge** - Conditional className composition

### Potential Future Integrations
The package.json and build configuration suggest preparation for:
- Session management (express-session, memorystore)
- Authentication (passport, passport-local, jsonwebtoken)
- Payment processing (Stripe)
- File uploads (multer)
- Email (nodemailer)
- AI integration (OpenAI, Google Generative AI)
- Real-time features (ws for WebSockets)
- Excel/spreadsheet support (xlsx)