import { useState } from "react"
import { DashboardSidebar } from "./components/dashboard-sidebar"
import { MetricsCards } from "./components/metrics-cards"
import { SimpleCharts } from "./components/simple-charts"
import { AlertsPanel } from "./components/alerts-panel"
import { PredictionTable } from "./components/prediction-table"
import { ControlPanel } from "./components/control-panel"
import { ErrorBoundary } from "./components/error-boundary"
import { WeatherPage } from "./components/WeatherPage"
import { PredictionHistory } from "./components/prediction-history"

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showWeather, setShowWeather] = useState(false)

  const renderMainContent = () => {
    if (showWeather) {
      return <WeatherPage onBack={() => setShowWeather(false)} />
    }
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h1>Power Outage Prediction Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor and analyze ML-powered predictions for power grid reliability
              </p>
            </div>
            <ErrorBoundary>
              <MetricsCards />
            </ErrorBoundary>
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3">
                <ErrorBoundary>
                  <SimpleCharts />
                </ErrorBoundary>
              </div>
              <div className="space-y-6">
                <ErrorBoundary>
                  <AlertsPanel onViewWeather={() => setShowWeather(true)} />
                </ErrorBoundary>
                <ErrorBoundary>
                  <ControlPanel />
                </ErrorBoundary>
              </div>
            </div>
          </div>
        )
      case 'predictions':
        return (
          <div className="space-y-6">
            <div>
              <h1>Prediction Analysis</h1>
              <p className="text-muted-foreground">
                Detailed view of all active and historical predictions
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3 space-y-6">
                <PredictionTable />
                <SimpleCharts />
              </div>
              <div className="space-y-6">
                <ControlPanel />
                <AlertsPanel />
              </div>
            </div>
          </div>
        )
      case 'analysis':
        return (
          <div className="space-y-6">
            <div>
              <h1>Power Analysis</h1>
              <p className="text-muted-foreground">
                Advanced analytics and trend analysis for power grid health
              </p>
            </div>
            <MetricsCards />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <SimpleCharts />
              </div>
              <div>
                <ControlPanel />
              </div>
            </div>
          </div>
        )
      case 'historical':
        return (
          <div className="space-y-6">
            <div>
              <h1>Historical Data</h1>
              <p className="text-muted-foreground">
                Historical outage patterns and model performance metrics
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3">
                <PredictionTable />
              </div>
              <div>
                <ControlPanel />
              </div>
            </div>
            <SimpleCharts />
          </div>
        )
      case 'tracking':
        return (
          <ErrorBoundary>
            <PredictionHistory />
          </ErrorBoundary>
        )
      case 'alerts':
        return (
          <div className="space-y-6">
            <div>
              <h1>Alert Management</h1>
              <p className="text-muted-foreground">
                Manage and respond to critical system alerts and notifications
              </p>
            </div>
            <MetricsCards />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <AlertsPanel onViewWeather={() => setShowWeather(true)} />
              </div>
              <div>
                <ControlPanel />
              </div>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1>System Settings</h1>
              <p className="text-muted-foreground">
                Configure model parameters, notification preferences, and system settings
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ControlPanel />
              <AlertsPanel />
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {renderMainContent()}
          </div>
        </main>
      </div>
    </div>
  )
}