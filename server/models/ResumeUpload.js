const mongoose = require("mongoose");

const resumeUploadSchema = new mongoose.Schema({
  email: { type: String, required: true },
  resume: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ResumeUpload", resumeUploadSchema);
