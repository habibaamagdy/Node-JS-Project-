const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true  },
    age: Number,
    gender: { type: String, enum: ["Male", "Female"] },
    chronicConditions: [String],
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    readings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Reading" }],
    medications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Medication" }],
    token: {
      type: String,
    },
     avatar:{
      type:String ,
      default:null
     }
  },
  { timestamps: true }
);
// module.exports= mongoose.model("Patients", patientSchema);
module.exports = mongoose.model("Patient", patientSchema);
