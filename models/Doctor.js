const mongoose = require("mongoose");
const validator = require("validator");
const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      unique: true,
      required: true,
      validate: [validator.isEmail, "filed must be a valid email"],
    },
    password: { type: String, required: true },
    specialization: String,
    patients: [{ type: mongoose.Schema.Types.ObjectId, ref: "Patient" }],
    token: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
