import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface StatisticsWidgetProps {
  title: string
  value: string | number
  icon: string
  description: string
}

export default function StatisticsWidget({
  title,
  value,
  icon,
  description,
}: StatisticsWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
            <CardDescription className="text-xs">{description}</CardDescription>
          </div>
          <span className="text-3xl">{icon}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </CardContent>
    </Card>
  )
}
