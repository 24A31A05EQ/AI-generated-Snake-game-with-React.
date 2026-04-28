'use client'

import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function QuickActions() {
  const router = useRouter()

  const actions = [
    {
      title: 'Add New Habit',
      description: 'Create a new sustainable habit to track',
      icon: '➕',
      action: () => router.push('/habits/new'),
    },
    {
      title: 'View All Habits',
      description: 'Manage and view your environmental habits',
      icon: '📋',
      action: () => router.push('/habits'),
    },
    {
      title: 'View Statistics',
      description: 'Analyze your environmental impact over time',
      icon: '📊',
      action: () => router.push('/statistics'),
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {actions.map((action) => (
        <Card key={action.title} className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </div>
              <span className="text-2xl">{action.icon}</span>
            </div>
          </CardHeader>
          <CardContent>
            <Button onClick={action.action} className="w-full">
              Open
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
