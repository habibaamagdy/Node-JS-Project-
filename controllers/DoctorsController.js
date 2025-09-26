const Doctor = require("../models/Doctor");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../utils/AppError");
const httpStatusText = require("../utils/httpStatusText");

// Get all doctors
const getAllDoctors = asyncWrapper(async (req, res, next) => {
  const doctors = await Doctor.find({}, { __v: false, password: false });
  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: { doctors },
  });
});

// Get doctor by ID
const getDoctorById = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const doctor = await Doctor.findById(id, {
    __v: false,
    password: false,
  }).populate("patients");

  if (!doctor) {
    const error = AppError.create("Doctor not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: { doctor },
  });
});

// Update doctor
const updateDoctor = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const updatedDoctor = await Doctor.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedDoctor) {
    const error = AppError.create("Doctor not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: { doctor: updatedDoctor },
  });
});

// Delete doctor
const deleteDoctor = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const deletedDoctor = await Doctor.findByIdAndDelete(id);

  if (!deletedDoctor) {
    const error = AppError.create("Doctor not found", 404, httpStatusText.FAIL);
    return next(error);
  }

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    message: "Doctor deleted successfully",
  });
});

module.exports = {
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};
