import { useEffect, useState } from "react"
import { AlertTriangle, TrendingDown, TrendingUp, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { savePrediction, calculatePreventedOutages } from "../utils/prediction-tracker"

const SECTIONS = [
  { id: "KR-001", name: "Kerarapon 14 Transformer" },
  { id: "KR-002", name: "Kerarapon Road A Feeder" },
  { id: "KR-003", name: "Kerarapon 15 Block B" },
  { id: "KR-004", name: "Kerarapon 16 Section" },
  { id: "KR-005", name: "Kerarapon Block B Substation" },
  { id: "KR-006", name: "Kerarapon Road A Junction" }
];

const makeFeaturesForSection = (section: { id: string; name: string }) => ({
  section: section.name,
  season: "rainy",
  weather_condition: "rain",
  weather_warning: 1,
  infrastructure_id: 3,
  temperature: 22.5,
  humidity: 73,
  wind_speed: 12.0,
  precip_mm: 1.1,
  load_kW: 35.3,
  equipment_age: 3,
  maintenance_flag: 0,
  voltage: 235.2,
  hour_sin: 0.5,
  hour_cos: 0.87,
  dow_sin: 0.78,
  dow_cos: 0.61,
  load_lag1: 34.4,
  precip_lag1: 1.0
});

export function MetricsCards() {
  const [metrics, setMetrics] = useState([
    {
      title: "High Risk Sections",
      value: "0",
      change: "Loading...",
      icon: AlertTriangle,
      trend: "up",
      color: "text-red-500"
    },
    {
      title: "Prediction Accuracy (Kerarapon)",
      value: "91.4%",
      change: "Model accuracy",
      icon: TrendingUp,
      trend: "up",
      color: "text-green-500"
    },
    {
      title: "Active Predictions (Kerarapon)",
      value: "0",
      change: "Loading...",
      icon: Zap,
      trend: "up",
      color: "text-blue-500"
    },
    {
      title: "Prevented Outages (Kerarapon)",
      value: "0",
      change: "Loading...",
      icon: TrendingDown,
      trend: "down",
      color: "text-green-500"
    }
  ]);

  useEffect(() => {
    // Fetch predictions for all sections
    Promise.all(SECTIONS.map(async section => {
      try {
        const features = makeFeaturesForSection(section);
        const res = await fetch("http://127.0.0.1:8000/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(features)
        });
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        
        // Save prediction to tracking system
        savePrediction({
          section: section.name,
          riskScore: data.outage_risk,
          predictedOutage: data.predicted_outage
        });
        
        return {
          section: section.name,
          risk: data.outage_risk,
          predicted: data.predicted_outage
        };
      } catch (err) {
        console.error(`Error fetching prediction for ${section.name}:`, err);
        return null;
      }
    }))
      .then(results => {
        const validResults = results.filter(r => r !== null);
        
        // Calculate detailed risk breakdown
        const criticalRiskCount = validResults.filter(r => r.risk >= 0.80).length;
        const highRiskCount = validResults.filter(r => r.risk >= 0.60 && r.risk < 0.80).length;
        const totalHighRisk = validResults.filter(r => r.risk >= 0.60).length;
        const activePredictions = validResults.length;
        
        // Calculate prevented outages from historical tracking data
        const preventedData = calculatePreventedOutages();
        const preventedOutages = preventedData.total;
        const hasHistoricalData = preventedData.highRiskPredictions > 0;
        
        setMetrics([
          {
            title: "High Risk Sections",
            value: totalHighRisk.toString(),
            change: `${criticalRiskCount} critical, ${highRiskCount} high`,
            icon: AlertTriangle,
            trend: "up",
            color: "text-red-500"
          },
          {
            title: "Prediction Accuracy (Kerarapon)",
            value: "91.4%",
            change: "Model accuracy",
            icon: TrendingUp,
            trend: "up",
            color: "text-green-500"
          },
          {
            title: "Active Predictions (Kerarapon)",
            value: activePredictions.toString(),
            change: `${validResults.length} sections monitored`,
            icon: Zap,
            trend: "up",
            color: "text-blue-500"
          },
          {
            title: "Prevented Outages (Kerarapon)",
            value: hasHistoricalData ? preventedOutages.toString() : "N/A",
            change: hasHistoricalData 
              ? `From ${preventedData.highRiskPredictions} high-risk predictions`
              : "Tracking in progress - data needed",
            icon: TrendingDown,
            trend: "down",
            color: "text-green-500"
          }
        ]);
      })
      .catch(err => {
        console.error("Failed to fetch metrics:", err);
      });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {metric.title}
              </CardTitle>
              <Icon className={`w-4 h-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                {metric.change}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}