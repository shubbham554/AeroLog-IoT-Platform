const express = require('express');
const mysql = require('mysql2');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

// 1. App & Server Setup
const app = express();
app.use(cors());
app.use(express.json());
const server = http.createServer(app);

// 2. WebSocket Setup for real-time data
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// 3. Connect to your XAMPP MySQL Database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // XAMPP default username
    password: '',      // XAMPP default password is blank
    database: 'iot_dashboard' // The database you created in phpMyAdmin
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Successfully connected to XAMPP MySQL Database!');
});

// 4. REST API: Fetch history (React will use this to draw charts)
app.get('/api/history', (req, res) => {
    const query = 'SELECT * FROM sensor_logs ORDER BY recorded_at DESC LIMIT 50';
    db.query(query, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 5. WebSocket: Listen for live hardware data
io.on('connection', (socket) => {
    console.log('A dashboard or sensor connected:', socket.id);

    // When your hardware sends data, it triggers this:
    socket.on('hardware_data', (data) => {
        console.log('Received live data:', data);

        // Save it to MySQL
        const query = 'INSERT INTO sensor_logs (device_id, temperature, altitude) VALUES (?, ?, ?)';
        db.query(query, [data.device_id, data.temperature, data.altitude], (err, result) => {
            if (err) {
                console.error('Database Error:', err);
                return;
            }
            
            // Instantly broadcast the data to the React frontend
            io.emit('live_update', {
                id: result.insertId,
                ...data,
                recorded_at: new Date()
            });
        });
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

// 6. Start the Server
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Node.js IoT Server is running on http://localhost:${PORT}`);
});