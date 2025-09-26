const jwt = require("jsonwebtoken");
const httpStatusText= require("../utils/httpStatusText")
const AppError= require ("../utils/AppError")

const verifyToken = (req, res, next) => {
  const authHeader =
    req.headers["Authorization"] || req.headers["authorization"];
  if (!authHeader) {
        const error = AppError.create(
          "Token is required",
          401,
          httpStatusText.ERROR
        );
        return next(error);
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token is missing" });
  }
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedToken;
    next();
  } catch (err) {
    const error = AppError.create("Expired Token ", 401, httpStatusText.ERROR);
    return next(error);
  }
  // console.log("decodedToken ", decodedToken);
  // console.log("token", token);
};

module.exports = verifyToken;
