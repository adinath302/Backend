const { body, validationResult } = require("express-validator");

async function validateResult(req, res, next) {
  const errors = validateResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
}

const registerUserValidationRules = [
  body("username")
    .isString()
    .withMessage("Username must be a string")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be between 3 and 20 characters"),

  body("email").isEmail().withMessage("Invalid email address"),

  body("password")
    .isString()
    .withMessage("Password must be a string")
    .isLength({ min: 6, max: 20 })
    .withMessage("Password must be between 8 and 20 characters"),

  validateResult,
];

module.exports = {
  registerUserValidationRules,
};
