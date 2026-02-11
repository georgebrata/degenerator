# External Services Setup Guide

This guide will walk you through setting up all external services required for the Generators4AI platform.

## Table of Contents

1. [Supabase Setup](#supabase-setup)
2. [Google Gemini API](#google-gemini-api)
3. [OAuth Applications](#oauth-applications)
4. [Environment Variables](#environment-variables)

---

## Supabase Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/sign in
2. Click "New Project"
3. Fill in project details:
   - **Name**: generators4ai
   - **Database Password**: Generate a strong password and save it
   - **Region**: Choose closest to your users
4. Wait for project to be created (~2 minutes)

### 2. Get API Credentials

1. Go to Project Settings > API
2. Copy the following values:
   - **Project URL** (e.g., https://xyz.supabase.co)
   - **anon public** key
   - **service_role** key (keep this secret!)

### 3. Execute Database Migrations

1. Go to SQL Editor in Supabase dashboard
2. Create a new query and execute the following SQL:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create connected_accounts table
CREATE TABLE connected_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('github', 'gitlab', 'twitter', 'linkedin', 'instagram', 'facebook')),
  platform_user_id TEXT NOT NULL,
  username TEXT,
  access_token TEXT NOT NULL,
  refresh_token TEXT,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, platform)
);

-- Create analyses table
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('agents', 'soul')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  input_data JSONB,
  output_content TEXT,
  file_url TEXT,
  error TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create repositories table (optional cache)
CREATE TABLE repositories (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  name TEXT NOT NULL,
  full_name TEXT,
  description TEXT,
  language TEXT,
  stars INTEGER,
  last_fetched TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create social_posts table
CREATE TABLE social_posts (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  engagement JSONB,
  fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_analyses_user_id ON analyses(user_id);
CREATE INDEX idx_analyses_type ON analyses(type);
CREATE INDEX idx_analyses_status ON analyses(status);
CREATE INDEX idx_connected_accounts_user_id ON connected_accounts(user_id);
CREATE INDEX idx_repositories_user_id ON repositories(user_id);
CREATE INDEX idx_social_posts_user_id ON social_posts(user_id);
```

### 4. Configure Row Level Security (RLS)

Execute the following SQL to set up RLS policies:

```sql
-- Profiles: users can read/update own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Connected accounts: users can manage own accounts
ALTER TABLE connected_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own connected accounts" ON connected_accounts
  FOR ALL USING (auth.uid() = user_id);

-- Analyses: users can manage own analyses
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own analyses" ON analyses
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own analyses" ON analyses
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own analyses" ON analyses
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own analyses" ON analyses
  FOR DELETE USING (auth.uid() = user_id);

-- Repositories: users can manage own repository cache
ALTER TABLE repositories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own repositories" ON repositories
  FOR ALL USING (auth.uid() = user_id);

-- Social posts: users can manage own social posts
ALTER TABLE social_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own social posts" ON social_posts
  FOR ALL USING (auth.uid() = user_id);
```

### 5. Configure Storage

1. Go to Storage in Supabase dashboard
2. Create a new bucket:
   - **Name**: `analyses-files`
   - **Public**: Yes (for download links)
3. Set up bucket policies:

```sql
-- Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'analyses-files' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow public read access
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'analyses-files');

-- Allow users to delete own files
CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'analyses-files' AND auth.uid()::text = (storage.foldername(name))[1]);
```

### 6. Configure Auth Providers

Go to Authentication > Providers and enable:

- **GitHub**: Add Client ID and Client Secret (see OAuth section below)
- **GitLab**: Add Application ID and Secret
- **Twitter**: Add API Key and Secret
- **LinkedIn**: Add Client ID and Secret
- **Facebook**: Add App ID and Secret (for Instagram)

Set redirect URLs to:
- Development: `http://localhost:4200/auth/callback` (agents), `http://localhost:4201/auth/callback` (soul)
- Production: `https://agents.generators4ai.com/auth/callback`, `https://soul.generators4ai.com/auth/callback`

---

## Google Gemini API

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable billing for the project

### 2. Enable Generative AI API

1. Go to APIs & Services > Library
2. Search for "Generative Language API"
3. Click "Enable"

### 3. Create API Key

1. Go to APIs & Services > Credentials
2. Click "Create Credentials" > "API Key"
3. Copy the API key and restrict it:
   - Set Application restrictions to "HTTP referrers" or "None" for server-side use
   - Set API restrictions to "Generative Language API"
4. Save the API key securely

### 4. Test the API

```bash
curl "https://generativelanguage.googleapis.com/v1/models?key=YOUR_API_KEY"
```

---

## OAuth Applications

### GitHub OAuth App

1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Click "New OAuth App"
3. Fill in details:
   - **Application name**: Generators4AI Agents
   - **Homepage URL**: https://agents.generators4ai.com
   - **Authorization callback URL**: https://agents.generators4ai.com/auth/callback
4. Copy **Client ID** and **Client Secret**
5. For local development, create another app with `http://localhost:4200/auth/callback`

### GitLab OAuth App

1. Go to GitLab User Settings > Applications
2. Click "Add new application"
3. Fill in details:
   - **Name**: Generators4AI Agents
   - **Redirect URI**: https://agents.generators4ai.com/auth/callback
   - **Scopes**: `read_api`, `read_user`, `read_repository`
4. Copy **Application ID** and **Secret**

### Twitter OAuth 2.0

1. Go to [Twitter Developer Portal](https://developer.twitter.com)
2. Create a new app or select existing
3. Go to Keys and tokens
4. Generate **API Key**, **API Secret**, **Bearer Token**
5. In User authentication settings:
   - **App permissions**: Read
   - **Type of App**: Web App
   - **Callback URL**: https://soul.generators4ai.com/auth/callback
   - **Website URL**: https://soul.generators4ai.com
6. Copy **Client ID** and **Client Secret**

### LinkedIn OAuth 2.0

1. Go to [LinkedIn Developers](https://www.linkedin.com/developers)
2. Create a new app
3. Fill in details:
   - **App name**: Generators4AI Soul
   - **LinkedIn Page**: Your company page
   - **App logo**: Upload logo
4. In Auth tab:
   - Add Redirect URLs: https://soul.generators4ai.com/auth/callback
   - Request access to `r_liteprofile` and `r_emailaddress` scopes
5. Copy **Client ID** and **Client Secret**

### Instagram/Facebook OAuth

1. Go to [Meta for Developers](https://developers.facebook.com)
2. Create a new app (type: Consumer)
3. Add Instagram Basic Display product
4. Configure OAuth Redirect URIs: https://soul.generators4ai.com/auth/callback
5. In Settings > Basic:
   - Copy **App ID** and **App Secret**
6. Add test users in Roles > Test Users

---

## Environment Variables

Create `.env.local` files for each app with the following variables:

### apps/landing/.env.local

```env
NEXT_PUBLIC_AGENTS_URL=http://localhost:4200
NEXT_PUBLIC_SOUL_URL=http://localhost:4201
```

### apps/agents/.env.local

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GEMINI_API_KEY=your-gemini-api-key
VITE_GITHUB_CLIENT_ID=your-github-client-id
VITE_GITLAB_CLIENT_ID=your-gitlab-client-id
VITE_APP_URL=http://localhost:4200
```

### apps/soul/.env.local

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GEMINI_API_KEY=your-gemini-api-key
VITE_TWITTER_CLIENT_ID=your-twitter-client-id
VITE_LINKEDIN_CLIENT_ID=your-linkedin-client-id
VITE_INSTAGRAM_CLIENT_ID=your-instagram-app-id
VITE_APP_URL=http://localhost:4201
```

### Production Environment Variables

For production deployment on Vercel, add all environment variables in the Vercel dashboard under Project Settings > Environment Variables.

---

## Next Steps

1. ✅ Set up Supabase project and database
2. ✅ Get Gemini API key
3. ✅ Create OAuth applications
4. ✅ Configure environment variables
5. ⬜ Test authentication flows
6. ⬜ Test API integrations
7. ⬜ Deploy to production

## Troubleshooting

### Supabase Connection Issues

- Verify the Project URL and API keys are correct
- Check that RLS policies are properly configured
- Ensure your IP is not blocked (check project settings)

### OAuth Callback Errors

- Verify redirect URLs match exactly (including protocol and trailing slashes)
- Check that OAuth app is approved and live
- Ensure client IDs and secrets are correct

### Gemini API Errors

- Check API key is valid and not restricted incorrectly
- Verify billing is enabled on Google Cloud project
- Check API quota limits haven't been exceeded

## Support

For issues or questions:
- Check the [Supabase Documentation](https://supabase.com/docs)
- Visit [Gemini API Documentation](https://ai.google.dev/docs)
- Review OAuth provider documentation (GitHub, GitLab, etc.)
