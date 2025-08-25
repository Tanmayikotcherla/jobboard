const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const ResumeUpload = require("../models/ResumeUpload");
const auth = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", auth, upload.single("resume"), async (req, res) => {
  try {
    const { email } = req.body;

    const newResume = new ResumeUpload({
      email,
      resume: req.file.path,
    });

    await newResume.save();
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Resume upload error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
