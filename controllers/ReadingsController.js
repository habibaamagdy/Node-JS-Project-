const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../utils/AppError");
const httpStatusText = require("../utils/httpStatusText");
const Patient = require("../models/Patient");
const Reading = require("../models/Reading");



const CreateReading= asyncWrapper(async (req, res, next) => {
    const { patient, type, value, date } = req.body;
if (req.user.id.toString() !== patient.toString()) {
  const error = AppError.create(
    "You are not allowed to add readings for another patient",
    403,
    httpStatusText.FAIL
  );
  return next(error);
}
    const existingPatient = await Patient.findById(patient);
    if (!existingPatient) {
      const error = AppError.create(
        "Patient is not registered, please check patient ID",
        400,
        httpStatusText.FAIL
      );
      return next(error);
    }

    const reading = await Reading.create({ patient, type, value, date });

    // connect reading with patients
    existingPatient.readings.push(reading._id);
    await existingPatient.save();

    res.status(201).json({
      status: httpStatusText.SUCCESS,
      data: reading,
    });
  })
const GetAllReadings=   asyncWrapper(async (req, res) => {
    const reading = await Reading.find(
      {},
      { __v: false, createdAt: false, updatedAt: false, _id: false }
    )
      .populate("patient", "name email -_id")
      .where("patient")
      .ne(null);
    res.status(200).json({ status: httpStatusText.SUCCESS, data: reading });
  })
const GetReadingById = asyncWrapper(async (req, res, next) => {
  const patient = await Patient.findById(req.params.id).populate({
    path: "readings",
    select: "-__v -createdAt -updatedAt -_id",
  });
  if (req.user.id.toString() !== req.params.id.toString()) {
    return next(AppError.create("Not allowed ", 403, httpStatusText.FAIL));
  }
  if (!patient) {
    const error = AppError.create(
      "Patient not found",
      404,
      httpStatusText.FAIL
    );
    return next(error);
  }

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: patient.readings,
  });
});

module.exports = {
  CreateReading,
  GetAllReadings,
  GetReadingById,
};
