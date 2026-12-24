import { CloudSun, ExternalLink } from "lucide-react";
import WeatherPage from "./pages/WeatherPage";

export default function App() {
  return <div className="solo-shell">
    <header className="solo-header">
      <div className="solo-brand"><div className="solo-brand-mark"><CloudSun size={20}/></div><div><b>Weather Dashboard</b><small>PROJECT 06 · LIVE FORECAST</small></div></div>
      <div className="solo-header-right"><span className="solo-api-status"><i/> OPEN-METEO API</span><a className="solo-header-note" href="https://open-meteo.com/en/docs" target="_blank" rel="noreferrer">API docs <ExternalLink size={12}/></a></div>
    </header>
    <main className="solo-main"><WeatherPage/></main>
    <footer className="solo-footer"><span>Weather Dashboard · React + Open-Meteo</span><span>Ob-havo ma'lumotlari API orqali olinadi; internet talab qilinadi.</span></footer>
  </div>;
}
