# Sentry Integration Guide

Comprehensive guide for integrating Sentry error tracking across all Generators4AI applications.

## Overview

Sentry provides real-time error tracking, performance monitoring, and crash reporting for all three applications:
- Landing page
- Agents SPA
- Soul SPA

## Setup

### 1. Create Sentry Projects

1. Sign up at [sentry.io](https://sentry.io)
2. Create three projects:
   - `generators4ai-landing`
   - `generators4ai-agents`
   - `generators4ai-soul`
3. Note the DSN (Data Source Name) for each project

### 2. Configure Environment Variables

Add Sentry DSN to environment files:

```env
# apps/landing/.env
VITE_SENTRY_DSN=https://your-key@sentry.io/landing-project-id

# apps/agents/.env
VITE_SENTRY_DSN=https://your-key@sentry.io/agents-project-id

# apps/soul/.env
VITE_SENTRY_DSN=https://your-key@sentry.io/soul-project-id
```

### 3. Initialize Sentry in Applications

#### Landing App

```typescript
// apps/landing/src/main.tsx
import * as Sentry from '@sentry/react';

if (import.meta.env.PROD) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration({
        maskAllText: false,
        blockAllMedia: false,
      }),
    ],
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  });
}

root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

#### Agents App

```typescript
// apps/agents/src/main.tsx
import * as Sentry from '@sentry/react';

if (import.meta.env.PROD) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.reactRouterV6BrowserTracingIntegration({
        useEffect: React.useEffect,
      }),
      Sentry.replayIntegration(),
    ],
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  });
}

// Wrap App with Sentry ErrorBoundary
root.render(
  <StrictMode>
    <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Sentry.ErrorBoundary>
  </StrictMode>
);
```

#### Soul App

Same configuration as Agents app.

### 4. Error Boundary Component

Create error fallback component:

```typescript
// ErrorFallback.tsx
export const ErrorFallback = ({ error }: { error?: Error }) => {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" p={4}>
      <Typography variant="h4" gutterBottom>
        Something went wrong
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={2}>
        We've been notified and are working on a fix.
      </Typography>
      <Button variant="primary" onClick={() => window.location.reload()}>
        Reload Page
      </Button>
    </Box>
  );
};
```

## Features

### Error Tracking

Automatically capture and report errors:

```typescript
try {
  await performAnalysis();
} catch (error) {
  Sentry.captureException(error, {
    tags: {
      component: 'AnalysisPage',
      operation: 'performAnalysis',
    },
    extra: {
      userId: user.id,
      analysisType: 'repository',
    },
  });
  throw error;
}
```

### Performance Monitoring

Track performance metrics:

```typescript
const transaction = Sentry.startTransaction({
  name: 'Repository Analysis',
  op: 'analysis',
});

try {
  await analyzeRepository();
  transaction.setStatus('ok');
} catch (error) {
  transaction.setStatus('internal_error');
  throw error;
} finally {
  transaction.finish();
}
```

### User Context

Associate errors with users:

```typescript
Sentry.setUser({
  id: user.id,
  email: user.email,
  username: user.user_metadata?.full_name,
});
```

### Custom Tags

Add contextual information:

```typescript
Sentry.setTag('feature', 'repository-analysis');
Sentry.setContext('analysis', {
  repositoryId: repo.id,
  platform: 'github',
  filesCount: files.length,
});
```

### Breadcrumbs

Track user actions leading to errors:

```typescript
Sentry.addBreadcrumb({
  category: 'auth',
  message: 'User signed in',
  level: 'info',
});

Sentry.addBreadcrumb({
  category: 'analysis',
  message: 'Started repository analysis',
  level: 'info',
  data: {
    repositoryId: repo.id,
  },
});
```

### Session Replay

Enable session replay for error diagnosis:

```typescript
// Already configured in init()
Sentry.replayIntegration({
  maskAllText: false, // Mask sensitive text
  blockAllMedia: false, // Block media elements
})
```

## Configuration

### Source Maps

Configure Vite to upload source maps:

```typescript
// vite.config.ts
import { sentryVitePlugin } from '@sentry/vite-plugin';

export default defineConfig({
  build: {
    sourcemap: true,
  },
  plugins: [
    sentryVitePlugin({
      org: 'your-org',
      project: 'generators4ai-landing',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
});
```

### Release Tracking

Track releases with versions:

```typescript
Sentry.init({
  dsn: '...',
  release: `generators4ai-landing@${import.meta.env.VITE_APP_VERSION}`,
});
```

### Environment Configuration

Different configs per environment:

```typescript
const sentryConfig = {
  development: {
    enabled: false,
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0,
  },
  staging: {
    enabled: true,
    tracesSampleRate: 0.5,
    replaysSessionSampleRate: 0.1,
  },
  production: {
    enabled: true,
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0.01,
    replaysOnErrorSampleRate: 1.0,
  },
};
```

## Best Practices

### 1. Filter Sensitive Data

```typescript
Sentry.init({
  beforeSend(event, hint) {
    // Remove sensitive data
    if (event.request) {
      delete event.request.cookies;
      delete event.request.headers.Authorization;
    }
    return event;
  },
});
```

### 2. Sample Rates

Adjust based on traffic:

- Development: 100% traces, 0% replays
- Staging: 50% traces, 10% replays
- Production: 10% traces, 1% replays, 100% error replays

### 3. Ignore Errors

Filter out known/expected errors:

```typescript
Sentry.init({
  ignoreErrors: [
    'ResizeObserver loop limit exceeded',
    'Non-Error promise rejection captured',
  ],
  denyUrls: [
    /extensions\//i,
    /^chrome:\/\//i,
  ],
});
```

### 4. Environment Tags

Always set environment:

```typescript
Sentry.setTag('environment', import.meta.env.MODE);
Sentry.setTag('version', import.meta.env.VITE_APP_VERSION);
```

## Monitoring

### Dashboards

Create custom dashboards for:
- Error rate by feature
- Performance by page
- User impact analysis
- Release health

### Alerts

Configure alerts for:
- Error spikes
- Performance degradation
- Critical errors
- New error types

### Integration with Slack/Email

1. Go to Settings > Integrations
2. Add Slack or email integration
3. Configure alert rules
4. Set notification preferences

## Troubleshooting

### Source Maps Not Uploading

```bash
# Check auth token
echo $SENTRY_AUTH_TOKEN

# Manual upload
sentry-cli releases files <release> upload-sourcemaps ./dist
```

### Events Not Appearing

1. Check DSN configuration
2. Verify environment
3. Check sample rates
4. Review beforeSend filters

### High Event Volume

1. Reduce sample rates
2. Add more ignore rules
3. Filter bot traffic
4. Implement rate limiting

## Performance Impact

Sentry has minimal performance impact:
- < 1% CPU overhead
- < 10ms initialization time
- Async error reporting
- Efficient replay compression

## Cost Management

Optimize Sentry costs:
- Use appropriate sample rates
- Filter unnecessary errors
- Implement data scrubbing
- Archive old issues
- Use quota management

## Security

- Never expose auth tokens
- Scrub PII from events
- Use HTTPS for DSN
- Implement data residency controls
- Review access permissions regularly

## Resources

- [Sentry Docs](https://docs.sentry.io/)
- [React Integration](https://docs.sentry.io/platforms/javascript/guides/react/)
- [Vite Plugin](https://docs.sentry.io/platforms/javascript/guides/vite/)
- [Best Practices](https://docs.sentry.io/product/best-practices/)

## Support

For Sentry-related issues:
- Sentry Documentation
- Community Forum
- Support Email: support@sentry.io
