const pool = require("../config/db");
const { v4: uuidv4 } = require("uuid");

exports.createBooking = async (req, res) => {
  const connection = await pool.getConnection();

  try {
    const { roomId, fullName, email, checkIn, checkOut } = req.body;

    await connection.beginTransaction();

    // 🔒 Lock room untuk mencegah race condition
    const [room] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ? FOR UPDATE",
      [roomId]
    );

    if (room.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Room tidak ditemukan" });
    }

    // 🔁 Recheck availability
    const [conflict] = await connection.execute(
      `
      SELECT * FROM bookings
      WHERE room_id = ?
      AND NOT (
        check_out <= ? OR
        check_in >= ?
      )
      `,
      [roomId, checkIn, checkOut]
    );

    if (conflict.length > 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Room sudah dibooking di tanggal tersebut" });
    }

    // 💰 Hitung total price
    const nights =
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

    const totalPrice = nights * room[0].price_per_night;

    // 🎟 Generate UUID
    const bookingReference = uuidv4();

    // 📝 Insert booking
    await connection.execute(
      `
      INSERT INTO bookings
      (booking_reference, room_id, full_name, email, check_in, check_out, total_price)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        bookingReference,
        roomId,
        fullName,
        email,
        checkIn,
        checkOut,
        totalPrice
      ]
    );

    await connection.commit();

    return res.status(201).json({
      message: "Booking berhasil",
      bookingReference
    });

  } catch (err) {
    await connection.rollback();
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  } finally {
    connection.release();
  }
};

exports.getAllBookings = async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM bookings ORDER BY created_at DESC");
  res.json(rows);
};