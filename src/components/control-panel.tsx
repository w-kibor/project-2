import { Calendar, Filter, RefreshCw, Settings } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"

export function ControlPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Analysis Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Time Range Selection */}
        <div className="space-y-2">
          <Label>Time Range</Label>
          <Select defaultValue="24h">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="6h">Last 6 Hours</SelectItem>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Region Filter */}
        <div className="space-y-2">
          <Label>Section</Label>
          <Select defaultValue="all-kerarapon">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-kerarapon">All Kerarapon</SelectItem>
              <SelectItem value="14">Kerarapon 14</SelectItem>
              <SelectItem value="15">Kerarapon 15</SelectItem>
              <SelectItem value="16">Kerarapon 16</SelectItem>
              <SelectItem value="road-a">Kerarapon Road A</SelectItem>
              <SelectItem value="block-b">Kerarapon Block B</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Risk Threshold */}
        <div className="space-y-3">
          <Label>Risk Threshold: 75%</Label>
          <div className="w-full h-2 bg-muted rounded-full">
            <div className="h-2 bg-primary rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>

        {/* Model Settings */}
        <div className="space-y-4">
          <Label>Model Settings</Label>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="real-time" className="text-sm">Real-time Updates</Label>
            <Switch id="real-time" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="weather-data" className="text-sm">Include Weather Data</Label>
            <Switch id="weather-data" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="historical" className="text-sm">Historical Analysis</Label>
            <Switch id="historical" defaultChecked />
          </div>
        </div>

        {/* Prediction Confidence */}
        <div className="space-y-2">
          <Label>Min Confidence Level</Label>
          <Select defaultValue="70">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="50">50%</SelectItem>
              <SelectItem value="60">60%</SelectItem>
              <SelectItem value="70">70%</SelectItem>
              <SelectItem value="80">80%</SelectItem>
              <SelectItem value="90">90%</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 pt-4">
          <Button className="w-full">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Data
          </Button>
          <Button variant="outline" className="w-full">
            <Filter className="w-4 h-4 mr-2" />
            Apply Filters
          </Button>
          <Button variant="outline" className="w-full">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Report
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}