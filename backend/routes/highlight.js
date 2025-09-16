const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Highlight = require('../models/Highlight');

router.post("/create", auth, async (req, res) => {
  try {
    const { pdfUUID, pageNumber, text, rect, color } = req.body;
    const h = await Highlight.create({
      pdfUUID,
      user: req.user._id,
      pageNumber,
      text,
      rect,
      color,
    });
    res.json({ highlight: h });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// List highlights for a PDF
router.get("/list/:pdfUUID", auth, async (req, res) => {
  try {
    const list = await Highlight.find({
      pdfUUID: req.params.pdfUUID,
      user: req.user._id,
    });
    res.json({ list });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  try {
    const h = await Highlight.findById(req.params.id);
    if (!h) return res.status(404).json({ message: "Not found" });
    if (h.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Forbidden" });
    await h.remove();
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
