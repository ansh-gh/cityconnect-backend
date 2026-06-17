const router = require("express").Router();

const complaintController = require("../controllers/complaint.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const { createComplaintSchema, updateComplaintSchema } = require("../validations/complaint.validation");

router.post("/", authMiddleware, validate(createComplaintSchema), complaintController.createComplaint);
router.get("/", authMiddleware, complaintController.getMyComplaints);
router.get("/:id", authMiddleware, complaintController.getComplaint);
router.get("/track/:ticketNo", authMiddleware, complaintController.trackComplaint);
router.get("/:id/history", authMiddleware, complaintController.getComplaintHistory);
router.put("/:id", authMiddleware, validate(updateComplaintSchema), complaintController.updateComplaint);
router.delete("/:id", authMiddleware, complaintController.deleteComplaint);

module.exports = router;