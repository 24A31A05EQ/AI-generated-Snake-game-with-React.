# EcoTrack AI - Your Personal Sustainability Assistant

A modern web application that helps users track their environmental impact, build sustainable habits, and receive personalized recommendations from an AI assistant.

## Features

- **Sustainable Habit Tracking**: Create and monitor habits across 5 categories (Energy, Water, Waste, Transport, Food)
- **Environmental Impact Dashboard**: Visualize your CO₂ reduction and environmental achievements
- **AI-Powered Assistant**: Get personalized suggestions for sustainable living from our AI chatbot
- **Statistics & Analytics**: Track your progress with detailed charts and completion rates
- **User Authentication**: Secure signup and login with Supabase Auth
- **Real-time Sync**: Cloud-based storage ensures your data is always accessible

## Tech Stack

- **Frontend**: Next.js 16 with React 19, TypeScript
- **UI Framework**: Tailwind CSS + shadcn/ui components
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth
- **AI Integration**: OpenAI API for personalized suggestions
- **Charts**: Recharts for data visualization

## Setup Instructions

### 1. Database Setup

Execute the SQL schema in your Supabase dashboard:

1. Go to your Supabase project → SQL Editor
2. Run the SQL script from `scripts/01_create_schema.sql`
3. This will create all necessary tables with proper security policies

### 2. Environment Variables

Add these environment variables to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

You can find Supabase credentials in your project settings. Get your OpenAI API key from https://platform.openai.com/api-keys

### 3. Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Visit `http://localhost:3000` to see your app

## Project Structure

```
app/
├── page.tsx                 # Landing page
├── login/                   # Authentication pages
├── signup/
├── dashboard/              # Main dashboard
├── habits/                 # Habit management
│   ├── new/               # Create new habit
│   └── [id]/              # Habit details
├── chat/                  # AI chat interface
├── statistics/            # Analytics dashboard
└── api/                   # API routes
    ├── auth/              # Auth endpoints
    ├── habits/            # Habit CRUD
    ├── habits/logs/       # Habit logging
    └── chat/              # AI chat endpoint

components/
├── ui/                    # shadcn/ui components
└── dashboard/             # Dashboard specific components
    ├── statistics-widget.tsx
    ├── habits-overview.tsx
    └── quick-actions.tsx
```

## Key Features Explained

### Habit Tracking
Create habits with:
- Name and description
- Category (Energy, Water, Waste, Transport, Food)
- Monthly CO₂ impact score
- Custom emoji icon
- Frequency (Daily, Weekly, Monthly)

### Dashboard
Display your:
- Total CO₂ saved (cumulative)
- Number of active habits
- Current streak (days)
- Quick access to key features

### AI Chat
Our AI assistant provides:
- Personalized sustainability suggestions
- Encouragement based on your progress
- Context-aware recommendations using your habit data
- Support for sustainable living questions

### Statistics
Analyze your environmental impact with:
- Completion rate trends over 30 days
- Habit category distribution
- CO₂ savings progression
- Recent activity log

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Sign in user
- `POST /api/auth/logout` - Sign out user

### Habits
- `GET /api/habits` - Get all user habits
- `POST /api/habits` - Create new habit

### Habit Logs
- `GET /api/habits/logs` - Get habit logs
- `POST /api/habits/logs` - Log a habit completion

### Chat
- `POST /api/chat` - Send message to AI assistant

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to https://vercel.com and import your repository
3. Add environment variables in project settings
4. Deploy!

### Environment Variables in Production

Make sure these are set in your Vercel project:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`

## Database Schema

### Users
- Profile information
- Carbon footprint baseline

### Habits
- Sustainable habit definitions
- CO₂ impact scores
- Category classification

### Habit Logs
- Daily/weekly habit completion records
- Carbon saved per entry
- Completion status

### Chat History
- User-assistant conversation records
- Context metadata
- Timestamp tracking

### Statistics
- Aggregated user metrics
- Habit counts
- Streak information
- Total carbon saved

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Password hashing with Supabase Auth
- API routes require authentication
- Environment variables for sensitive data

## Future Enhancements

- Social features (habit sharing, leaderboards)
- Weekly email reports
- Mobile app version
- Integration with fitness trackers
- Carbon offset marketplace
- Community challenges

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues or questions:
- Check the [Issues](https://github.com/your-repo/issues) page
- Review the [Documentation](./docs)
- Contact support at support@ecotrack.ai

---

Built with ❤️ for a sustainable future 🌍
