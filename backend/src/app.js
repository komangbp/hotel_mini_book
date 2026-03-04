require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Database Connected");
    connection.release();
  } catch (err) {
    console.error("❌ Database Connection Failed:", err.message);
  }
})();

// Routes
const adminHotelRoutes = require('./routes/adminHotelRoutes');
app.use('/api/admin', adminHotelRoutes);
const adminRoomRoutes = require("./routes/adminRoomRoutes");
app.use("/api/admin", adminRoomRoutes);
const publicHotelRoutes = require("./routes/publicHotelRoutes");
app.use("/api/hotels", publicHotelRoutes);
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);

// Health Check
app.get("/", (req, res) => {
  res.json({ message: "Mini Hotel Booking API Running" });
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});