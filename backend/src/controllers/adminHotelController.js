const pool = require("../config/db");
const { createHotelSchema } = require("../validations/hotelValidation");

exports.createHotel = async (req, res) => {
  try {
    // 1️⃣ Validasi
    const { error, value } = createHotelSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        message: "Validation error",
        details: error.details[0].message
      });
    }

    const { name, city, address, description } = value;

    // 2️⃣ Insert ke database
    const [result] = await pool.execute(
      `INSERT INTO hotels (name, city, address, description)
       VALUES (?, ?, ?, ?)`,
      [name, city, address, description]
    );

    // 3️⃣ Response
    return res.status(201).json({
      message: "Hotel berhasil dibuat",
      hotelId: result.insertId
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

exports.getAllHotels = async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM hotels");
  res.json(rows);
};