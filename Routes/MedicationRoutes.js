const express = require("express");
const router = express.Router();
const MedicationController = require("../controllers/medicationController");


// Add medication
router.post("/", MedicationController.AddMedication);
router.get("/", MedicationController.GetAllMedications);  
router.get("/patient/:id", MedicationController.GetMedicationsByPatient);           
module.exports = router;
