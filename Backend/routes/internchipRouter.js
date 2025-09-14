const express = require("express");
const router = express.Router();
const internshipController = require("../controllers/internshipController");

// Insert
router.post("/", internshipController.createInternship);

// View All (incomplete only)
router.get("/", internshipController.getAllInternships);

// View Single
router.get("/:id", internshipController.getInternshipById);

// Update
router.put("/:id", internshipController.updateInternship);

// Mark as Completed
router.patch("/complete/:id", internshipController.markAsCompleted);

// Delete
router.delete("/:id", internshipController.deleteInternship);

module.exports = router;
