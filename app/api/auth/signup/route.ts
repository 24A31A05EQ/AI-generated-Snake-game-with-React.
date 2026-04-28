import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { email, password, fullName } = await request.json()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  // Sign up user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 400 })
  }

  // Create user profile
  const { error: profileError } = await supabase.from('users').insert({
    id: authData.user?.id,
    email,
    full_name: fullName,
  })

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 400 })
  }

  // Create statistics record
  await supabase.from('statistics').insert({
    user_id: authData.user?.id,
  })

  return NextResponse.json({
    user: authData.user,
    message: 'Sign up successful',
  })
}
