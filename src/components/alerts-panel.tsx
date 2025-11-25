import { AlertTriangle, Clock, MapPin, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"

export function AlertsPanel({ onViewWeather }: { onViewWeather?: () => void } = {}) {
  const alerts = [
    {
      id: 1,
      type: "high",
      title: "Critical Weather Event Detected",
      location: "Kerarapon 14",
      time: "2 minutes ago",
      risk: 95,
      description: "Severe thunderstorm with strong winds approaching Kerarapon 14"
    },
    {
      id: 2,
      type: "medium",
      title: "Equipment Aging Alert",
      location: "Kerarapon Road A",
      time: "15 minutes ago",
      risk: 75,
      description: "Transformer showing signs of wear on Road A"
    },
    {
      id: 3,
      type: "high",
      title: "Peak Load Warning",
      location: "Kerarapon 15",
      time: "32 minutes ago",
      risk: 88,
      description: "Power demand exceeding safe limits in Kerarapon 15 section"
    },
    {
      id: 4,
      type: "low",
      title: "Scheduled Maintenance Due",
      location: "Kerarapon Block B",
      time: "1 hour ago",
      risk: 45,
      description: "Routine maintenance scheduled soon for Block B"
    }
  ]

  const getAlertColor = (type: string) => {
    switch (type) {
      case "high": return "bg-red-100 border-red-300 text-red-800"
      case "medium": return "bg-yellow-100 border-yellow-300 text-yellow-800"
      case "low": return "bg-blue-100 border-blue-300 text-blue-800"
      default: return "bg-gray-100 border-gray-300 text-gray-800"
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "high": return "destructive"
      case "medium": return "secondary"
      case "low": return "outline"
      default: return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Active Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm">{alert.title}</h4>
                  <Badge variant={getBadgeVariant(alert.type)}>
                    {alert.risk}% Risk
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs opacity-75 mb-2">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {alert.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.time}
                  </div>
                </div>
                <p className="text-xs opacity-90">{alert.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={alert.title === 'Critical Weather Event Detected' && onViewWeather ? onViewWeather : undefined}>
                View Details
              </Button>
              <Button size="sm" variant="outline">
                Take Action
              </Button>
            </div>
          </div>
        ))}
        
        <Button variant="outline" className="w-full">
          View All Alerts
        </Button>
      </CardContent>
    </Card>
  )
}