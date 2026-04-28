import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { message } = await request.json()

  // Save user message to chat history
  await supabase.from('chat_history').insert({
    user_id: user.id,
    role: 'user',
    message,
  })

  // Get user's habits and stats for context
  const { data: habits } = await supabase
    .from('habits')
    .select('*')
    .eq('user_id', user.id)

  const { data: stats } = await supabase
    .from('statistics')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: recentLogs } = await supabase
    .from('habit_logs')
    .select('*')
    .eq('user_id', user.id)
    .gte('logged_date', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])

  const context = `
User's Environmental Goals:
- Total Habits: ${stats?.total_habits || 0}
- Carbon Saved: ${stats?.total_carbon_saved || 0} kg CO2
- Streak: ${stats?.streak_days || 0} days

Current Habits:
${habits?.map((h: any) => `- ${h.emoji} ${h.name} (${h.category}): ${h.impact_score} kg CO2/month`).join('\n') || 'No habits yet'}

Recent Activity:
${recentLogs?.length || 0} habit logs in the last 7 days

Provide personalized, encouraging suggestions for sustainable living based on their progress.
Keep responses concise and actionable.`

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  })

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [
      {
        role: 'system',
        content: context,
      },
      {
        role: 'user',
        content: message,
      },
    ],
    temperature: 0.7,
    max_tokens: 500,
  })

  const assistantMessage =
    completion.choices[0].message.content || 'Unable to generate response'

  // Save assistant message to chat history
  await supabase.from('chat_history').insert({
    user_id: user.id,
    role: 'assistant',
    message: assistantMessage,
    context: {
      habits_count: habits?.length || 0,
      carbon_saved: stats?.total_carbon_saved || 0,
    },
  })

  return NextResponse.json({
    message: assistantMessage,
  })
}
