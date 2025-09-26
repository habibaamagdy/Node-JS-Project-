class AppError extends Error {
  constructor(message, statusCode, statusText) {
    /// consturctor of error
    super(message);
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.name = this.constructor.name;
  }
  static create(message, statusCode, statusText) {
    return new AppError(message, statusCode, statusText);
  }
}
// create object of this instance
module.exports = AppError;
