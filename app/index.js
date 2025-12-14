const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000; // ubah port sesuai kebutuhan

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.get("/", (req, res) => {
  res.render("index", {
    title: "Praktikum Teknologi Server",
    port: PORT,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express running on port ${PORT}`);
});
