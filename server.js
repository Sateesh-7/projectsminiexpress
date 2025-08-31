const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// File upload handler
const upload = multer({ dest: "uploads/" });

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/submit", upload.single("photo"), (req, res) => {
  console.log("Form Data Received:");
  console.log(req.body);
  if (req.file) {
    console.log("Uploaded File:", req.file.originalname);
  }
  res.send("<h2>Form submitted successfully!</h2>");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
