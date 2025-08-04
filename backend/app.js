require('dotenv').config();
const express = require("express");
const cors = require("cors");
const path = require("path");
require("./db");

const PORT = process.env.PORT || 8000;
const app = express();

// ✅ Allow only frontend URL
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

/************ MIDDLEWARES *************/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/************ ROUTES *************/
const productRoute = require("./routes/product");
const authRoute = require("./routes/auth");

app.use("/api/v1", productRoute);
app.use("/api/v1/user", authRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static("../frontend/build"));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "build", "index.html"));
  });
}

// ✅ Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
