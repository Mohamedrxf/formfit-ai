# FORMFIT AI

A modern fitness application built with React, TypeScript, and Express.

## 🚀 Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Wouter** - Routing
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **Radix UI** - Component library
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Zod** - Validation

### Backend
- **Express** - Web framework
- **TypeScript** - Type safety
- **Pino** - Logging
- **Drizzle ORM** - Database ORM
- **PostgreSQL** - Database

## 📦 Installation

### Prerequisites
- Node.js 18+
- pnpm

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Mohamedrxf/formfit-ai.git
cd formfit-ai
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp artifacts/formfit-ai/.env.example artifacts/formfit-ai/.env.local
```

4. Start development servers:
```bash
# Frontend
pnpm --filter @workspace/formfit-ai dev

# Backend (from artifacts/api-server)
pnpm dev
```

## 🛠️ Development

### Available Scripts

#### Root Level
- `pnpm build` - Build all packages
- `pnpm typecheck` - Type check all packages
- `pnpm lint` - Lint all packages
- `pnpm format` - Format all packages
- `pnpm format:check` - Check formatting
- `pnpm test` - Run all tests

#### Frontend (artifacts/formfit-ai)
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm serve` - Preview production build
- `pnpm typecheck` - Type check
- `pnpm lint` - Lint
- `pnpm format` - Format
- `pnpm test` - Run tests

#### Backend (artifacts/api-server)
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server

## 📁 Project Structure

```
formfit-ai/
├── artifacts/
│   ├── formfit-ai/          # Frontend application
│   │   ├── src/
│   │   │   ├── components/  # React components
│   │   │   ├── pages/       # Page components
│   │   │   ├── services/    # API services
│   │   │   ├── stores/      # Zustand stores
│   │   │   ├── types/       # TypeScript types
│   │   │   ├── constants/   # Constants
│   │   │   ├── utils/       # Utilities
│   │   │   └── lib/         # Library code
│   │   └── package.json
│   └── api-server/          # Backend API
│       ├── src/
│       │   ├── routes/      # API routes
│       │   ├── middlewares/ # Express middleware
│       │   └── lib/         # Library code
│       └── package.json
├── lib/                     # Shared libraries
│   ├── api-client-react/    # API client
│   ├── api-spec/            # API specifications
│   ├── api-zod/             # Zod schemas
│   └── db/                  # Database utilities
└── package.json
```

## 🔧 Environment Variables

See `artifacts/formfit-ai/.env.example` for required environment variables.

## 🧪 Testing

Run tests with:
```bash
pnpm test
```

## 📝 Architecture

For detailed architecture documentation, see [ARCHITECTURE.md](ARCHITECTURE.md).

## 🤝 Contributing

For contribution guidelines, see [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

MIT
