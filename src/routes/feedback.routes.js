const router = require("express").Router();
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const feedbackController = require("../controllers/feedback.controller");
const { createFeedbackSchema } = require("../validations/feedback.validation");


router.post("/", authMiddleware, validate(createFeedbackSchema), feedbackController.createFeedback);
router.get("/", authMiddleware, feedbackController.getMyFeedbacks);
router.delete("/:id", authMiddleware, feedbackController.deleteFeedback);

module.exports = router;