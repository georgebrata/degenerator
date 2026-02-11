# Generators4AI

> Transform your code and social presence into powerful AI agent instructions

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Nx](https://img.shields.io/badge/Built%20with-Nx-143055?logo=nx)](https://nx.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18+-blue?logo=react)](https://reactjs.org/)

## Overview

Generators4AI is a comprehensive platform for analyzing codebases and social media presence to generate AI-ready instruction documents. Built as an Nx monorepo, it consists of three main applications:

- **Landing**: Marketing website showcasing features and pricing
- **Agents**: Repository analysis tool generating `agents.md` files
- **Soul**: Social media analysis tool generating `soul.md` files

## Features

### Agents Generator
- 🔍 Analyze GitHub and GitLab repositories
- 🎯 Extract coding patterns, naming conventions, and architecture
- 📝 Generate comprehensive `agents.md` documents
- 💾 Export and share analysis results

### Soul Generator
- 🌐 Connect Twitter, LinkedIn, and Instagram accounts
- 🧠 Analyze personality traits and communication patterns
- ✍️ Generate personalized `soul.md` documents
- 🔒 GDPR-compliant data management

### Shared Features
- 🔐 Secure OAuth authentication
- 🎨 Beautiful, accessible UI (WCAG 2.1 AAA)
- 🚀 Optimized performance (Lighthouse 90+)
- 📱 Fully responsive design
- 🌍 Internationalization ready
- 📊 Real-time analysis progress tracking

## Tech Stack

### Frontend
- **React 18**: UI library
- **TypeScript 5**: Type safety
- **Material-UI v5**: Component library
- **Redux Toolkit**: State management
- **React Router DOM 6**: Navigation
- **Vite 5**: Build tool
- **i18next**: Internationalization

### Backend & Services
- **Supabase**: Authentication, database, storage
- **Google Gemini API**: AI analysis
- **GitHub/GitLab APIs**: Repository access
- **Twitter/LinkedIn/Instagram APIs**: Social media data

### Development
- **Nx**: Monorepo management
- **Vitest**: Unit testing
- **Playwright**: E2E testing
- **Storybook 8**: Component documentation
- **ESLint & Prettier**: Code quality
- **Husky**: Git hooks

### Deployment
- **Vercel**: Hosting platform
- **Vercel Analytics**: Performance monitoring
- **Sentry**: Error tracking

## Project Structure

```
generators4ai/
├── apps/
│   ├── landing/          # Marketing website
│   ├── agents/           # Repository analysis SPA
│   └── soul/             # Social media analysis SPA
├── libs/
│   ├── theme/            # Shared MUI theme
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── validators/       # Form validation schemas
│   ├── i18n/             # Internationalization config
│   ├── services/         # API service classes
│   └── ui/               # Shared UI components
│       ├── atoms/        # Basic components
│       ├── molecules/    # Composed components
│       └── organisms/    # Complex components
├── docs/                 # Documentation
├── supabase/             # Database migrations
└── .storybook/           # Storybook configuration
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+
- Supabase account
- Google Gemini API key
- OAuth credentials (GitHub, GitLab, Twitter, LinkedIn, Instagram)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/generators4ai.git
cd generators4ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Copy example environment files
cp apps/landing/.env.example apps/landing/.env
cp apps/agents/.env.example apps/agents/.env
cp apps/soul/.env.example apps/soul/.env

# Edit .env files with your credentials
```

4. Set up Supabase:
- Follow instructions in `docs/SUPABASE_SETUP.md`
- Apply database migrations
- Configure OAuth providers
- Set up storage buckets

### Development

Run all applications:
```bash
npm run dev
```

Run specific application:
```bash
# Landing page (http://localhost:4200)
npx nx serve landing

# Agents app (http://localhost:4201)
npx nx serve agents

# Soul app (http://localhost:4202)
npx nx serve soul
```

### Building

Build all applications:
```bash
npm run build
```

Build specific application:
```bash
npx nx build landing
npx nx build agents
npx nx build soul
```

### Testing

Run all tests:
```bash
npm test
```

Run specific tests:
```bash
# Unit tests
npx nx test utils
npx nx test ui

# E2E tests
npx nx e2e agents-e2e
```

### Storybook

Launch Storybook:
```bash
npm run storybook
```

Build Storybook:
```bash
npm run build-storybook
```

## Deployment

Detailed deployment instructions are available in `docs/DEPLOYMENT.md`.

### Quick Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy each application:
```bash
cd apps/landing && vercel --prod
cd apps/agents && vercel --prod
cd apps/soul && vercel --prod
```

3. Configure environment variables in Vercel dashboard

4. Update OAuth redirect URLs

## Documentation

Comprehensive documentation is available in the `docs/` directory:

- [Services Setup](docs/SERVICES_SETUP.md) - External services configuration
- [Supabase Setup](docs/SUPABASE_SETUP.md) - Database and authentication setup
- [Deployment Guide](docs/DEPLOYMENT.md) - Vercel deployment instructions
- [Accessibility](docs/ACCESSIBILITY.md) - WCAG 2.1 AAA compliance guide
- [Performance](docs/PERFORMANCE.md) - Optimization strategies

## Architecture

### Frontend Architecture

- **Atomic Design**: UI components organized hierarchically
- **Feature-Based**: Code organized by feature, not file type
- **Shared Libraries**: Reusable code across applications
- **Type Safety**: Strict TypeScript throughout

### State Management

- **Redux Toolkit**: Global state management
- **React Hooks**: Local component state
- **Context API**: Theme and i18n providers

### API Integration

- **Service Layer**: Encapsulated API logic
- **Type Definitions**: Shared types for API contracts
- **Error Handling**: Centralized error management
- **Caching**: Redux-based response caching

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Standards

- Follow TypeScript best practices
- Write unit tests for new features
- Update documentation as needed
- Follow existing code style (enforced by ESLint/Prettier)
- Ensure accessibility compliance

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Nx](https://nx.dev) for the amazing monorepo tooling
- [Material-UI](https://mui.com) for the component library
- [Supabase](https://supabase.com) for the backend infrastructure
- [Vercel](https://vercel.com) for hosting
- [Google Gemini](https://ai.google.dev) for AI capabilities

## Support

- **Documentation**: `docs/` directory
- **Issues**: [GitHub Issues](https://github.com/yourusername/generators4ai/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/generators4ai/discussions)
- **Email**: support@generators4ai.com

## Roadmap

- [x] MVP release with Agents and Soul generators
- [x] OAuth integration for major platforms
- [x] Supabase database and storage
- [x] Comprehensive documentation
- [ ] Multi-language support
- [ ] Advanced AI model options
- [ ] Team collaboration features
- [ ] API for third-party integrations
- [ ] Mobile applications
- [ ] Browser extensions

## Performance

All applications achieve high Lighthouse scores:

- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Security

- OAuth 2.0 authentication
- Row Level Security (RLS) in Supabase
- HTTPS everywhere
- Regular dependency updates
- Security headers configured
- GDPR compliance

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Related Projects

- [Supabase](https://github.com/supabase/supabase)
- [Nx](https://github.com/nrwl/nx)
- [Material-UI](https://github.com/mui/material-ui)

---

Made with ❤️ by the Generators4AI team
