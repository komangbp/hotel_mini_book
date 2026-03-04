const Joi = require("joi");

const createHotelSchema = Joi.object({
  name: Joi.string().min(3).required(),
  city: Joi.string().min(3).required(),
  address: Joi.string().allow(""),
  description: Joi.string().allow("")
});

module.exports = {
  createHotelSchema
};