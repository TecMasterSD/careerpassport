    const Internship = require("../models/internship");

// 🔸 Insert / Add Internship
exports.createInternship = async (req, res) => {
    try {
        const newInternship = new Internship(req.body);
        await newInternship.save();
        res.status(201).json({ message: "Internship added successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔸 View All Internships (Only Incomplete Ones)
exports.getAllInternships = async (req, res) => {
    try {
        const internships = await Internship.find({ completed: false });
        res.status(200).json(internships);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔸 View Single Internship (by ID)
exports.getInternshipById = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id);
        res.status(200).json(internship);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔸 Update Internship
exports.updateInternship = async (req, res) => {
    try {
        const updatedInternship = await Internship.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(updatedInternship);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔸 Mark Internship as Completed
exports.markAsCompleted = async (req, res) => {
    try {
        const internship = await Internship.findByIdAndUpdate(
            req.params.id,
            { completed: true },
            { new: true }
        );
        res.status(200).json({ message: "Internship marked as completed.", internship });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔸 Delete Internship
exports.deleteInternship = async (req, res) => {
    try {
        await Internship.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Internship deleted successfully." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
