const router = require("express").Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const { updateProfileSchema } = require("../validations/user.validation");

router.get("/profile", authMiddleware, userController.getProfile);
router.put("/profile", authMiddleware, validate(updateProfileSchema), userController.updateProfile);
router.delete("/profile", authMiddleware, userController.deleteUser);

module.exports = router;