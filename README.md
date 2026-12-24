# 06 — Weather Dashboard

Mustaqil React + Vite loyiha. Open-Meteo API orqali real ob-havo prognozini oladi.

## Ishga tushirish
```bash
npm install
npm run dev
```
Production build:
```bash
npm run build
npm run preview
```

## API
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`
- API key kerak emas (Open-Meteo free non-commercial usage).
- Forecast: joriy sharoit, soatlik ko'rinish, 7 kunlik prognoz, namlik, shamol, UV va quyosh chiqishi/botishi.

## Saqlash
Oxirgi qidirilgan shahar `localStorage` ichida `wizard_weather_city` kalitida saqlanadi. Ob-havo natijalari har safar API'dan yangilanadi.

## Muhim
API'dan foydalanish uchun internet kerak. Open-Meteo bepul endpointidan tijoriy production foydalanishdan oldin ularning amaldagi shartlarini tekshiring.
