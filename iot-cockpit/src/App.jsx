import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import 'bootstrap/dist/css/bootstrap.min.css';

// Connect to the Node.js backend
const socket = io('http://localhost:5000');

function App() {
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    // 1. Fetch historical data when the dashboard first loads
    fetch('http://localhost:5000/api/history')
      .then((response) => response.json())
      .then((data) => {
        // Reverse the array so the oldest data is on the left of the chart
        setSensorData(data.reverse());
      })
      .catch((error) => console.error('Error fetching history:', error));

    // 2. Listen for live updates via WebSocket
    socket.on('live_update', (newData) => {
      setSensorData((prevData) => {
        const updatedData = [...prevData, newData];
        // Keep only the last 50 data points so the browser doesn't slow down
        return updatedData.slice(-50);
      });
    });

    // Cleanup the connection when the user leaves the page
    return () => socket.off('live_update');
  }, []);

  return (
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col">
          <h1 className="text-center text-dark fw-bold">Telemetry Dashboard</h1>
          <p className="text-center text-muted">Real-time altitude and temperature monitoring</p>
        </div>
      </div>
      
      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-secondary mb-4">Live Flight & Environment Data</h5>
              
              {/* The Recharts Graph */}
              <div style={{ height: '400px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sensorData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="recorded_at" 
                      tickFormatter={(tick) => new Date(tick).toLocaleTimeString()} 
                      minTickGap={30}
                    />
                    <YAxis yAxisId="left" label={{ value: 'Altitude (m)', angle: -90, position: 'insideLeft' }} />
                    <YAxis yAxisId="right" orientation="right" label={{ value: 'Temp (°C)', angle: 90, position: 'insideRight' }} />
                    <Tooltip labelFormatter={(label) => new Date(label).toLocaleTimeString()} />
                    <Legend verticalAlign="top" height={36}/>
                    
                    <Line yAxisId="left" type="monotone" dataKey="altitude" stroke="#0d6efd" strokeWidth={3} name="Altitude (m)" dot={false} activeDot={{ r: 8 }} />
                    <Line yAxisId="right" type="monotone" dataKey="temperature" stroke="#dc3545" strokeWidth={3} name="Temperature (°C)" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;