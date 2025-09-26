const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../utils/AppError");
const httpStatusText = require("../utils/httpStatusText");
const Medication =require ("../models/Medication")
const Patient= require ("../models/Patient")


const AddMedication = asyncWrapper(async (req, res, next) => {
  const { patientId, name, dosage, frequency, startDate, endDate } = req.body;
  // chect if patient exist
  const patient = await Patient.findById(patientId);
  if (!patient) {
    const error = AppError.create(
      "Patient not found",
      404,
      httpStatusText.FAIL
    );
    return next(error);
  }
  const medication = await Medication.create({
    patient: patient._id,
    name,
    dosage,
    frequency,
    startDate,
    endDate,
  });
const populatedMedication = await Medication.findById(medication._id).populate(
  "patient",
  "name email age gender"
);
  // push medication id to patient.medications
  patient.medications.push(medication._id);
  await patient.save();

  res.status(201).json({
    status: httpStatusText.SUCCESS,
    data: medication,
  });
});

// GET all medications
const GetAllMedications = asyncWrapper(async (req, res) => {
  const medications = await Medication.find().populate(
    "patient",
    "name email age gender"
  );
  res.status(200).json({ status: httpStatusText.SUCCESS, data: medications });
});


const GetMedicationsByPatient = asyncWrapper(async (req, res, next) => {
  const patient = await Patient.findById(req.params.id).populate({
  path: "medications",
  populate: { path: "patient", select: "name email age gender" },});
  if (!patient) {
    const error = AppError.create(
      "Patient not found",
      404,
      httpStatusText.FAIL
    );
    return next(error);
  }
  res
    .status(200)
    .json({ status: httpStatusText.SUCCESS, data: patient.medications });
});


module.exports = {
  AddMedication,
  GetAllMedications,
  GetMedicationsByPatient,
};