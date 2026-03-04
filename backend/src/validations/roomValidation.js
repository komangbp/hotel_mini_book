const Joi = require("joi");

const createRoomSchema = Joi.object({
  hotel_id: Joi.number().integer().required(),
  name: Joi.string().min(2).required(),
  capacity: Joi.number().integer().min(1).required(),
  price_per_night: Joi.number().positive().required(),
  total_rooms: Joi.number().integer().min(1).required()
});

module.exports = {
  createRoomSchema
};