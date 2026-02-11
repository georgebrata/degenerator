# Deployment Guide

Complete guide for deploying Generators4AI applications to Vercel.

## Prerequisites

- Vercel account (sign up at https://vercel.com)
- Vercel CLI installed: `npm install -g vercel`
- Completed Supabase setup
- Environment variables ready

## Project Structure

The monorepo contains three applications:
- **landing**: Static marketing site (`apps/landing`)
- **agents**: Repository analysis SPA (`apps/agents`)
- **soul**: Social media analysis SPA (`apps/soul`)

Each app is deployed as a separate Vercel project.

## 1. Initial Setup

### Install Vercel CLI

```bash
npm install -g vercel
```

### Login to Vercel

```bash
vercel login
```

## 2. Deploy Landing App

### Navigate to Landing Directory

```bash
cd apps/landing
```

### Deploy to Production

```bash
vercel --prod
```

### Configure Project

1. Select "Create new project"
2. Project name: `generators4ai-landing`
3. Framework: Vite (auto-detected)
4. Root directory: `apps/landing`
5. Build command: `cd ../.. && npx nx build landing --prod`
6. Output directory: `../../dist/apps/landing`

### Domain Configuration

1. Go to Vercel dashboard
2. Select `generators4ai-landing` project
3. Go to Settings > Domains
4. Add custom domain (e.g., `generators4ai.com`)
5. Add `www` subdomain if needed

## 3. Deploy Agents App

### Navigate to Agents Directory

```bash
cd apps/agents
```

### Set Environment Variables

Before deploying, add environment variables in Vercel dashboard:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_GEMINI_API_KEY=your_gemini_key
```

### Deploy to Production

```bash
vercel --prod
```

### Configure Project

1. Project name: `generators4ai-agents`
2. Root directory: `apps/agents`
3. Build command: `cd ../.. && npx nx build agents --prod`
4. Output directory: `../../dist/apps/agents`

### Domain Configuration

Add subdomain: `agents.generators4ai.com`

## 4. Deploy Soul App

### Navigate to Soul Directory

```bash
cd apps/soul
```

### Set Environment Variables

Same as Agents app:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_GEMINI_API_KEY=your_gemini_key
```

### Deploy to Production

```bash
vercel --prod
```

### Configure Project

1. Project name: `generators4ai-soul`
2. Root directory: `apps/soul`
3. Build command: `cd ../.. && npx nx build soul --prod`
4. Output directory: `../../dist/apps/soul`

### Domain Configuration

Add subdomain: `soul.generators4ai.com`

## 5. Environment Variables Setup

### Vercel Dashboard Method

1. Go to project settings
2. Navigate to Environment Variables
3. Add each variable with appropriate scope:
   - Production
   - Preview
   - Development

### Vercel CLI Method

```bash
# Set production variables
vercel env add VITE_SUPABASE_URL production
vercel env add VITE_SUPABASE_ANON_KEY production
vercel env add VITE_GEMINI_API_KEY production

# Set preview variables
vercel env add VITE_SUPABASE_URL preview
vercel env add VITE_SUPABASE_ANON_KEY preview
vercel env add VITE_GEMINI_API_KEY preview
```

## 6. Update OAuth Redirect URLs

After deployment, update OAuth redirect URLs in:

### Supabase Dashboard

1. Go to Authentication > URL Configuration
2. Add production URLs:
   - `https://agents.generators4ai.com/auth/callback`
   - `https://soul.generators4ai.com/auth/callback`

### GitHub OAuth App

Add callback URL: `https://your-project.supabase.co/auth/v1/callback`

### GitLab OAuth App

Add redirect URI: `https://your-project.supabase.co/auth/v1/callback`

### Twitter Developer Portal

Add callback URL: `https://your-project.supabase.co/auth/v1/callback`

### LinkedIn Developer Portal

Add OAuth 2.0 redirect URL: `https://your-project.supabase.co/auth/v1/callback`

### Meta Developer Portal

Add OAuth redirect URI: `https://your-project.supabase.co/auth/v1/callback`

## 7. Configure Build & Deploy Settings

### Nx Cloud (Optional)

For faster builds with caching:

```bash
npx nx connect-to-nx-cloud
```

### Build Configuration

Ensure `vercel.json` files are properly configured for each app:

- Landing: `apps/landing/vercel.json`
- Agents: `apps/agents/vercel.json`
- Soul: `apps/soul/vercel.json`

### Deploy Hooks

Set up deploy hooks for automated deployments:

1. Go to Settings > Git
2. Connect GitHub repository
3. Configure branch deployments:
   - `main` → Production
   - `develop` → Preview
   - Pull requests → Preview

## 8. Performance Optimization

### Enable Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to app entry points:

```typescript
import { Analytics } from '@vercel/analytics/react';

// In your root component
<Analytics />
```

### Enable Speed Insights

```bash
npm install @vercel/speed-insights
```

```typescript
import { SpeedInsights } from '@vercel/speed-insights/react';

<SpeedInsights />
```

### Compression

Vercel automatically enables:
- Gzip compression
- Brotli compression
- Smart CDN caching

### Image Optimization

For static images, use Vercel Image Optimization:

```json
{
  "images": {
    "domains": ["your-image-domain.com"],
    "formats": ["image/avif", "image/webp"]
  }
}
```

## 9. Monitoring & Logging

### Enable Vercel Monitoring

1. Go to project settings
2. Navigate to Monitoring
3. Enable:
   - Real User Monitoring (RUM)
   - Error tracking
   - Performance metrics

### Log Drains (Optional)

Configure log streaming to external services:

```bash
vercel integration add datadog
# or
vercel integration add logtail
```

## 10. Security Configuration

### Environment Variable Best Practices

- Never expose secret keys in frontend code
- Use `VITE_` prefix only for public variables
- Rotate keys regularly
- Use different keys for production/preview

### Content Security Policy

Add CSP headers in `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
        }
      ]
    }
  ]
}
```

## 11. Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

### Vercel Git Integration

Automatic deployments on push:
- Push to `main` → Production deployment
- Push to other branches → Preview deployment
- Pull requests → Preview deployment with comments

## 12. Rollback Strategy

### Quick Rollback

```bash
# List deployments
vercel list

# Rollback to specific deployment
vercel rollback [deployment-url]
```

### Via Dashboard

1. Go to Deployments tab
2. Find successful deployment
3. Click "Promote to Production"

## 13. Custom Domain Setup

### Add Custom Domain

1. Go to Settings > Domains
2. Add domain: `generators4ai.com`
3. Configure DNS:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### SSL Certificates

Vercel automatically provisions and renews SSL certificates.

## 14. Testing Deployments

### Preview Deployments

Every PR and branch push creates a preview:
- Unique URL per deployment
- Full production environment
- Test before merging

### Preview URL Format

```
https://generators4ai-[app]-[git-branch]-[team].vercel.app
```

## 15. Post-Deployment Checklist

- [ ] All three apps deployed successfully
- [ ] Environment variables configured
- [ ] OAuth redirect URLs updated
- [ ] Custom domains configured
- [ ] SSL certificates active
- [ ] Analytics enabled
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Test all critical user flows
- [ ] Verify API integrations
- [ ] Check mobile responsiveness
- [ ] Test authentication flows
- [ ] Validate SEO meta tags
- [ ] Confirm email functionality

## 16. Troubleshooting

### Build Failures

**Issue**: Build fails due to missing dependencies
```bash
# Solution: Ensure all dependencies are in package.json
npm install --save [missing-package]
```

**Issue**: Build timeout
```bash
# Solution: Enable Nx Cloud for caching
npx nx connect-to-nx-cloud
```

### Runtime Errors

**Issue**: Environment variables not loading
- Check variable names start with `VITE_`
- Verify variables are set in Vercel dashboard
- Redeploy after adding variables

**Issue**: OAuth redirect fails
- Verify redirect URLs match exactly
- Check environment (production vs preview)
- Confirm Supabase project settings

### Performance Issues

**Issue**: Slow initial load
- Enable code splitting
- Optimize bundle size
- Use Vercel Analytics to identify bottlenecks

## Support Resources

- Vercel Documentation: https://vercel.com/docs
- Vercel Support: support@vercel.com
- Community Discord: https://vercel.com/discord
- Status Page: https://vercel-status.com

## Cost Optimization

### Free Tier Limits

- 100 GB bandwidth/month
- Serverless function executions: 100 GB-hours
- Edge middleware invocations: 1M/month

### Pro Tier Benefits

- 1 TB bandwidth
- Advanced analytics
- Team collaboration
- Priority support

## Maintenance

### Regular Tasks

- Monitor error rates
- Review performance metrics
- Update dependencies monthly
- Rotate API keys quarterly
- Review and optimize bundle sizes
- Test backup/restore procedures

### Emergency Procedures

1. **Service Outage**: Check Vercel status page
2. **Critical Bug**: Rollback to last known good deployment
3. **Security Issue**: Rotate compromised keys immediately
4. **DDoS Attack**: Contact Vercel support

## Next Steps

After successful deployment:
1. Set up monitoring dashboards
2. Configure alerting rules
3. Document operational procedures
4. Train team on deployment process
5. Establish rollback procedures
6. Plan for scaling as traffic grows
