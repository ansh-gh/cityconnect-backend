const router = require("express").Router();
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const pollController = require("../controllers/poll.controller");
const { voteSchema } = require("../validations/poll.validation");


router.get("/", authMiddleware, pollController.getAllPolls);
router.get("/:id", authMiddleware, pollController.getPollById);
router.post("/:id/vote", authMiddleware, validate(voteSchema), pollController.votePoll);
router.get("/:id/results", authMiddleware, pollController.getPollResults);

module.exports = router;