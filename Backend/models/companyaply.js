const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  internshipId: { type: mongoose.Schema.Types.ObjectId, ref: "Internship", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },  
  phone: { type: String, required: true },
  resume: { type: String }, // optional URL or file path
  coverLetter: { type: String },
  appliedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Application", applicationSchema);
