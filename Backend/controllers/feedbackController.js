const Feedback = require('../models/feedback');

// Create Feedback
exports.createFeedback = async (req, res) => {
  try {
    const { category, message, rating } = req.body;

    const newFeedback = new Feedback({
      user_id: req.user.id,
      category,
      message,
      rating
    });

    const savedFeedback = await newFeedback.save();
    res.status(201).json({
      message: "Feedback submitted successfully!",
      data: savedFeedback
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Feedback
exports.getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate("user_id", "uname email");
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Feedback Status or Rating
exports.updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedFeedback = await Feedback.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedFeedback) {
      return res.status(404).json({ message: "Feedback not found!" });
    }

    res.status(200).json({
      message: "Feedback updated successfully!",
      data: updatedFeedback
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedFeedback = await Feedback.findByIdAndDelete(id);

    if (!deletedFeedback) {
      return res.status(404).json({ message: "Feedback not found!" });
    }

    res.status(200).json({ message: "Feedback deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
