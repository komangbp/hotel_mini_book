const express = require("express");
const router = express.Router();
const adminRoomController = require("../controllers/adminRoomController");

router.post("/rooms", adminRoomController.createRoom);
router.get("/rooms", adminRoomController.getAllRooms);

module.exports = router;