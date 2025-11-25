import { Activity, BarChart3, Database, Home, Settings, Zap, FileText } from "lucide-react"
import { Button } from "./ui/button"

interface DashboardSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function DashboardSidebar({ activeTab, onTabChange }: DashboardSidebarProps) {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'predictions', label: 'Predictions', icon: Zap },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'historical', label: 'Historical Data', icon: Database },
    { id: 'tracking', label: 'Prediction History', icon: FileText },
    { id: 'alerts', label: 'Alerts', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <h2>PowerGuard AI</h2>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "secondary" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Button>
            )
          })}
        </div>
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-sm text-muted-foreground">Model Status</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">Active & Learning</span>
          </div>
        </div>
      </div>
    </div>
  )
}