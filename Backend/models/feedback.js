const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  feedback_id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true }, // FK reference
  category: { type: String, required: true }, // e.g., Bug, Suggestion, Feature Request
  message: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'reviewed', 'resolved'], 
    default: 'pending' 
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3 // Default middle value
  },
  submitted_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("feedback", feedbackSchema);
