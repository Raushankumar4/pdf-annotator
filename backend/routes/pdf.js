const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const auth = require("../middleware/auth");
const PDFFile = require("../models/PDFFile");

const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Upload
router.post("/upload", auth, upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file" });
    const id = uuidv4();
    const newPdf = await PDFFile.create({
      uuid: id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      user: req.user._id,
      path: req.file.path,
    });
    res.json({ pdf: newPdf });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// List for user
router.get("/list", auth, async (req, res) => {
  try {
    const list = await PDFFile.find({ user: req.user._id });
    res.json({ list });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Download / view url returns path handled by static middleware
router.get("/:uuid", auth, async (req, res) => {
  try {
    const pdf = await PDFFile.findOne({
      uuid: req.params.uuid,
      user: req.user._id,
    });
    if (!pdf) return res.status(404).json({ message: "Not found" });
    res.json({ pdf });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  try {
    const pdf = await PDFFile.findById(req.params.id);
    if (!pdf) return res.status(404).json({ message: "Not found" });
    if (pdf.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Forbidden" });
    // remove file
    fs.unlinkSync(path.join(__dirname, "..", pdf.path));
    await pdf.remove();
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
