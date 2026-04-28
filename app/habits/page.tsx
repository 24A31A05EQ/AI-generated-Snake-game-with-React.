'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface Habit {
  id: string
  name: string
  description: string
  category: string
  emoji: string
  impact_score: number
  frequency: string
}

export default function HabitsPage() {
  const router = useRouter()
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      setUser(user)

      // Fetch habits
      const { data } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setHabits(data || [])
      setLoading(false)
    }

    checkAuth()
  }, [router])

  const handleDelete = async (habitId: string) => {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    await supabase.from('habits').delete().eq('id', habitId)

    setHabits(habits.filter((h) => h.id !== habitId))
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Your Sustainable Habits</h1>
            <p className="text-sm text-gray-600">Manage and track your environmental commitments</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => router.push('/habits/new')}>➕ Add New Habit</Button>
            <Button variant="outline" onClick={() => router.push('/dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {habits.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No habits yet</CardTitle>
              <CardDescription>
                Start by creating your first sustainable habit to track your environmental impact.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push('/habits/new')}>Create First Habit</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {habits.map((habit) => (
              <Card key={habit.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{habit.emoji || '✨'}</span>
                        <CardTitle>{habit.name}</CardTitle>
                      </div>
                      <CardDescription>{habit.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-600">{habit.category}</p>
                      <p className="text-2xl font-bold text-emerald-600">{habit.impact_score}</p>
                      <p className="text-xs text-gray-600">kg CO₂/month</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">Frequency: {habit.frequency}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/habits/${habit.id}`)}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(habit.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
