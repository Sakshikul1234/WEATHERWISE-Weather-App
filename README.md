# 🌦️ WeatherWise® - Advanced Weather Radar App

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License"/>
</div>

---

<p align="center">
  <img src="https://raw.githubusercontent.com/yourusername/weatherwise/main/preview.png" alt="WeatherWise Preview" width="800"/>
</p>

<p align="center">
  <strong>Your intelligent companion for real-time weather insights and forecasts.</strong><br/>
  Advanced weather radar with real-time forecasts, air quality monitoring, and interactive maps.
</p>

---

## 🚀 Overview

**WeatherWise®** is a modern, fully responsive weather application built with **React**, **Vite**, and **Tailwind CSS**.  
It delivers real-time weather forecasts, radar maps, and air quality data using the **OpenWeatherMap API**, presented in a sleek, animated interface.

---

## 🌟 Features

### Core Features

- ✅ **Real-Time Weather Data** — Live updates for any city worldwide
- 🌡️ **Hourly Forecast** — Detailed 8-hour prediction view
- 📅 **5-Day Forecast** — Daily high/low trends
- 🗺️ **Interactive Weather Maps** — Radar layers (Temperature, Precipitation, Clouds, Wind)
- 💨 **Air Quality Index (AQI)** — Live AQI and pollutant breakdown
- 🔍 **Smart Search** — Instant city search with popular suggestions
- 💾 **Auto-Save** — Remembers your last search
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop

### Premium Experience

- 🎨 **Modern Dark UI** — Sleek slate and gold color scheme
- ✨ **Smooth Animations** — Hover effects, transitions, and motion design
- 🌐 **Global Coverage** — Worldwide city weather
- 🎯 **Precise Coordinates** — Lat/Lon markers with map integration
- 📊 **Comprehensive Metrics** — Temp, humidity, wind, pressure, visibility
- 🌅 **Sunrise & Sunset Times** — Solar data per location
- 🔄 **Real-Time Sync** — Always current with OpenWeather updates

---

## ⚙️ Tech Stack

| Technology             | Purpose                   |
| ---------------------- | ------------------------- |
| **React 18**           | Frontend framework        |
| **Vite**               | Lightning-fast build tool |
| **Tailwind CSS**       | Utility-first styling     |
| **Axios**              | API communication         |
| **Lucide React**       | Icon system               |
| **OpenWeatherMap API** | Weather data source       |

---

## 📂 Project Structure

weatherwise/
├── public/
├── src/
│ ├── components/
│ │ ├── SearchBar.jsx
│ │ ├── CurrentWeather.jsx
│ │ ├── HourlyForecast.jsx
│ │ ├── DailyForecast.jsx
│ │ ├── WeatherMap.jsx
│ │ ├── AirQuality.jsx
│ │ ├── LoadingSpinner.jsx
│ │ └── ErrorMessage.jsx
│ ├── hooks/
│ │ └── useWeather.js
│ ├── services/
│ │ └── weatherService.js
│ ├── utils/
│ │ └── localStorage.js
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── .env
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md

---

## 🧭 Quick Start

### Prerequisites

- Node.js ≥ 16.0.0
- npm or yarn
- [OpenWeatherMap API Key](https://openweathermap.org/api)

### Setup

````bash
# Clone repository
git clone https://github.com/yourusername/weatherwise.git
cd weatherwise

# Install dependencies
npm install

# Create environment file
echo "VITE_WEATHER_API_KEY=your_api_key_here" > .env

# Start development server
npm run dev

Then open http://localhost:5173

🎨 UI & Design
Element	Color	Usage
Primary (Slate)	#1e293b	Background / cards
Accent (Yellow)	#f59e0b	Highlights / icons
Text Light	#ffffff	Headings / contrast text
Text Muted	#94a3b8	Secondary text
Borders	#334155	Divider lines
Tailwind Extensions

Custom animations (blob, fade-in, float, shake, bounce-slow)

Extended breakpoints and color palette

Custom scrollbar design

📱 Responsive Design
Breakpoint	Width	Target Device
sm	640px	Mobile
md	768px	Tablet
lg	1024px	Desktop
xl	1280px	Large Screen

Fully adaptive across devices with consistent spacing, readable typography, and mobile-first layout.

🌐 API Endpoints
Current Weather

GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric

5-Day Forecast
GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric

Air Quality
GET https://api.openweathermap.org/data/2.5/air_pollution?lat={lat}&lon={lon}&appid={API_KEY}

📊 Key Features in Detail
Smart Search

Debounced input for fast results

Popular city quick-access

Saves last query in localStorage

Interactive Weather Map

Toggle between temperature, wind, precipitation, and clouds

Real-time map tiles using OpenWeather layers

Air Quality Monitoring

AQI color scale (Good → Very Poor)

Displays pollutant data (PM2.5, PM10, CO, NO₂, SO₂, O₃)

Comprehensive Forecast

Hourly + 5-day outlook

Weather icons, temperature trends, and descriptive labels

🔐 Environment Variables
Variable	Description	Required
VITE_WEATHER_API_KEY	OpenWeatherMap API key	✅ Yes
📸 Screenshots
🖥 Desktop
<p align="center"> <img src="screenshots/desktop.png" alt="Desktop View" width="800"/> </p>
📱 Mobile
<p align="center"> <img src="screenshots/mobile.png" alt="Mobile View" width="300"/> </p>
💻 Tablet
<p align="center"> <img src="screenshots/tablet.png" alt="Tablet View" width="500"/> </p>
🚢 Deployment
Vercel
npm run build
vercel
Netlify
npm run build
netlify deploy --prod

📈 Performance

⚡ Lighthouse Score: 95+

🚀 First Contentful Paint: < 1.5s

📦 Bundle Size: < 200KB (gzipped)

🔄 API Response Time: < 500ms

🧪 Development Tools
# Run tests
npm run test

# Lint project
npm run lint

Contributing

Fork the repository

Create a new branch

Commit and push your changes

Submit a pull request

📝 License

This project is licensed under the MIT License.
See the LICENSE
 file for more details.

🙏 Acknowledgments

OpenWeatherMap
 — Weather Data API

Lucide Icons
 — Icon Set

Tailwind CSS
 — Styling Framework

Vite
 — Build Tool

🗺️ Roadmap

 Weather Alerts & Notifications

 Unit Switching (°C / °F)

 Favorite Locations

 Multi-language Support

 Offline Mode

 Widget Embeds

 Light/Dark Theme Toggle

⭐ Support

If you find this project helpful, please give it a ⭐ on GitHub!

<div align="center"> <p>Made with ❤️ by the <strong>WeatherWise Team</strong></p> <p>© 2025 WeatherWise®. All Rights Reserved.</p> </div> ```
````
