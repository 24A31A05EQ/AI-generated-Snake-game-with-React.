# EcoTrack AI - Setup Guide

Follow these steps to get your EcoTrack AI application up and running.

## Step 1: Database Setup (Important!)

Before running the app, you need to set up the database schema.

1. **Log into Supabase**: Go to your Supabase project dashboard
2. **Open SQL Editor**: Navigate to the SQL Editor in the left sidebar
3. **Run the Schema Script**:
   - Copy the entire contents of `scripts/01_create_schema.sql`
   - Paste it into the SQL Editor
   - Click "Run"
   - Wait for the script to complete successfully

This creates all necessary tables with proper security policies.

## Step 2: Set Environment Variables

Create a `.env.local` file in the project root with your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
OPENAI_API_KEY=sk-your-openai-key-here
```

### Where to Find These Values:

**Supabase URL & Key:**
1. Go to Supabase project settings
2. Click "API" in the left sidebar
3. Copy the Project URL and Anon Key from the "Project API keys" section

**OpenAI API Key:**
1. Visit https://platform.openai.com/api-keys
2. Create a new secret key
3. Copy it to your `.env.local` file

## Step 3: Install Dependencies

```bash
pnpm install
```

## Step 4: Run the Development Server

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Step 5: Test the Application

1. **Landing Page**: Visit `http://localhost:3000` to see the welcome page
2. **Sign Up**: Click "Get Started" and create an account
3. **Dashboard**: After login, you'll see your empty dashboard
4. **Create a Habit**: Click "Add New Habit" to create your first sustainable habit
5. **Chat with AI**: Click the "Chat with AI" button to test the AI assistant

## Troubleshooting

### "Cannot find module" errors
Make sure you've run `pnpm install` and all dependencies are installed.

### Database connection errors
1. Check that `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct
2. Ensure the database schema has been created by running the SQL script
3. Check Supabase project status in the dashboard

### OpenAI API errors
1. Verify your `OPENAI_API_KEY` is correct
2. Check your OpenAI account has available credits
3. Ensure the key has the correct permissions

### Still having issues?
- Check the dev server console for detailed error messages
- Review the README.md for more information
- Check the Supabase logs in your project dashboard

## Default Account

After setup, you can create test accounts directly in the app. There are no default credentials.

## Next Steps

Once everything is working:
1. Customize the app by modifying habit categories
2. Adjust CO₂ impact scores to match real-world data
3. Deploy to Vercel for free hosting

## Deployment to Vercel

1. Push your code to GitHub
2. Visit https://vercel.com/new
3. Import your repository
4. Add environment variables in the "Environment Variables" section:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
5. Click "Deploy"

Your app will be live in minutes!
