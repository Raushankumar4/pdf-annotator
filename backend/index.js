const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded files statically
app.use(
  "/uploads",
  express.static(path.join(__dirname, process.env.UPLOAD_DIR || "uploads"))
);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/pdf_annotator")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Models
const User = require("./models/User");
const PDFFile = require("./models/PDFFile");
const Highlight = require("./models/Highlight");

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/pdf", require("./routes/pdf"));
app.use("/highlight", require("./routes/highlight"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
