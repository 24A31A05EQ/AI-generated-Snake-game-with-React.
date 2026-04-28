'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

interface HabitLog {
  id: string
  habit_id: string
  logged_date: string
  completed: boolean
  carbon_saved: number
}

interface Habit {
  id: string
  name: string
  category: string
}

export default function StatisticsPage() {
  const router = useRouter()
  const [logs, setLogs] = useState<HabitLog[]>([])
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalCarbonSaved: 0,
    completedCount: 0,
    totalCount: 0,
  })

  useEffect(() => {
    const fetchData = async () => {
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

      // Fetch habits and logs
      const { data: habitsData } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', user.id)

      const { data: logsData } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('logged_date', { ascending: false })

      setHabits(habitsData || [])
      setLogs(logsData || [])

      // Calculate stats
      const totalCarbonSaved =
        logsData?.reduce((sum, log) => sum + (log.carbon_saved || 0), 0) || 0
      const completedCount = logsData?.filter((log) => log.completed).length || 0
      const totalCount = logsData?.length || 0

      setStats({
        totalCarbonSaved,
        completedCount,
        totalCount,
      })

      setLoading(false)
    }

    fetchData()
  }, [router])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  // Prepare chart data - group by date
  const chartData = logs
    .reduce(
      (acc, log) => {
        const date = new Date(log.logged_date).toLocaleDateString()
        const existing = acc.find((item) => item.date === date)
        if (existing) {
          existing.completed += log.completed ? 1 : 0
          existing.total += 1
          existing.carbon += log.carbon_saved || 0
        } else {
          acc.push({
            date,
            completed: log.completed ? 1 : 0,
            total: 1,
            carbon: log.carbon_saved || 0,
          })
        }
        return acc
      },
      [] as Array<{ date: string; completed: number; total: number; carbon: number }>
    )
    .slice(-30) // Last 30 days

  // Prepare category data for pie chart
  const categoryData = habits.reduce(
    (acc, habit) => {
      const existing = acc.find((item) => item.name === habit.category)
      if (existing) {
        existing.value += 1
      } else {
        acc.push({ name: habit.category, value: 1 })
      }
      return acc
    },
    [] as Array<{ name: string; value: number }>
  )

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">📊 Your Statistics</h1>
            <p className="text-sm text-gray-600">Track your environmental impact over time</p>
          </div>
          <Button variant="outline" onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Total CO₂ Saved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-emerald-600">{stats.totalCarbonSaved.toFixed(2)} kg</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">
                {stats.totalCount > 0 ? ((stats.completedCount / stats.totalCount) * 100).toFixed(0) : 0}%
              </p>
              <p className="text-xs text-gray-600">
                {stats.completedCount} of {stats.totalCount} habits logged
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Active Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-orange-600">{categoryData.length}</p>
              <p className="text-xs text-gray-600">Sustainability categories</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Habit Completion Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Habit Completion Trend</CardTitle>
              <CardDescription>Last 30 days of activity</CardDescription>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 12 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="#10b981" name="Completed" />
                    <Bar dataKey="total" fill="#3b82f6" name="Total" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-gray-600 py-8">No data available yet</p>
              )}
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
              <CardDescription>Distribution of your habits</CardDescription>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-gray-600 py-8">No habits created yet</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest habit logs</CardDescription>
          </CardHeader>
          <CardContent>
            {logs.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No habit logs yet</p>
            ) : (
              <div className="space-y-2">
                {logs.slice(0, 10).map((log) => {
                  const habit = habits.find((h) => h.id === log.habit_id)
                  return (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{habit?.name || 'Unknown Habit'}</p>
                        <p className="text-xs text-gray-600">{log.logged_date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-medium ${log.completed ? 'text-emerald-600' : 'text-gray-600'}`}>
                          {log.completed ? '✅ Completed' : '⭕ Not Completed'}
                        </p>
                        {log.carbon_saved && (
                          <p className="text-xs text-gray-600">{log.carbon_saved} kg CO₂</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
