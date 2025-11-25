import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { MapPin, Clock, TrendingUp } from "lucide-react";

const SECTIONS = [
  { id: "KR-001", name: "Kerarapon 14 Transformer" },
  { id: "KR-002", name: "Kerarapon Road A Feeder" },
  { id: "KR-003", name: "Kerarapon 15 Block B" },
  { id: "KR-004", name: "Kerarapon 16 Section" },
  { id: "KR-005", name: "Kerarapon Block B Substation" },
  { id: "KR-006", name: "Kerarapon Road A Junction" }
];

const makeFeaturesForSection = (section) => ({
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

const getStatus = (risk) => {
  if (risk >= 0.80) return "critical";
  if (risk >= 0.60) return "high";
  if (risk >= 0.40) return "medium";
  return "low";
};

export function PredictionTable() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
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
        return {
          id: section.id,
          location: section.name,
          riskScore: Math.round(data.outage_risk * 100),
          status: getStatus(data.outage_risk),
          confidence: Math.round(data.outage_risk * 100),
          timeToOutage: "--",
          cause: "Weather"
        };
      } catch (err) {
        console.error(`Error fetching prediction for ${section.name}:`, err);
        // Return a placeholder row with error info
        return {
          id: section.id,
          location: section.name,
          riskScore: 0,
          status: "low",
          confidence: 0,
          timeToOutage: "Error",
          cause: "API Error"
        };
      }
    }))
      .then(setRows)
      .catch((err) => {
        console.error("Failed to fetch predictions:", err);
        setError("Failed to connect to prediction API. Make sure the backend server is running on http://127.0.0.1:8000");
      })
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "high":
        return <Badge className="bg-orange-500 hover:bg-orange-600">High</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium</Badge>;
      case "low":
      default:
        return <Badge variant="outline">Low</Badge>;
    }
  };

  const getRiskColor = (score) => {
    if (score >= 80) return "text-red-600";
    if (score >= 60) return "text-orange-600";
    if (score >= 40) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Detailed Predictions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Risk Score</TableHead>
              <TableHead>Time to Outage</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Cause</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  Loading predictions...
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-red-600">
                  {error}
                  <br />
                  <span className="text-sm text-muted-foreground mt-2 block">
                    Start the backend server with: cd backend && python -m uvicorn main:app --reload
                  </span>
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  No predictions available
                </TableCell>
              </TableRow>
            ) : (
              rows.map((prediction) => (
                <TableRow key={prediction.id}>
                  <TableCell className="text-sm text-muted-foreground">
                    {prediction.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      {prediction.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`${getRiskColor(prediction.riskScore)}`}>
                      {prediction.riskScore}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      {prediction.timeToOutage}
                    </div>
                  </TableCell>
                  <TableCell>{prediction.confidence}%</TableCell>
                  <TableCell>
                    <Badge variant="outline">{prediction.cause}</Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(prediction.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        Act
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}