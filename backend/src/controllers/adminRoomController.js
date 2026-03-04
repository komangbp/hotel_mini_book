const pool = require("../config/db");
const { createRoomSchema } = require("../validations/roomValidation");

exports.createRoom = async (req, res) => {
  try {
    // 1️⃣ Validasi
    const { error, value } = createRoomSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        message: "Validation error",
        details: error.details[0].message
      });
    }

    const { hotel_id, name, capacity, price_per_night, total_rooms } = value;

    // 2️⃣ Cek apakah hotel ada
    const [hotel] = await pool.execute(
      "SELECT id FROM hotels WHERE id = ?",
      [hotel_id]
    );

    if (hotel.length === 0) {
      return res.status(404).json({
        message: "Hotel tidak ditemukan"
      });
    }

    // 3️⃣ Insert room
    const [result] = await pool.execute(
      `INSERT INTO rooms
       (hotel_id, name, capacity, price_per_night, total_rooms)
       VALUES (?, ?, ?, ?, ?)`,
      [hotel_id, name, capacity, price_per_night, total_rooms]
    );

    return res.status(201).json({
      message: "Room berhasil dibuat",
      roomId: result.insertId
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

exports.getAllRooms = async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM rooms");
  res.json(rows);
};