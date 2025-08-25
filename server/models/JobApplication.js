const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  contact: { type: String, required: true },
  linkedin: { type: String, required: true },
  resume: { type: String, required: true }, // path to resume file
  job: {
    title: String,
    company: String,
    location: String,
    description: String,
  },
  appliedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("JobApplication", jobApplicationSchema);
