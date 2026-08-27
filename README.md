# SentinelGrid — Frontend

Admin dashboard for SentinelGrid, a real-time infrastructure monitoring platform. Monitors personnel, vehicles, sensors, alerts, and analytics for a simulated facility.

## Tech Stack
- React + Vite
- REST API integration (Spring Boot backend)

## Features (Personnel module)
- Live data fetched from backend REST API
- Search by name/ID
- Filter by department and status
- Status badges (Active / Offline / Away / Unknown)
- Loading and error states

## Running locally

1. Make sure the backend is running first: [sentinelgrid-core](https://github.com/Nikhil20237/sentinelgrid-core) on `http://localhost:8080`

2. Install and run:
```bash
npm install
npm run dev
```

App runs on `http://localhost:5173`

## Roadmap
- [x] Personnel monitoring (CRUD-ready UI)
- [ ] Vehicle monitoring
- [ ] Sensor monitoring
- [ ] Alerts & anomaly detection
- [ ] Real-time dashboard analytics
