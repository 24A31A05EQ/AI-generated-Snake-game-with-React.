'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Habit {
  id: string
  name: string
  emoji: string
  category: string
  impact_score: number
  color: string
}

export default function HabitsOverview() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHabits = async () => {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data } = await supabase
          .from('habits')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        setHabits(data || [])
      }
      setLoading(false)
    }

    fetchHabits()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Loading habits...</div>
  }

  if (habits.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Sustainable Habits</CardTitle>
          <CardDescription>No habits yet. Create your first one to get started!</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">
              Start tracking sustainable habits to monitor your environmental impact
            </p>
            <Button>Create First Habit</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Sustainable Habits ({habits.length})</CardTitle>
        <CardDescription>Track your progress towards a sustainable lifestyle</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-2xl mb-2">{habit.emoji || '✨'}</p>
                  <h3 className="font-semibold text-gray-900">{habit.name}</h3>
                  <p className="text-xs text-gray-600 capitalize">{habit.category}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-3">
                💚 {habit.impact_score} kg CO₂/month
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
