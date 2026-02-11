# Supabase Setup Guide

This guide provides step-by-step instructions for setting up Supabase for the Generators4AI project.

## Prerequisites

- Supabase account (sign up at https://supabase.com)
- Project created in Supabase dashboard

## 1. Database Migrations

### Apply Initial Schema

1. Navigate to the SQL Editor in your Supabase dashboard
2. Copy the contents of `supabase/migrations/20240115000000_initial_schema.sql`
3. Paste into the SQL Editor and execute

This will create:
- `profiles` table with RLS policies
- `connected_accounts` table with RLS policies
- `repositories` table with RLS policies
- `analyses` table with RLS policies
- `social_posts` table with RLS policies
- Automatic profile creation trigger
- Timestamp update triggers

### Verify RLS Policies

Run this query to verify all tables have RLS enabled:

```sql
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
```

All tables should show `rowsecurity = true`.

## 2. OAuth Provider Configuration

### GitHub OAuth

1. Go to Settings > Authentication > Providers
2. Enable GitHub provider
3. Enter your GitHub OAuth App credentials:
   - **Client ID**: From GitHub OAuth App
   - **Client Secret**: From GitHub OAuth App
4. Add redirect URLs:
   - `https://your-project.supabase.co/auth/v1/callback`
   - Add your local and production URLs

### GitLab OAuth

1. Enable GitLab provider in the same section
2. Enter your GitLab OAuth App credentials:
   - **Client ID**: From GitLab OAuth App
   - **Client Secret**: From GitLab OAuth App
3. Configure redirect URLs

### Twitter/X OAuth

1. Enable Twitter provider
2. Enter credentials from Twitter Developer Portal:
   - **API Key**: Your Twitter API Key
   - **API Secret**: Your Twitter API Secret
3. Configure callback URLs

### LinkedIn OAuth

1. Enable LinkedIn provider
2. Enter credentials from LinkedIn Developer Portal:
   - **Client ID**: LinkedIn Client ID
   - **Client Secret**: LinkedIn Client Secret
3. Configure OAuth 2.0 redirect URLs

### Instagram/Meta OAuth

1. Enable Facebook/Meta provider (Instagram uses Meta OAuth)
2. Enter credentials from Meta Developer Portal:
   - **App ID**: Meta App ID
   - **App Secret**: Meta App Secret
3. Configure Instagram Basic Display API permissions

## 3. Storage Buckets Setup

### Create Analyses Files Bucket

1. Navigate to Storage in Supabase dashboard
2. Click "New bucket"
3. Configure the bucket:
   - **Name**: `analyses-files`
   - **Public**: Unchecked (private bucket)
   - **File size limit**: 10 MB
   - **Allowed MIME types**: `text/markdown`, `application/json`

### Set Bucket Policies

1. Select the `analyses-files` bucket
2. Go to Policies tab
3. Create the following policies:

**Upload Policy:**
```sql
CREATE POLICY "Users can upload their own files"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'analyses-files' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

**Download Policy:**
```sql
CREATE POLICY "Users can download their own files"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'analyses-files' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

**Delete Policy:**
```sql
CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'analyses-files' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

## 4. Environment Variables

After setup, update your environment variables:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

## 5. Edge Functions (Optional)

### Deploy Send Email Function

If you want to enable email notifications:

1. Install Supabase CLI: `npm install -g supabase`
2. Login: `supabase login`
3. Link project: `supabase link --project-ref your-project-ref`
4. Deploy function: `supabase functions deploy send-email`

## 6. Verify Setup

Run these checks to verify your setup:

### Check Tables
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

### Check RLS Policies
```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public';
```

### Check Storage Buckets
```sql
SELECT * FROM storage.buckets;
```

## Troubleshooting

### Common Issues

**Issue: RLS blocks all queries**
- Solution: Ensure you're authenticated and the user's UUID matches the policy conditions

**Issue: OAuth redirect fails**
- Solution: Double-check redirect URLs in both Supabase and OAuth provider settings

**Issue: Storage upload fails**
- Solution: Verify bucket policies and ensure file size/MIME type are within limits

**Issue: Cannot read from tables**
- Solution: Check that RLS policies allow SELECT for the authenticated user

## Security Best Practices

1. **Never commit** Supabase credentials to version control
2. Use **environment variables** for all sensitive data
3. Regularly **rotate** service role keys
4. Enable **email confirmations** for user signups
5. Set up **rate limiting** in Supabase dashboard
6. Monitor **database size** and implement archival strategies
7. Use **prepared statements** to prevent SQL injection
8. Implement **CAPTCHA** for public forms

## Support

For issues or questions:
- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- Project Issues: GitHub Issues

## Next Steps

After completing this setup:
1. Test authentication flows
2. Verify data operations
3. Deploy applications to Vercel
4. Configure production environment variables
5. Set up monitoring and alerts
