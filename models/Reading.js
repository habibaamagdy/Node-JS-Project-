const mongoose = require("mongoose");

const readingSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      require: true,
    },
    date: {
      type: Date,
      default: Date.now,
      get: (val) => val.toLocaleDateString("en-GB"),
    },
  },
  { timestamps: true, toJSON: { getters: true }, toObject: { getters: true } }
);

module.exports = mongoose.model("Reading", readingSchema);
