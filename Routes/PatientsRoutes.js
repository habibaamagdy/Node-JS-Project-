const express = require("express");
const patientValidation = require("../middleware/patientValidation");
const PatientsController = require("../controllers/patientController");
const verifyToken = require("../middleware/verifyToken");
const router = express.Router();

// Routes
router.get("/test", PatientsController.TestRoute);
// CREATE patient
router.post("/", verifyToken, patientValidation, PatientsController.AddPatient);
// GET all patients
router.get("/",  PatientsController.GetAllPatients);

// GET patient by ID
router.get("/:id", verifyToken, PatientsController.GetById);

router.patch("/:ID", verifyToken, PatientsController.UpdatePatient);
router.delete("/:id", verifyToken, PatientsController.DeletePatient);




module.exports = router;
