# Performance Optimization Guide

Comprehensive guide for optimizing Generators4AI applications for maximum performance.

## Performance Goals

### Core Web Vitals

Target metrics for all applications:

- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **TTFB (Time to First Byte)**: < 600ms
- **FCP (First Contentful Paint)**: < 1.8s

## Code Splitting

### Dynamic Imports

Split large pages and components:

```typescript
// Lazy load route components
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AnalysisPage = lazy(() => import('./pages/AnalysisPage'));

// Use Suspense for loading states
<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/" element={<DashboardPage />} />
    <Route path="/analysis" element={<AnalysisPage />} />
  </Routes>
</Suspense>
```

### Library Chunking

Configure Vite for optimal chunking:

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'mui-vendor': ['@mui/material', '@emotion/react', '@emotion/styled'],
          'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
        },
      },
    },
  },
});
```

## Bundle Optimization

### Tree Shaking

Import only what you need:

```typescript
// Good: Named imports
import { Button, TextField } from '@mui/material';

// Bad: Barrel imports
import * as MUI from '@mui/material';

// Good: Specific lodash functions
import debounce from 'lodash/debounce';

// Bad: Entire lodash library
import _ from 'lodash';
```

### Bundle Analysis

Analyze bundle size:

```bash
# Build and analyze
npx nx build landing --analyze
npx nx build agents --analyze
npx nx build soul --analyze

# View bundle composition
npx vite-bundle-visualizer
```

### Remove Dead Code

```bash
# Find unused exports
npx depcheck

# Remove unused dependencies
npm prune
```

## Asset Optimization

### Image Optimization

```typescript
// Use WebP format with fallbacks
<picture>
  <source srcSet="/images/hero.webp" type="image/webp" />
  <source srcSet="/images/hero.jpg" type="image/jpeg" />
  <img src="/images/hero.jpg" alt="Hero image" loading="lazy" />
</picture>

// Lazy load images
<img src="/image.jpg" loading="lazy" alt="Description" />
```

### Font Optimization

```css
/* Preload critical fonts */
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />

/* Use font-display: swap */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter.woff2') format('woff2');
  font-display: swap;
}
```

## Caching Strategies

### Browser Caching

Configure in `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/(.*).(js|css)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### Service Worker (Optional)

```typescript
// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
```

## React Optimization

### Memoization

```typescript
// Memoize expensive components
const ExpensiveComponent = memo(({ data }) => {
  return <div>{/* Render data */}</div>;
});

// Memoize callbacks
const handleClick = useCallback(() => {
  // Handle click
}, [dependencies]);

// Memoize computed values
const filteredData = useMemo(() => {
  return data.filter(item => item.active);
}, [data]);
```

### Virtual Lists

For long lists, use virtualization:

```typescript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length}
  itemSize={50}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>{items[index]}</div>
  )}
</FixedSizeList>
```

### Debouncing & Throttling

```typescript
// Debounce search input
const debouncedSearch = useMemo(
  () => debounce((value) => {
    searchAPI(value);
  }, 300),
  []
);

// Throttle scroll handler
const throttledScroll = useMemo(
  () => throttle(() => {
    handleScroll();
  }, 100),
  []
);
```

## State Management

### Redux Performance

```typescript
// Use memoized selectors
import { createSelector } from '@reduxjs/toolkit';

const selectFilteredItems = createSelector(
  [(state) => state.items, (state) => state.filter],
  (items, filter) => items.filter(item => item.type === filter)
);

// Normalize state shape
{
  entities: {
    byId: { '1': {...}, '2': {...} },
    allIds: ['1', '2']
  }
}
```

## API Optimization

### Request Batching

```typescript
// Batch multiple requests
const [repos, analyses, profile] = await Promise.all([
  fetchRepositories(),
  fetchAnalyses(),
  fetchProfile(),
]);
```

### Request Caching

```typescript
// Cache API responses
const cache = new Map();

async function fetchWithCache(key, fetcher) {
  if (cache.has(key)) {
    return cache.get(key);
  }
  
  const data = await fetcher();
  cache.set(key, data);
  return data;
}
```

### Pagination

```typescript
// Implement cursor-based pagination
const { data, nextCursor } = await fetchAnalyses({
  limit: 20,
  cursor: currentCursor,
});
```

## Build Configuration

### Production Build

```json
{
  "scripts": {
    "build": "nx run-many --target=build --all --configuration=production",
    "build:analyze": "nx build landing --analyze"
  }
}
```

### Environment-Specific Optimization

```typescript
// vite.config.ts
export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  
  return {
    build: {
      minify: isProduction ? 'terser' : false,
      sourcemap: !isProduction,
      cssCodeSplit: true,
      chunkSizeWarningLimit: 1000,
    },
  };
});
```

## Monitoring

### Performance Monitoring

```typescript
// Add performance marks
performance.mark('analysis-start');
await performAnalysis();
performance.mark('analysis-end');

performance.measure('analysis-duration', 'analysis-start', 'analysis-end');

const measure = performance.getEntriesByName('analysis-duration')[0];
console.log(`Analysis took ${measure.duration}ms`);
```

### Web Vitals Reporting

```typescript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to analytics service
  console.log(metric);
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

## Vercel Optimization

### Edge Functions

Use Edge Functions for API routes:

```typescript
// api/hello.ts
export const config = {
  runtime: 'edge',
};

export default async function handler(req: Request) {
  return new Response('Hello from the edge!');
}
```

### ISR (Incremental Static Regeneration)

For landing pages:

```typescript
export const revalidate = 3600; // Revalidate every hour
```

## Performance Checklist

- [ ] Code splitting implemented
- [ ] Bundle size analyzed and optimized
- [ ] Images optimized and lazy loaded
- [ ] Fonts preloaded and optimized
- [ ] React components memoized
- [ ] Long lists virtualized
- [ ] API requests optimized
- [ ] Caching strategies implemented
- [ ] Production build minified
- [ ] Source maps disabled in production
- [ ] Performance monitoring configured
- [ ] Core Web Vitals measured
- [ ] Lighthouse score > 90

## Tools

- **Bundle Analysis**: webpack-bundle-analyzer, vite-bundle-visualizer
- **Performance Auditing**: Lighthouse, WebPageTest
- **Monitoring**: Vercel Analytics, Google Analytics
- **Profiling**: React DevTools Profiler, Chrome DevTools

## Best Practices

1. **Lazy load** non-critical resources
2. **Prefetch** likely next pages
3. **Preload** critical resources
4. **Minimize** JavaScript bundle size
5. **Optimize** images and fonts
6. **Cache** aggressively
7. **Monitor** continuously
8. **Test** on real devices

## Continuous Improvement

Regular performance audits:
- Weekly: Automated Lighthouse CI checks
- Monthly: Manual performance review
- Quarterly: Comprehensive optimization sprint

For more information, consult web.dev/vitals and Vercel documentation.
