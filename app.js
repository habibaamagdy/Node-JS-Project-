require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const MedicationRoutes = require("./Routes/MedicationRoutes");
const httpStatusText = require("./utils/httpStatusText");
const Patient = require("./models/Patient");
const PatientsRoutes = require("./Routes/PatientsRoutes");
const DoctorsRoutes = require("./Routes/DoctorRoute");
const authRoutes = require("./Routes/AuthRoutes");
const readingsRoutes = require("./Routes/ReadingRoutes");
const ProfileRoutes = require("./Routes/ProfileRoutes");
const path = require("path");
const app = express();

// Connect to MongoDB
connectDB();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use("/upload", express.static("uploads"));
app.use(cors());
// Middleware
app.use(express.json());
// app.use(PatientsRoutes);
app.use("/api/patients", PatientsRoutes);
app.use("/api/doctors", DoctorsRoutes);
app.use("/api", authRoutes);
app.use("/api/readings", readingsRoutes);
app.use("/api/medications", MedicationRoutes);
app.use("/api", ProfileRoutes);
app.get("/api/test", (req, res) => {
  res.json({ message: "backend is working!" });
});

///global middelware  for not found router
app.all("*", (req, res, next) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    message: "this resourse is not available",
  });
});

//global error handler
app.use((error, req, res, next) => {
  res.status(error.statusCode || 500).json({
    status: error.statusText || httpStatusText.ERROR,
    message: error.message,
    code: error.statusCode || 500,
    data: null,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
