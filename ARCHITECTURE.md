# FORMFIT AI Architecture

## Overview

FORMFIT AI is a monorepo-based fitness application with a React frontend and Express backend. The architecture is designed for scalability, maintainability, and future growth.

## Monorepo Structure

The project uses pnpm workspaces to manage multiple packages:

```
formfit-ai/
├── artifacts/              # Applications
│   ├── formfit-ai/        # Frontend (React + Vite)
│   └── api-server/        # Backend (Express)
├── lib/                   # Shared libraries
│   ├── api-client-react/  # React API client
│   ├── api-spec/          # OpenAPI specifications
│   ├── api-zod/           # Zod validation schemas
│   └── db/                # Database utilities
└── scripts/               # Build and utility scripts
```

## Frontend Architecture

### Directory Structure

```
artifacts/formfit-ai/src/
├── components/            # React components
│   ├── ui/              # Base UI components (Radix UI)
│   ├── layout/          # Layout components
│   ├── dashboard/       # Dashboard-specific components
│   ├── workouts/       # Workout-related components
│   ├── exercises/      # Exercise-related components
│   ├── nutrition/      # Nutrition-related components
│   ├── progress/       # Progress tracking components
│   ├── anatomy/        # Anatomy/muscle components
│   └── ai-coach/       # AI coach components
├── pages/               # Page components
│   ├── landing/        # Landing page
│   ├── dashboard/      # Dashboard page
│   ├── assessment/     # Assessment page
│   ├── workouts/       # Workout pages
│   ├── exercises/      # Exercise pages
│   ├── nutrition/      # Nutrition pages
│   ├── progress/       # Progress pages
│   ├── anatomy/        # Anatomy pages
│   ├── ai-coach/       # AI coach pages
│   ├── profile/        # Profile page
│   └── settings/       # Settings page
├── services/            # API service layer
│   ├── api/           # API client configuration
│   ├── auth-service.ts
│   ├── user-service.ts
│   ├── exercise-service.ts
│   ├── workout-service.ts
│   ├── nutrition-service.ts
│   ├── progress-service.ts
│   ├── muscle-service.ts
│   ├── assessment-service.ts
│   └── ai-service.ts
├── stores/              # State management (Zustand)
│   ├── user-store.ts
│   ├── workout-store.ts
│   └── preferences-store.ts
├── types/               # TypeScript types
│   └── index.ts
├── constants/           # Application constants
│   └── navigation.ts
├── utils/               # Utility functions
│   ├── error-handler.ts
│   └── validation-schemas.ts
├── hooks/               # Custom React hooks
├── lib/                 # Library code
│   ├── formfit-data.ts # Legacy data (being phased out)
│   └── utils.ts
└── test/                # Test files
```

### Key Patterns

#### Service Layer Pattern
All API interactions go through service classes in the `services/` directory. This abstracts the API implementation and makes it easy to switch from mock data to real API calls.

```typescript
// Example: exercise-service.ts
class ExerciseService {
  async getExercises(): Promise<Exercise[]> {
    // TODO: Replace with actual API call
    return mockExercises;
  }
}
```

#### State Management
- **Server State**: TanStack Query for API data
- **Client State**: Zustand for UI state (user preferences, active workout, etc.)

#### Data Separation
- **Types**: Centralized in `types/index.ts`
- **Constants**: In `constants/` directory
- **Mock Data**: In `services/mock/` directory
- **UI Components**: Import from services, not directly from mock data

## Backend Architecture

### Directory Structure

```
artifacts/api-server/src/
├── routes/              # API route handlers
├── middlewares/         # Express middleware
├── lib/                 # Library code
│   └── logger.ts       # Logging configuration
├── app.ts              # Express app configuration
└── index.ts            # Entry point
```

### Key Features

- **Structured Logging**: Pino with request timing and error tracking
- **Error Handling**: Centralized error middleware
- **Security**: Sensitive data redaction in logs
- **Type Safety**: Full TypeScript coverage

## Database Architecture

Currently using Drizzle ORM with PostgreSQL. Database schema will be implemented in future phases.

## API Design

RESTful API design with future OpenAPI specification support. Endpoints will follow:

```
/api/auth/*         - Authentication
/api/user/*         - User management
/api/exercises/*    - Exercise data
/api/workouts/*     - Workout plans
/api/nutrition/*    - Nutrition data
/api/progress/*     - Progress tracking
/api/assessment/*   - User assessments
/api/ai/*           - AI coach features
```

## Future Architecture Roadmap

### Phase 2: Authentication & User Management
- JWT implementation
- User registration/login
- Profile management
- PostgreSQL schema

### Phase 3: Workout Generation
- Workout algorithm
- Personalized plans
- Progress tracking integration

### Phase 4: Nutrition Engine
- Meal planning
- Calorie tracking
- Macro management

### Phase 5: AI Integration
- AI coach
- Form analysis
- Personalized recommendations

### Phase 6: Computer Vision
- MediaPipe integration
- Exercise form detection
- Real-time feedback

### Phase 7: 3D Trainer
- Three.js integration
- 3D exercise demonstrations
- Interactive anatomy

## Security Considerations

- Environment variables for sensitive data
- API key management
- Input validation with Zod
- SQL injection prevention via Drizzle ORM
- CORS configuration
- Rate limiting (future)

## Performance Optimization

- Code splitting with React.lazy
- Image optimization (future)
- API response caching (future)
- Database query optimization (future)
- Bundle size monitoring (future)

## Monitoring & Observability

- Structured logging with Pino
- API request tracking
- Error tracking (future: Sentry)
- Performance monitoring (future)
- Analytics (future)
