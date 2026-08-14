# Contributing to FORMFIT AI

Thank you for your interest in contributing to FORMFIT AI! This document provides guidelines and instructions for contributing to the project.

## Development Workflow

### Setting Up

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/formfit-ai.git
cd formfit-ai
```

3. Install dependencies:
```bash
pnpm install
```

4. Create a feature branch:
```bash
git checkout -b feature/your-feature-name
```

### Making Changes

1. Make your changes following the project structure
2. Ensure your code follows the existing patterns
3. Add tests for new functionality
4. Update documentation if needed

### Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Use the service layer pattern for API calls
- Keep components focused and reusable
- Add comments for complex logic

### Testing

Run tests before committing:
```bash
pnpm test
```

### Type Checking

Ensure TypeScript passes:
```bash
pnpm typecheck
```

### Linting

Check for linting errors:
```bash
pnpm lint
```

Format code:
```bash
pnpm format
```

### Committing

Use conventional commit messages:
```
feat: add new feature
fix: fix bug
docs: update documentation
refactor: refactor code
test: add tests
chore: update dependencies
```

Example:
```bash
git commit -m "feat: add exercise filtering service"
```

### Pull Requests

1. Push your branch:
```bash
git push origin feature/your-feature-name
```

2. Create a pull request on GitHub
3. Describe your changes clearly
4. Link related issues
5. Wait for review

## Project Structure Guidelines

### Frontend

- **Components**: Place in appropriate `components/` subdirectory
- **Pages**: Place in corresponding `pages/` subdirectory
- **Services**: Create service classes in `services/` for API calls
- **Types**: Add domain types to `types/index.ts`
- **Constants**: Add to `constants/` directory
- **Utils**: Add reusable utilities to `utils/` directory

### Backend

- **Routes**: Add to `routes/` directory
- **Middleware**: Add to `middlewares/` directory
- **Lib**: Shared utilities in `lib/` directory

## Code Review Process

1. All PRs must pass CI checks
2. At least one approval required
3. Address review comments
4. Keep PRs focused and reasonably sized

## Questions?

Feel free to open an issue for questions or discussions.
