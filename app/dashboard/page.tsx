'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import HabitsOverview from '@/components/dashboard/habits-overview'
import StatisticsWidget from '@/components/dashboard/statistics-widget'
import QuickActions from '@/components/dashboard/quick-actions'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)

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

      // Fetch user stats
      const { data } = await supabase.from('statistics').select('*').eq('user_id', user.id).single()
      setStats(data)
      setLoading(false)
    }

    checkAuth()
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    await supabase.auth.signOut()
    router.push('/login')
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
            <h1 className="text-2xl font-bold text-gray-900">🌍 EcoTrack AI</h1>
            <p className="text-sm text-gray-600">Your personal sustainability companion</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/chat')}>
              💬 Chat with AI
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatisticsWidget
            title="Total CO₂ Saved"
            value={`${stats?.total_carbon_saved || 0} kg`}
            icon="🌱"
            description="Cumulative environmental impact"
          />
          <StatisticsWidget
            title="Active Habits"
            value={stats?.total_habits || 0}
            icon="✅"
            description="Sustainable habits tracked"
          />
          <StatisticsWidget
            title="Current Streak"
            value={`${stats?.streak_days || 0} days`}
            icon="🔥"
            description="Keep the momentum going"
          />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Habits Overview */}
        <div className="mt-8">
          <HabitsOverview />
        </div>
      </div>
    </div>
  )
}
