const { io } = require("socket.io-client");

// Connect to your local Node.js server
const socket = io("http://localhost:5000");

// Starting parameters for our simulated RC Plane
let altitude = 50.0; // Starting at 50 meters
const groundTemp = 30.0; // 30°C at ground level
const lapseRate = 0.0065; // Temperature drops 0.0065°C per meter

socket.on("connect", () => {
    console.log("✈️  Simulated RC Plane Connected to Mission Control!");
    console.log("Commencing telemetry transmission...");

    // Send a new data point every 2 seconds
    setInterval(() => {
        // 1. Simulate flight dynamics (climbing with some turbulence)
        const altitudeChange = (Math.random() * 15) - 2; // mostly climbs, occasionally drops
        altitude += altitudeChange;
        
        // 2. Calculate temperature based on altitude
        const temperature = groundTemp - (altitude * lapseRate) + (Math.random() * 0.5 - 0.25); // Add slight sensor noise

        // 3. Package the payload
        const payload = {
            device_id: "V-Tail_Pusher_01",
            temperature: temperature.toFixed(2),
            altitude: altitude.toFixed(2)
        };

        console.log("Sending Telemetry:", payload);

        // 4. Transmit to the Node.js Server
        socket.emit("hardware_data", payload);

    }, 2000); 
});

socket.on("disconnect", () => {
    console.log("Connection lost.");
});