const mongoose = require("mongoose");

const PDFSchema = new mongoose.Schema(
  {
    uuid: { type: String, required: true, unique: true },
    filename: { type: String, required: true },
    originalName: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    path: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PDFFile", PDFSchema);
