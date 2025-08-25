const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const JobApplication = require("../models/JobApplication");

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // resume timestamped
  },
});

const upload = multer({ storage });

// POST /api/jobs
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, contact, linkedin } = req.body;
    const job = JSON.parse(req.body.job); // job is sent as JSON string

    const newApplication = new JobApplication({
      name,
      email,
      contact,
      linkedin,
      resume: req.file.path, // file is handled by multer
      job,
    });

    const savedApp = await newApplication.save();
    res.status(200).json({ success: true, job: savedApp });
  } catch (error) {
    console.error("Error saving job application:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
