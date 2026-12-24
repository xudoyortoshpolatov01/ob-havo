import { useEffect, useState } from "react";
import { Search, MapPin, Wind, Droplets, Gauge, Sunrise, Sunset, Cloud, Sun, CloudRain, CloudSnow, RefreshCw, ThermometerSun } from "lucide-react";
import { readStorage, writeStorage, STORAGE_KEYS } from "../utils/storage";

const weatherLabel = code => {
  if (code === 0) return ["Ochiq quyoshli", "sun"];
  if ([1,2,3].includes(code)) return ["Bulutli", "cloud"];
  if ([45,48].includes(code)) return ["Tuman", "cloud"];
  if ([51,53,55,56,57,61,63,65,80,81,82].includes(code)) return ["Yomg'ir", "rain"];
  if ([71,73,75,77,85,86].includes(code)) return ["Qor", "snow"];
  if ([95,96,99].includes(code)) return ["Momaqaldiroq", "rain"];
  return ["Ob-havo", "cloud"];
};
const WeatherIcon = ({ type, size = 25 }) => {
  const C = type === "sun" ? Sun : type === "rain" ? CloudRain : type === "snow" ? CloudSnow : Cloud;
  return <C size={size}/>;
};

export default function WeatherPage() {
  const [city, setCity] = useState(() => readStorage(STORAGE_KEYS.city, "Tashkent"));
  const [input, setInput] = useState(city);
  const [weather, setWeather] = useState(null);
  const [place, setPlace] = useState({ name: city, country: "Uzbekistan" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadWeather = async (searchCity = city) => {
    setLoading(true); setError("");
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchCity)}&count=1&language=en&format=json`);
      if (!geoRes.ok) throw new Error("Shahar qidirish xizmati javob bermadi.");
      const geo = await geoRes.json();
      const loc = geo.results?.[0];
      if (!loc) throw new Error("Shahar topilmadi. Inglizcha nom bilan qayta urinib ko'ring.");
      const params = new URLSearchParams({
        latitude: loc.latitude, longitude: loc.longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
        hourly: "temperature_2m,precipitation_probability,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max",
        timezone: "auto", forecast_days: "7"
      });
      const forecastRes = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
      if (!forecastRes.ok) throw new Error("Ob-havo API javob bermadi.");
      const data = await forecastRes.json();
      setWeather(data);
      setPlace({ name: loc.name, country: loc.country || loc.country_code || "" });
      setCity(loc.name); setInput(loc.name); writeStorage(STORAGE_KEYS.city, loc.name);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || "Ma'lumotlarni yuklashda xatolik yuz berdi.");
    } finally { setLoading(false); }
  };

  useEffect(() => { loadWeather(city); }, []);

  const submit = e => { e.preventDefault(); if (input.trim()) loadWeather(input.trim()); };
  const current = weather?.current;
  const today = weather?.daily;
  const nowHourIndex = weather?.hourly?.time?.findIndex(t => new Date(t).getHours() >= new Date().getHours()) ?? 0;
  const hourlyStart = nowHourIndex < 0 ? Math.max(0, (weather?.hourly?.time?.length || 8) - 8) : nowHourIndex;
  const hourly = weather?.hourly?.time?.slice(hourlyStart, hourlyStart + 8) || [];

  return <div className="page-stack">
    <div className="page-intro-row"><div><div className="eyebrow">LIVE WEATHER · OPEN-METEO API</div><h2>Weather overview</h2><p>Real-time ob-havo va 7 kunlik prognoz.</p></div><button className="outline-btn" onClick={() => loadWeather()}><RefreshCw size={15}/> Yangilash</button></div>
    <div className="weather-search-row"><form onSubmit={submit} className="weather-search"><Search size={17}/><input value={input} onChange={e => setInput(e.target.value)} placeholder="Shahar nomini kiriting..."/><button>Qidirish</button></form><div className="weather-location"><MapPin size={15}/>{place.name}, {place.country}</div></div>
    {error && <div className="api-error">{error} <button onClick={() => loadWeather(input)}>Qayta urinish</button></div>}
    {loading && !weather ? <div className="loading-panel"><div className="loader"/><b>Ob-havo ma'lumotlari yuklanmoqda...</b><span>Open-Meteo API bilan bog'lanilmoqda</span></div> : null}
    {weather && current && <>
      <section className="weather-hero">
        <div className="weather-current">
          <div><span className="weather-pill"><span/> LIVE CONDITIONS</span><h3>{place.name}</h3><p>{new Date(current.time).toLocaleDateString("uz-UZ",{weekday:"long",day:"numeric",month:"long"})}</p><div className="weather-temp">{Math.round(current.temperature_2m)}°<small>C</small></div><b className="weather-description">{weatherLabel(current.weather_code)[0]}</b><div className="feels-like">His qilinishi: {Math.round(current.apparent_temperature)}°C</div></div>
          <div className="weather-sun"><WeatherIcon type={weatherLabel(current.weather_code)[1]} size={100}/><div className="sun-decoration">✦</div></div>
          <div className="weather-source">Data provided by Open-Meteo</div>
        </div>
        <div className="weather-highlights">
          <div className="highlight-title"><div><span className="eyebrow">BUGUNGI KO'RSATKICHLAR</span><h3>Weather details</h3></div><ThermometerSun size={20}/></div>
          <div className="highlight-grid">
            <div><span><Droplets/> Namlik</span><b>{current.relative_humidity_2m}%</b><small>Relative humidity</small></div>
            <div><span><Wind/> Shamol</span><b>{Math.round(current.wind_speed_10m)} <small>km/h</small></b><small>Wind speed</small></div>
            <div><span><Gauge/> Yog'ingarchilik</span><b>{current.precipitation} <small>mm</small></b><small>Precipitation</small></div>
            <div><span><Sunrise/> UV indeks</span><b>{today.uv_index_max?.[0] ?? "—"}</b><small>Today's maximum</small></div>
          </div>
          <div className="sun-times"><div><Sunrise size={18}/><span>Quyosh chiqishi</span><b>{today.sunrise?.[0] ? new Date(today.sunrise[0]).toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit"}) : "—"}</b></div><div><Sunset size={18}/><span>Quyosh botishi</span><b>{today.sunset?.[0] ? new Date(today.sunset[0]).toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit"}) : "—"}</b></div></div>
        </div>
      </section>
      <section className="panel-card forecast-panel"><div className="panel-heading"><div><h3>7 kunlik prognoz</h3><p>Haftalik ob-havo holati</p></div><span className="api-live-dot">API LIVE</span></div><div className="forecast-grid">{today.time.map((day,i)=>{const [label,type]=weatherLabel(today.weather_code[i]);return <div className={`forecast-day ${i===0?"today":""}`} key={day}><span>{i===0?"Bugun":new Date(day).toLocaleDateString("uz-UZ",{weekday:"short"})}</span><WeatherIcon type={type} size={24}/><small>{label}</small><b>{Math.round(today.temperature_2m_max[i])}° <i>{Math.round(today.temperature_2m_min[i])}°</i></b></div>})}</div></section>
      <section className="panel-card hourly-panel"><div className="panel-heading"><div><h3>Soatlik prognoz</h3><p>Keyingi soatlardagi harorat</p></div></div><div className="hourly-grid">{hourly.map((time)=>{const i=weather.hourly.time.indexOf(time);return <div key={time}><span>{new Date(time).toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit"})}</span><WeatherIcon type={weatherLabel(weather.hourly.weather_code[i])[1]} size={20}/><b>{Math.round(weather.hourly.temperature_2m[i])}°</b><small>{weather.hourly.precipitation_probability[i] ?? 0}%</small></div>})}</div></section>
    </>}
    <div className="data-footnote"><span><i/> API ulanishi</span><span>{lastUpdated ? `Oxirgi yangilanish: ${lastUpdated.toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit"})}` : "Ma'lumot kutilyapti"}</span><span>Open-Meteo · API key talab qilinmaydi</span></div>
  </div>;
}
