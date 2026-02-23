# AeroLog: Intelligent Flight Telemetry Platform ✈️

A full-stack, decoupled IoT architecture designed to track, visualize, and manage real-time flight dynamics and environmental data for RC aircraft and remote sensors. 

## 🛠️ Tech Stack Demonstrated
* **Frontend Cockpit:** React, Vite, Recharts, Bootstrap, HTML5, CSS3
* **Backend Engine:** Node.js, Express, Socket.io (WebSockets)
* **Database:** MySQL
* **Public Portal:** WordPress, Custom PHP Plugin, jQuery
* **Hardware Simulation:** JavaScript

## 🚀 System Architecture
1. **The Portal:** A WordPress front-end utilizing a custom PHP plugin and jQuery to bridge users to the dashboard.
2. **The Real-Time Engine:** A Node.js WebSocket server receiving live telemetry (altitude, temperature) from flight hardware.
3. **The Cockpit:** A React Single Page Application (SPA) instantly graphing flight dynamics data as it flows into the MySQL database.

## ⚙️ How to Run Locally
1. **Database:** Import `database_schema.sql` into a local MySQL instance (e.g., XAMPP).
2. **Backend:** Navigate to `/backend`, run `npm install`, then `node server.js`.
3. **Frontend:** Navigate to `/frontend`, run `npm install`, then `npm run dev`.
4. **Simulator:** Run `node simulator.js` inside the backend folder to begin transmitting simulated flight data.