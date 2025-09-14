// models/internship.js

const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
    title: String,
    company: String,
    description: String,
    location: String,
    duration: String,
    stipend: String,
    skills: [String],
    level: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced"],
        default: "Beginner"
    },
    employeeCount : String,
    completed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Internship", internshipSchema);
