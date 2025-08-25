const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const InternshipApplication = require("../models/InternshipApplication");
const auth = require('../middleware/auth');

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// POST /api/applications
router.post("/", auth, upload.single("resume"), async (req, res) => {
  try {
    const { name, email, phone, linkedin, internshipTitle, company } = req.body;

    const newApp = new InternshipApplication({
      name,
      email,
      phone,
      linkedin,
      resume: req.file.path,
      internshipTitle,
      company,
    });

    await newApp.save();
    res.status(200).json({ success: true, message: "Internship application submitted" });
  } catch (error) {
    console.error("Internship application error:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;
