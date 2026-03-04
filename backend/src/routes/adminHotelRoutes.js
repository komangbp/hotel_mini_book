const express = require("express");
const router = express.Router();
const adminHotelController = require("../controllers/adminHotelController");

router.post("/hotels", adminHotelController.createHotel);
router.get("/hotels", adminHotelController.getAllHotels);

module.exports = router;