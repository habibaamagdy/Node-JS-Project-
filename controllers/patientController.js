const { validationResult } = require("express-validator");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../utils/AppError");
const bcrypt = require("bcryptjs");

const TestRoute = (req, res) => {
  res.send("Server is running 🚀");
};

const GetAllPatients = asyncWrapper(async (req, res) => {
  try {
    console.log(req.headers)
    const query = req.query;
    const limit = query.limit ||30;
    const page = query.page || 1;
    const skip = (page - 1) * limit;
    const patients = await Patient.find({}, { __v: false, password: false })
      .populate("doctor", "name email specialization")
      .populate("readings")
      .populate("medications")
      .limit(limit)
      .skip(skip);
    res.json({ status: httpStatusText.SUCCESS, data: patients });
  } catch (err) {
    res.status(500).json({ status: httpStatusText.FAIL, data: err.message });
  }
});

const AddPatient = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((err) => err.msg);
    const error = AppError.create(errorMessages, 400, httpStatusText.FAIL);
    return next(error);
  }
  const { name, email, password, age, gender ,doctorId } = req.body;
  const doctor = await Doctor.findById(doctorId);
  if (!doctor){
        return res.status(404).json({ message: "Doctor not found" });
  }

  const oldPatient = await Patient.findOne({ email });
  if (oldPatient) {
    const error = AppError.create(
      "Patient aleardy exists",
      400,
      httpStatusText.FAIL
    );
    return next(error);
  }
  const hashedpassword = await bcrypt.hash(password, 10);
  const patient = new Patient({
    name,
    email,
    password: hashedpassword,
    age,
    gender,
    doctor: doctor._id,
    name: doctor.name,
    email: doctor.email,
    specialization: doctor.specialization,
  });
  await patient.save();
  doctor.patients.push(patient._id);
   await doctor.save();
  const safePatient = patient.toObject();
  delete safePatient.password;
  delete safePatient.__v;
  res.status(201).json({
    status: httpStatusText.SUCCESS,
    data: safePatient,
  });
});

const GetById = asyncWrapper(async (req, res, next) => {
  const patient = await Patient.findById(req.params.id)
    .populate("doctor", "name email specialization")
    .populate("readings")
    .populate("medications");
  if (!patient) {
    const error = AppError.create(
      "not found Patient",
      404,
      httpStatusText.FAIL
    );
    return next(error);
  }
    const safePatient = patient.toObject();
    delete safePatient.password;
    delete safePatient.__v;
  return res.json({ status: httpStatusText.SUCCESS, data: safePatient });
});

const UpdatePatient = asyncWrapper(async (req, res) => {
  const { ID } = req.params;
  const updatedPatient = await Patient.findByIdAndUpdate(
    ID,
    { $set: req.body },
    { returnDocument: "after" }
  );
  if (!updatedPatient) {
    return res
      .status(404)
      .json({ status: httpStatusText.FAIL, data: "Patient not found" });
  }
      const safePatient = updatedPatient.toObject();
      delete safePatient.password;
      delete safePatient.__v;
  return res
    .status(200)
    .json({ status: httpStatusText.SUCCESS, data: safePatient });
});

const DeletePatient = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;


  const patient = await Patient.findById(id);
  if (!patient) {
    const error = AppError.create(
      "Patient not found",
      404,
      httpStatusText.FAIL
    );
    return next(error);
  }

  if (patient.doctor) {
    const doctor = await Doctor.findById(patient.doctor);
    if (doctor) {
      doctor.patients = doctor.patients.filter((pId) => pId.toString() !== id);
      await doctor.save();
    }
  }
// delete patient after delete from doctor table
  await Patient.findByIdAndDelete(id);

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: `Patient with ID ${id} deleted successfully`,
  });
});



module.exports = {
  GetById,
  AddPatient,
  GetAllPatients,
  TestRoute,
  UpdatePatient,
  DeletePatient,
};
