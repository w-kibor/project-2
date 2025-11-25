import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

export function SimpleCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Prediction Timeline */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>24-Hour Prediction Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="text-6xl">📊</div>
              <p className="text-muted-foreground">Risk Score: 85% | Active Predictions: 89</p>
              <p className="text-sm text-muted-foreground">Peak hours: 16:00 - 20:00</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regional Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Risk Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] space-y-4">
            {[
              { region: 'Kerarapon 14', high: 4, medium: 8, low: 13 },
              { region: 'Kerarapon 15', high: 3, medium: 7, low: 15 },
              { region: 'Kerarapon 16', high: 2, medium: 6, low: 18 },
              { region: 'Kerarapon Road A', high: 5, medium: 9, low: 11 },
              { region: 'Kerarapon Block B', high: 1, medium: 4, low: 17 }
            ].map((region) => (
              <div key={region.region} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{region.region}</span>
                  <span>{region.high + region.medium + region.low} areas</span>
                </div>
                <div className="flex h-4 rounded overflow-hidden">
                  <div 
                    className="bg-red-500" 
                    style={{ width: `${(region.high / (region.high + region.medium + region.low)) * 100}%` }}
                  />
                  <div 
                    className="bg-yellow-500" 
                    style={{ width: `${(region.medium / (region.high + region.medium + region.low)) * 100}%` }}
                  />
                  <div 
                    className="bg-green-500" 
                    style={{ width: `${(region.low / (region.high + region.medium + region.low)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex justify-center gap-4 text-xs pt-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                High Risk
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                Medium Risk
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                Low Risk
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Outage Causes */}
      <Card>
        <CardHeader>
          <CardTitle>Predicted Outage Causes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] space-y-3">
            {[
              { name: 'Weather', value: 45, color: 'bg-blue-500' },
              { name: 'Equipment Failure', value: 30, color: 'bg-green-500' },
              { name: 'Human Error', value: 15, color: 'bg-yellow-500' },
              { name: 'Cyber Attack', value: 5, color: 'bg-red-500' },
              { name: 'Other', value: 5, color: 'bg-purple-500' }
            ].map((cause) => (
              <div key={cause.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{cause.name}</span>
                  <span>{cause.value}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${cause.color}`}
                    style={{ width: `${cause.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}