const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const AppError = require("../utils/AppError");
const httpStatusText = require("../utils/httpStatusText");
const fs =require("fs")
const path = require('path')
const updateProfile = async (req, res, next) => {
  try {
    const patientId = req.user.id;
    const { name, doctorEmail } = req.body;

    let updateData = {};

    if (name) updateData.name = name;

    if (doctorEmail) {
      const doctor = await Doctor.findOne({ email: doctorEmail });
      if (!doctor) {
        return next(
          AppError.create("Doctor not found", 404, httpStatusText.FAIL)
        );
      }
      updateData.doctor = doctor._id;
    }

    if (req.file) {
      const patient = await Patient.findById(patientId);
      // delete old image and add new one 
      if (patient && patient.avatar) {
        const oldPath = path.join(__dirname, "..", "uploads", patient.avatar);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath); // to delete old photo
        }
      }
      updateData.avatar = req.file.filename;
    }
    const updatedPatient = await Patient.findByIdAndUpdate(
      patientId,
      updateData,
      { new: true, runValidators: true }
    ).select("-password -__v -createdAt -updatedAt");

    res.status(200).json({
      status: httpStatusText.SUCCESS,
      data: updatedPatient,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { updateProfile };
