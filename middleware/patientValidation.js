const { body } = require("express-validator");

const patientValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long"),

  body("age")
    .notEmpty()
    .withMessage("Age is required")
    .isInt({ min: 0 })
    .withMessage("Age must be a positive number"),

  body("email").isEmail().withMessage("Please enter a valid email"),
];

module.exports = patientValidation ;
