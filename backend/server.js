const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/eventplatform")
.then(()=>console.log("MongoDB Connected ✅"));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/events", require("./routes/events"));

app.listen(5000, ()=> console.log("Server running on 5000 🚀"));
const authRoutes = require("./routes/auth");

app.use("/api/auth",authRoutes);