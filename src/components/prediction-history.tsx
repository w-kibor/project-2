import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { Database, Trash2, RefreshCw } from "lucide-react"
import { 
  getStoredPredictions, 
  clearAllPredictions, 
  calculatePreventedOutages,
  PredictionRecord 
} from "../utils/prediction-tracker"

export function PredictionHistory() {
  const [predictions, setPredictions] = useState<PredictionRecord[]>([])
  const [stats, setStats] = useState({
    total: 0,
    highRiskPredictions: 0,
    actualOutages: 0,
    withPreventiveAction: 0
  })

  const loadPredictions = () => {
    const stored = getStoredPredictions()
    setPredictions(stored.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()))
    
    const preventedStats = calculatePreventedOutages()
    setStats(preventedStats)
  }

  useEffect(() => {
    loadPredictions()
  }, [])

  const handleClear = () => {
    if (confirm("Are you sure you want to clear all prediction history? This cannot be undone.")) {
      clearAllPredictions()
      loadPredictions()
    }
  }

  const getRiskBadge = (risk: number) => {
    if (risk >= 0.80) return <Badge variant="destructive">Critical</Badge>
    if (risk >= 0.60) return <Badge className="bg-orange-500 hover:bg-orange-600">High</Badge>
    if (risk >= 0.40) return <Badge variant="secondary">Medium</Badge>
    return <Badge variant="outline">Low</Badge>
  }

  const getOutcomeBadge = (record: PredictionRecord) => {
    if (record.actualOutage === undefined) {
      return <Badge variant="outline">Pending</Badge>
    }
    if (record.actualOutage === 1) {
      return <Badge variant="destructive">Outage Occurred</Badge>
    }
    return <Badge className="bg-green-500 hover:bg-green-600">No Outage</Badge>
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Prediction History</h1>
          <p className="text-muted-foreground">
            View and manage tracked predictions for Kerarapon
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadPredictions}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="destructive" onClick={handleClear}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{predictions.length}</div>
            <p className="text-xs text-muted-foreground">All tracked predictions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Predictions</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.highRiskPredictions}</div>
            <p className="text-xs text-muted-foreground">Risk ≥ 60%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Actual Outages</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.actualOutages}</div>
            <p className="text-xs text-muted-foreground">With known outcomes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prevented Outages</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Estimated prevented</p>
          </CardContent>
        </Card>
      </div>

      {/* Predictions Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Tracked Predictions</CardTitle>
        </CardHeader>
        <CardContent>
          {predictions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No predictions tracked yet. Predictions will appear here as they are generated.
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Predicted Outage</TableHead>
                    <TableHead>Actual Outcome</TableHead>
                    <TableHead>Preventive Action</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {predictions.map((prediction) => (
                    <TableRow key={prediction.id}>
                      <TableCell className="text-sm">
                        {formatDate(prediction.timestamp)}
                      </TableCell>
                      <TableCell>{prediction.section}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{(prediction.riskScore * 100).toFixed(1)}%</span>
                          {getRiskBadge(prediction.riskScore)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {prediction.predictedOutage === 1 ? (
                          <Badge variant="destructive">Yes</Badge>
                        ) : (
                          <Badge variant="outline">No</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {getOutcomeBadge(prediction)}
                      </TableCell>
                      <TableCell>
                        {prediction.preventiveActionTaken === undefined ? (
                          <span className="text-muted-foreground">—</span>
                        ) : prediction.preventiveActionTaken ? (
                          <Badge className="bg-green-500 hover:bg-green-600">Yes</Badge>
                        ) : (
                          <Badge variant="outline">No</Badge>
                        )}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {prediction.notes || <span className="text-muted-foreground">—</span>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

