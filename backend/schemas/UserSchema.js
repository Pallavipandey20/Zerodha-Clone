const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true },
    phone: String,
    password: String,
  },
  { timestamps: true },
);

module.exports = UserSchema;
