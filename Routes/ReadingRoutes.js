const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const ReadingController = require("../controllers/ReadingsController");

router.post("/", verifyToken, ReadingController.CreateReading);
//get all readings
router.get("/", verifyToken, ReadingController.GetAllReadings);
// get readings by id
router.get("/:id", verifyToken, ReadingController.GetReadingById);

module.exports = router;
