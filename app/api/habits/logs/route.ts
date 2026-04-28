import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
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

  const { searchParams } = new URL(request.url)
  const habitId = searchParams.get('habitId')

  let query = supabase
    .from('habit_logs')
    .select('*')
    .eq('user_id', user.id)

  if (habitId) {
    query = query.eq('habit_id', habitId)
  }

  const { data, error } = await query.order('logged_date', {
    ascending: false,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ logs: data })
}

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

  const { habit_id, logged_date, completed, notes, carbon_saved } =
    await request.json()

  const { data, error } = await supabase
    .from('habit_logs')
    .insert({
      habit_id,
      user_id: user.id,
      logged_date,
      completed,
      notes,
      carbon_saved,
    })
    .select()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ log: data[0] })
}
