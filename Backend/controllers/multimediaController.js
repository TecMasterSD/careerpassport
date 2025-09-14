const Multimedia = require("../models/Multimedia"); // your Mongoose model

// Create multimedia
exports.createMultimedia = async (req, res) => {
  try {
    const newMultimedia = new Multimedia(req.body); // req.body must contain data
    const savedMultimedia = await newMultimedia.save();
    res.status(201).json(savedMultimedia);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating multimedia", error });
  }
};

// Get all
exports.getAllMultimedia = async (req, res) => {
  try {
    const allMultimedia = await Multimedia.find();
    res.json(allMultimedia);
  } catch (error) {
    res.status(500).json({ message: "Error fetching multimedia", error });
  }
};

// Get by ID
exports.getMultimediaById = async (req, res) => {
  try {
    const multimedia = await Multimedia.findById(req.params.id);
    if (!multimedia) return res.status(404).json({ message: "Not found" });
    res.json(multimedia);
  } catch (error) {
    res.status(500).json({ message: "Error fetching multimedia", error });
  }
};

// Update
exports.updateMultimedia = async (req, res) => {
  try {
    const updated = await Multimedia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating multimedia", error });
  }
};

// Delete
exports.deleteMultimedia = async (req, res) => {
  try {
    const deleted = await Multimedia.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting multimedia", error });
  }
};
