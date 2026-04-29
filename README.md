# Insighta Labs+ Web Portal

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [Pages and Routes](#pages-and-routes)
- [Components](#components)
- [API Integration](#api-integration)
- [Role-Based Access Control](#role-based-access-control)
- [Security Features](#security-features)
- [Development Guidelines](#development-guidelines)
- [Building for Production](#building-for-production)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Environment Variables](#environment-variables)
- [Backend Requirements](#backend-requirements)
- [Grading Checklist](#grading-checklist)

## Overview

The Insighta Labs+ Web Portal is a web interface for the Profile Intelligence System. It provides non-technical users with a user-friendly way to access, search, and manage profile data. The portal implements GitHub OAuth authentication, role-based access control, and communicates with the backend API using HTTP-only cookies for secure session management.

This portal is one of three interfaces (API, CLI, Web) that form the complete Insighta Labs+ platform, ensuring consistent behavior and data access across all access methods.

## Features

Authentication and Security
- GitHub OAuth login with HTTP-only cookies
- Session management with automatic token refresh
- CSRF protection ready (requires backend implementation)
- Protected routes for authenticated users only
- Role-based access control (Admin and Analyst)

Profile Management
- List profiles with filtering and pagination
- Search profiles using natural language queries
- View detailed profile information
- Create new profiles (Admin only)
- Filter by gender, country, age group, and age range
- Sort by name, age, or creation date
- Responsive profile cards with key information

Dashboard
- View total profile count
- Gender distribution statistics
- Age group breakdown
- Top countries by profile count
- Real-time metrics from backend

User Account
- View profile information
- Display GitHub avatar
- Show role and account status
- View last login and member since dates

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2 | UI framework |
| TypeScript | 6 | Type safety |
| Vite | 6.0 | Build tool and dev server |
| React Router DOM | 7 | Client-side routing |
| Axios | 1.15 | HTTP client for API calls |
| Tailwind CSS | 4.2 | Styling and UI components |

## Prerequisites

Before running the web portal, ensure you have:

| Requirement | Version | Check Command |
|-------------|---------|----------------|
| Node.js | >= 18.0.0 | `node --version` |
| npm | >= 9.0.0 | `npm --version` |
| Backend API | Running on port 3000 | Access to http://localhost:3000 |

## Installation

### Clone and Install Dependencies

```bash
# Clone the repository
git clone https://github.com/your-username/insighta-web.git
cd insighta-web

# Install dependencies
npm install

# Install additional type definitions (if needed)
npm install --save-dev @types/node
```

### Verify Installation

```bash
# Check for missing dependencies
npm audit

# List installed packages
npm list --depth=0
```

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL (without trailing slash)
VITE_API_URL=http://localhost:3000/api

# Backend base URL for OAuth redirects
VITE_BACKEND_URL=http://localhost:3000
```

### Development Proxy Configuration

The Vite configuration includes a proxy to avoid CORS issues during development:

```typescript
// vite.config.ts
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
    '/auth': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

### Tailwind CSS Configuration

The project uses Tailwind CSS for styling. The configuration file is at `tailwind.config.js`:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Running the Application

### Development Server

```bash
# Start development server
npm run dev

# Server will start at http://localhost:5173
# The page will automatically reload on code changes
```

### Build for Production

```bash
# Create production build
npm run build

# Build output will be in the 'dist' folder
```

### Preview Production Build

```bash
# Preview the production build locally
npm run preview

# Server will start at http://localhost:5173
```

### Linting

```bash
# Run ESLint to check code quality
npm run lint

# Lint will check all .ts and .tsx files
```

## Project Structure

```
insighta-web/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Layout.tsx        # Main layout wrapper
│   │   │   ├── Header.tsx        # Top navigation bar
│   │   │   └── Sidebar.tsx       # Side navigation menu
│   │   ├── Auth/
│   │   │   └── ProtectedRoute.tsx # Route protection wrapper
│   │   ├── Profiles/
│   │   │   ├── ProfileList.tsx   # Grid/list of profiles
│   │   │   ├── ProfileCard.tsx   # Individual profile card
│   │   │   ├── ProfileFilters.tsx # Filter and sort controls
│   │   │   └── ProfileDetail.tsx # Single profile view
│   │   └── Common/
│   │       ├── Pagination.tsx    # Pagination controls
│   │       ├── Loader.tsx        # Loading spinner
│   │       └── ErrorBoundary.tsx # Error handling
│   ├── pages/
│   │   ├── Login.tsx             # GitHub OAuth login
│   │   ├── Dashboard.tsx         # Metrics dashboard
│   │   ├── ProfilesPage.tsx      # Profile listing with filters
│   │   ├── ProfileDetailPage.tsx # Individual profile view
│   │   ├── SearchPage.tsx        # Natural language search
│   │   └── AccountPage.tsx       # User account information
│   ├── services/
│   │   ├── api.ts                # API client with auth
│   │   ├── auth.ts               # Authentication service
│   │   └── tokenService.ts       # Token management (if needed)
│   ├── hooks/
│   │   ├── useAuth.ts            # Authentication hook
│   │   ├── useProfiles.ts        # Profile data fetching
│   │   └── useDebounce.ts        # Debounce search input
│   ├── context/
│   │   └── AuthContext.tsx       # Auth state management
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── utils/
│   │   └── constants.ts          # App constants
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite config
├── tailwind.config.js            # Tailwind config
├── postcss.config.js             # PostCSS config
└── .env.example                  # Environment template
```

## Authentication

### OAuth Flow with HTTP-Only Cookies

The web portal uses GitHub OAuth with HTTP-only cookies for secure authentication:

1. User clicks "Continue with GitHub" on the login page
2. Application redirects to `{BACKEND_URL}/auth/github`
3. Backend redirects to GitHub OAuth page
4. User authorizes the application on GitHub
5. GitHub redirects back to the backend callback URL
6. Backend exchanges code for tokens and sets HTTP-only cookies
7. Backend redirects back to the web portal
8. Web portal checks authentication status and redirects to dashboard

### HTTP-Only Cookies Implementation

All API requests include credentials:

```typescript
// api.ts
this.client = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,  // Required for HTTP-only cookies
});
```

### Protected Routes

Routes are protected using the `ProtectedRoute` component:

```tsx
<ProtectedRoute requiredRole="admin">
  <CreateProfilePage />
</ProtectedRoute>
```

### Authentication Context

The `AuthContext` provides authentication state throughout the app:

```typescript
const { user, isAuthenticated, login, logout, hasRole } = useAuth();
```

## Pages and Routes

| Route | Page | Access | Description |
|-------|------|--------|-------------|
| /login | Login | Public | GitHub OAuth login page |
| /dashboard | Dashboard | Authenticated | Metrics and statistics |
| /profiles | ProfilesPage | Authenticated | List profiles with filters |
| /profiles/:id | ProfileDetailPage | Authenticated | View single profile |
| /search | SearchPage | Authenticated | Natural language search |
| /account | AccountPage | Authenticated | User account information |
| / | - | - | Redirects to /dashboard |

## Components

### Layout Components

**Header**
- Displays user avatar and username
- Shows user role badge
- Provides logout button
- Responsive design for mobile

**Sidebar**
- Navigation menu with icons
- Conditionally shows admin links
- Highlights active route
- Collapsible on mobile

### Profile Components

**ProfileList**
- Renders grid of profile cards
- Shows loading skeletons
- Displays empty state message
- Handles error states

**ProfileCard**
- Shows profile name prominently
- Displays gender, age, country
- Shows creation date
- Links to detail page

**ProfileFilters**
- Gender dropdown (male/female)
- Country text input
- Age group selector
- Min/max age inputs
- Sort by and order controls
- Items per page selector
- Reset and apply buttons

**Pagination**
- Previous/next buttons
- Page number buttons
- Ellipsis for large page counts
- Disabled states at boundaries

### Common Components

**ProtectedRoute**
- Checks authentication status
- Redirects to /login if not authenticated
- Checks role permissions
- Redirects to /dashboard if insufficient permissions

## API Integration

### API Client Configuration

The API client is configured to:

1. Include API version header: `X-API-Version: 1`
2. Send credentials with every request
3. Handle 401 responses by redirecting to login
4. Parse error responses consistently

### API Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /auth/me | Get current user |
| GET | /profiles | List profiles with filters |
| GET | /profiles/:id | Get single profile |
| GET | /profiles/search | Natural language search |
| POST | /profiles | Create profile (admin) |
| GET | /dashboard/metrics | Get dashboard statistics |
| POST | /auth/logout | Logout user |

### Response Format Handling

```typescript
interface PaginatedResponse<T> {
  status: string;
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  links: {
    self: string;
    next: string | null;
    prev: string | null;
  };
  data: T[];
}
```

### Error Handling

The API client intercepts errors and provides user-friendly messages:

```typescript
if (error.response?.status === 401) {
  // Redirect to login
  window.location.href = '/login';
}
```

## Role-Based Access Control

### User Roles

| Role | Permissions |
|------|-------------|
| admin | Full access: view, search, create, delete profiles |
| analyst | Read-only: view and search profiles only |

### Implementing RBAC in Components

```typescript
// Conditionally render admin buttons
const { hasRole } = useAuth();

{hasRole('admin') && (
  <button onClick={handleCreateProfile}>
    Create Profile
  </button>
)}
```

### Backend Enforcement

Role permissions are enforced on the backend. The frontend only hides UI elements for better UX, but API requests will return 403 Forbidden if permissions are insufficient.

## Security Features

### HTTP-Only Cookies

- Authentication tokens stored in HTTP-only cookies
- Not accessible via JavaScript
- Protects against XSS attacks
- Automatically sent with every request

### CSRF Protection (Ready for Backend Implementation)

The application is ready for CSRF protection:

1. Backend should generate CSRF tokens
2. Tokens should be included in responses
3. Frontend sends token in request headers for state-changing operations

### Secure Headers

The backend should implement:

- Content-Security-Policy
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Strict-Transport-Security

### Input Validation

- All user inputs are validated before submission
- Search queries are sanitized
- Filter parameters are type-checked

## Development Guidelines

### Code Style

- Use TypeScript for all components
- Define interfaces for all props
- Use functional components with hooks
- Follow ESLint rules
- Use meaningful variable names

### Component Structure

```typescript
// Imports
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

// Types
interface ComponentProps {
  title: string;
  onAction: () => void;
}

// Component
export function Component({ title, onAction }: ComponentProps) {
  // Hooks
  const { user } = useAuth();
  const [state, setState] = useState(null);
  
  // Handlers
  const handleClick = () => {
    onAction();
  };
  
  // Render
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={handleClick}>Action</button>
    </div>
  );
}
```

### State Management

- Use React Context for global state (authentication)
- Use local state for component-specific state
- Use custom hooks for reusable logic
- Avoid prop drilling

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow responsive design principles
- Use semantic HTML elements
- Maintain consistent spacing and colors

## Building for Production

### Build Optimization

```bash
# Create optimized production build
npm run build

# Output size analysis (add to package.json)
npm run build -- --report
```

### Build Output

The build generates:

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── vendor-[hash].js
```

### Performance Considerations

- Code splitting by route
- Lazy loading for pages (implement if needed)
- Image optimization for avatars
- Debounced search inputs to reduce API calls

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts to complete deployment
# Production URL will be displayed after deployment
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to Static Hosting (AWS S3, DigitalOcean Spaces)

```bash
# Build the project
npm run build

# Upload dist folder to your static hosting service
# Configure all routes to point to index.html
```

### Deployment Checklist

- [ ] Environment variables configured for production
- [ ] Backend URL points to production API
- [ ] CORS configured on backend
- [ ] SSL/TLS enabled (required for HTTP-only cookies)
- [ ] Health check endpoint accessible

## Troubleshooting

### Common Issues and Solutions

**Issue: Login redirect loop**
```
Problem: User keeps getting redirected back to login after authentication
Solution: Check that backend is setting cookies correctly and CORS is configured
```

**Issue: API requests failing with CORS error**
```
Problem: Cross-Origin Request Blocked
Solution: Ensure backend has CORS configured with:
  - Access-Control-Allow-Origin: your-frontend-url
  - Access-Control-Allow-Credentials: true
```

**Issue: HTTP-only cookies not being sent**
```
Problem: API requests don't include authentication cookies
Solution: Verify withCredentials: true is set in axios config
```

**Issue: Styling not applied**
```
Problem: Tailwind CSS classes not working
Solution: Rebuild Tailwind: npm run build:css (if separate command)
```

**Issue: TypeScript errors during build**
```
Problem: Type checking fails
Solution: Run npm run lint to see errors, fix type definitions
```

**Issue: Environment variables not loading**
```
Problem: process.env.VITE_ variables are undefined
Solution: Ensure variables start with VITE_ and restart dev server
```

### Debug Mode

Enable debug logging in development:

```typescript
// Add to api.ts for debugging
if (import.meta.env.DEV) {
  console.log('API Request:', config);
}
```

### Browser DevTools

- React DevTools for component inspection
- Network tab for API request debugging
- Application tab for cookie inspection
- Console for error messages

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| VITE_API_URL | Yes | http://localhost:3000/api | Backend API endpoint |
| VITE_BACKEND_URL | Yes | http://localhost:3000 | Backend base URL |

Important: All Vite environment variables must be prefixed with VITE_ to be exposed to the client.

## Backend Requirements

For the web portal to function correctly, the backend must implement:

### Authentication Endpoints

```
GET /auth/github
- Redirects to GitHub OAuth
- Sets state and code_challenge parameters

GET /auth/github/callback
- Exchanges code for tokens
- Sets HTTP-only cookies
- Redirects to frontend

GET /auth/me
- Returns current user from session cookie
- Requires authentication

POST /auth/logout
- Invalidates session
- Clears HTTP-only cookies
```

### API Endpoints with Headers

All API endpoints must accept:
- Header: `X-API-Version: 1`
- Cookie: Session cookie for authentication

### CORS Configuration

Backend must allow:
```
Access-Control-Allow-Origin: http://localhost:5173 (or frontend URL)
Access-Control-Allow-Credentials: true
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, X-API-Version
```

### Cookie Settings

Backend must set cookies with:
```
HttpOnly: true
Secure: true (in production)
SameSite: Lax (or None for cross-site)
MaxAge: 300 (5 minutes for refresh token)
```

## Grading Checklist

For the grader to verify the web portal meets Stage 3 requirements:

### Authentication (15 points)
- [ ] GitHub OAuth login works
- [ ] HTTP-only cookies used for session
- [ ] Protected routes redirect unauthenticated users
- [ ] Session persists across page reloads
- [ ] Logout clears session

### Pages (15 points)
- [ ] Login page with GitHub button
- [ ] Dashboard with metrics
- [ ] Profiles list with filters and pagination
- [ ] Profile detail view
- [ ] Search page with natural language search
- [ ] Account page showing user info

### Role-Based Access (part of auth points)
- [ ] Admin users see create profile button
- [ ] Analyst users don't see admin features
- [ ] API returns 403 for unauthorized actions

### API Integration (part of points)
- [ ] All requests include X-API-Version header
- [ ] Pagination links and metadata displayed
- [ ] Search endpoint integrated with debouncing
- [ ] Error states handled gracefully

### Security
- [ ] HTTP-only cookies implemented
- [ ] No tokens in localStorage
- [ ] CSRF ready (backend to implement)

### Responsive Design
- [ ] Mobile-friendly layout
- [ ] Navigation works on all screen sizes
- [ ] Tables/cards stack appropriately

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Verify backend is running and accessible
3. Check browser console for errors
4. Review network tab for API request details

## License

This project is part of the Insighta Labs+ platform. All rights reserved.

## Version

Version 1.0.0

## Quick Start Commands Reference

```bash
# Development
npm install          # Install dependencies
npm run dev          # Start dev server on http://localhost:5173

# Production
npm run build        # Create production build
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint

# Utility
npm audit            # Check for vulnerabilities
npm outdated         # Check for outdated packages
```