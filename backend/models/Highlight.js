const mongoose = require("mongoose");

const HighlightSchema = new mongoose.Schema({
  pdfUUID: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  pageNumber: { type: Number, required: true },
  text: { type: String, required: true },
  rect: { type: Object }, // bounding box/position metadata
  color: { type: String, default: "yellow" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Highlight", HighlightSchema);
