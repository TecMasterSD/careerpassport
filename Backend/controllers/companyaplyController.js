const Application = require("../models/companyaply");

// Create a new application
exports.createApplication = async (req, res) => {
  try {
    const { internshipId, name, email, phone, resume, coverLetter } = req.body;

    if (!internshipId || !name || !email || !phone) {
      return res.status(400).json({ 
        success: false, 
        message: "internshipId, name, email, and phone are required." 
      });
    }

    const application = new Application({
      internshipId,
      name,
      email,
      phone,
      resume,
      coverLetter,
    });

    await application.save();

    res.status(201).json({ success: true, data: application });
  } catch (error) {
    console.error("Error creating application:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all applications
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate("internshipId");
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    console.error("Error fetching applications:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate("internshipId");
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }
    res.status(200).json({ success: true, data: application });
  } catch (error) {
    console.error("Error fetching application:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update an application
exports.updateApplication = async (req, res) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    res.status(200).json({ success: true, data: updatedApplication });
  } catch (error) {
    console.error("Error updating application:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete an application
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }
    res.status(200).json({ success: true, message: "Application deleted successfully" });
  } catch (error) {
    console.error("Error deleting application:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
