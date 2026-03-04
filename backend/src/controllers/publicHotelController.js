const pool = require("../config/db");

// pencarian hotels by city, date, and guest count
exports.searchHotels = async (req, res) => {
  try {
    const { city, checkIn, checkOut, guests } = req.query;

    if (!city || !checkIn || !checkOut || !guests) {
      return res.status(400).json({ message: "Parameter tidak lengkap" });
    }

    const query = `
      SELECT DISTINCT h.id, h.name, h.city
      FROM hotels h
      JOIN rooms r ON r.hotel_id = h.id
      WHERE h.city = ?
      AND r.capacity >= ?
      AND r.id NOT IN (
          SELECT b.room_id
          FROM bookings b
          WHERE NOT (
              b.check_out <= ? OR
              b.check_in >= ?
          )
      )
    `;

    const [rows] = await pool.execute(query, [
      city,
      guests,
      checkIn,
      checkOut
    ]);

    return res.json(rows);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


// get hotel detail jika ada room yang available
exports.getHotelDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const { checkIn, checkOut, guests } = req.query;

    // 1️⃣ Ambil hotel
    const [hotel] = await pool.execute(
      "SELECT * FROM hotels WHERE id = ?",
      [id]
    );

    if (hotel.length === 0) {
      return res.status(404).json({ message: "Hotel tidak ditemukan" });
    }

    // 2️⃣ Ambil available rooms
    const roomQuery = `
      SELECT r.*
      FROM rooms r
      WHERE r.hotel_id = ?
      AND r.capacity >= ?
      AND r.id NOT IN (
          SELECT b.room_id
          FROM bookings b
          WHERE NOT (
              b.check_out <= ? OR
              b.check_in >= ?
          )
      )
    `;

    const [rooms] = await pool.execute(roomQuery, [
      id,
      guests,
      checkIn,
      checkOut
    ]);

    // 3️⃣ Hitung total price
    const nights =
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

    const roomsWithPrice = rooms.map(room => ({
      ...room,
      total_price: room.price_per_night * nights
    }));

    return res.json({
      hotel: hotel[0],
      rooms: roomsWithPrice
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};