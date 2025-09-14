const auth = require('../authMiddleware/authmiddleware');

const express = require('express');
const router = express.Router();
const { 
  createFeedback,
  getAllFeedback,
  updateFeedback,
  deleteFeedback
} = require('../controllers/feedbackController');

router.post('/',auth, createFeedback);      // Submit feedback
router.get('/',auth, getAllFeedback);       // Get all feedback
router.put('/:id',auth, updateFeedback);    // Update feedback
router.delete('/:id',auth, deleteFeedback); // Delete feedback

module.exports = router;
