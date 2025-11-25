import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

export function PredictionCharts() {
  // Mock data for prediction timeline - memoized to prevent re-renders
  const timelineData = useMemo(() => [
    { time: '00:00', risk: 18, predictions: 6 },
    { time: '04:00', risk: 22, predictions: 8 },
    { time: '08:00', risk: 55, predictions: 21 },
    { time: '12:00', risk: 77, predictions: 38 },
    { time: '16:00', risk: 93, predictions: 45 },
    { time: '20:00', risk: 68, predictions: 27 },
    { time: '24:00', risk: 33, predictions: 13 }
  ], [])

  // Mock data for Kerarapon neighborhoods/sections risk
  const neighborhoodData = useMemo(() => [
    { section: 'Kerarapon 14', high: 4, medium: 8, low: 13 },
    { section: 'Kerarapon 15', high: 3, medium: 7, low: 15 },
    { section: 'Kerarapon 16', high: 2, medium: 6, low: 18 },
    { section: 'Kerarapon Road A', high: 5, medium: 9, low: 11 },
    { section: 'Kerarapon Block B', high: 1, medium: 4, low: 17 }
  ], [])

  // Mock data for outage causes in Kerarapon
  const causesData = useMemo(() => [
    { name: 'Weather', value: 52 },
    { name: 'Equipment Failure', value: 28 },
    { name: 'Human Error', value: 12 },
    { name: 'Tree Falls', value: 6 },
    { name: 'Other', value: 2 }
  ], [])

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff88']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Prediction Timeline */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>24-Hour Prediction Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="risk" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="Risk Score"
              />
              <Line 
                type="monotone" 
                dataKey="predictions" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Active Predictions"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Regional Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Kerarapon Neighborhoods Risk Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={neighborhoodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="section" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="high" stackId="a" fill="#ef4444" name="High Risk" />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium Risk" />
              <Bar dataKey="low" stackId="a" fill="#10b981" name="Low Risk" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Outage Causes */}
      <Card>
        <CardHeader>
          <CardTitle>Predicted Outage Causes (Kerarapon)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={causesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {causesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}