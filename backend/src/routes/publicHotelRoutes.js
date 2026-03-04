const express = require("express");
const router = express.Router();
const publicHotelController = require("../controllers/publicHotelController");

router.get("/search", publicHotelController.searchHotels);
router.get("/:id", publicHotelController.getHotelDetail);

module.exports = router;