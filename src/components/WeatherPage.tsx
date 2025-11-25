import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const API_KEY = "b2a4cd3c5723e182fb54a717acbbee92";
const LAT = -1.2921;
const LON = 36.8219;

function getIcon(code) {
  // OWM icon mapping to emoji fallback
  if (!code) return "☁️";
  if (code.startsWith("01")) return "☀️";
  if (code.startsWith("02")) return "🌤️";
  if (code.startsWith("03") || code.startsWith("04")) return "☁️";
  if (code.startsWith("09") || code.startsWith("10")) return "🌧️";
  if (code.startsWith("11")) return "⛈️";
  if (code.startsWith("13")) return "❄️";
  if (code.startsWith("50")) return "🌫️";
  return "☁️";
}

export function WeatherPage({ onBack }) {
  const [current, setCurrent] = useState();
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      const cRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${LAT}&lon=${LON}&appid=${API_KEY}&units=metric`);
      const cData = await cRes.json();
      setCurrent({
        temp: Math.round(cData.main.temp),
        condition: cData.weather[0].description,
        icon: getIcon(cData.weather[0].icon),
        wind: `${cData.wind.speed} m/s`,
        humidity: cData.main.humidity
      });
      const fRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${LAT}&lon=${LON}&appid=${API_KEY}&units=metric`);
      const fData = await fRes.json();
      // 5-day forecast: get one data point per day (at noon)
      const daysMap = {};
      fData.list.forEach(item => {
        const dt = new Date(item.dt * 1000);
        const day = dt.toLocaleDateString(undefined, { weekday: "short" });
        const hour = dt.getHours();
        if ((hour === 12 || hour === 15) && !daysMap[day]) {
          daysMap[day] = {
            day,
            temp: Math.round(item.main.temp),
            condition: item.weather[0].description,
            icon: getIcon(item.weather[0].icon)
          };
        }
      });
      // Today label for first
      const days = Object.values(daysMap);
      if (days.length > 0) days[0].day = "Today";
      setForecast(days.slice(0, 5));
      setLoading(false);
    }
    fetchWeather();
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <Button onClick={onBack} variant="outline">← Back</Button>
      <Card>
        <CardHeader>
          <CardTitle>Current Weather in Kerarapon</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div>Loading...</div>
          ) : current && (
            <div>
              <div className="flex items-center gap-6 text-3xl">
                <span>{current.icon}</span>
                <span>{current.temp}&deg;C</span>
                <span className="text-lg capitalize">{current.condition}</span>
              </div>
              <div className="mt-2 text-muted-foreground flex gap-6">
                <div>Wind: {current.wind}</div>
                <div>Humidity: {current.humidity}%</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>5-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {forecast.map((f) => (
                <div className="text-center p-2 rounded-lg bg-muted" key={f.day}>
                  <div className="text-3xl">{f.icon}</div>
                  <div className="font-bold">{f.temp}&deg;C</div>
                  <div className="text-xs">{f.day}</div>
                  <div className="text-xs text-muted-foreground capitalize">{f.condition}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
