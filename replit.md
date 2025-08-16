# Overview

InvoiceFlow is a comprehensive invoice management system built as a full-stack web application. The system enables businesses to manage their invoicing workflow including customer management, product/service catalog, invoice creation and tracking, payment processing, and financial reporting. It's designed as a multi-tenant application where companies can manage their complete invoicing operations through an intuitive web interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Layer**: Drizzle ORM for type-safe database operations and schema management
- **API Design**: RESTful endpoints organized by resource (customers, products, invoices, payments)
- **Data Storage**: Structured storage layer with interfaces for database abstraction
- **Session Management**: Express sessions with PostgreSQL session store
- **Request Logging**: Custom middleware for API request logging and performance monitoring

## Database Design
- **Primary Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Data Model**: Comprehensive schema covering companies, users, customers, products, invoices, payments, and tax rates
- **Relationships**: Properly structured foreign key relationships between entities
- **Enums**: Database-level enums for status fields and categorization

## Authentication & Authorization
- **User Management**: Multi-role user system (admin, manager, user)
- **Multi-tenancy**: Company-based data isolation for secure multi-tenant operations
- **Session Storage**: PostgreSQL-backed session storage for scalability

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket connections
- **Connection Pooling**: Neon serverless connection pooling for optimal database performance

## Development Tools
- **Replit Integration**: Specialized Vite plugins for Replit development environment
- **Error Handling**: Replit runtime error modal for enhanced debugging experience

## UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Embla Carousel**: Touch-friendly carousel component for UI interactions
- **Lucide React**: Modern icon library with consistent design language

## Utilities & Validation
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Lightweight date manipulation and formatting
- **Class Variance Authority**: Utility for managing conditional CSS classes
- **clsx & Tailwind Merge**: CSS class name management and optimization

## Development Dependencies
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast bundling for production server code
- **PostCSS**: CSS processing with Autoprefixer for vendor prefix management
- **TSX**: TypeScript execution for development server