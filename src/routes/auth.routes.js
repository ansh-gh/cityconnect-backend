const router = require("express").Router();
const authController = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");
const { registerSchema } = require("../validations/auth.validation");
const { loginSchema } = require("../validations/auth.validation");


router.post("/login", validate(loginSchema), authController.login);
router.post("/register", validate(registerSchema), authController.register);

module.exports = router;