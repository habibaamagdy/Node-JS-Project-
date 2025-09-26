const express = require("express");

const router = express.Router();
const DoctorsController = require("../controllers/DoctorsController");
// get all users
// register
//login

// GET
router.get("/", DoctorsController.getAllDoctors);
// get doctor by id
router.get("/:id", DoctorsController.getDoctorById);

// update doctor
router.patch("/:id", DoctorsController.updateDoctor);

// delete doctor
router.delete("/:id", DoctorsController.deleteDoctor);


module.exports = router;
