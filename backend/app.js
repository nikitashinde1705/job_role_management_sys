const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const jobRoutes = require("./routes/job.routes");
const errorHandler = require("./middlewares/error.middleware");
const applicationRoutes = require("./routes/application.routes");

const app = express();

app.use(
  cors({
    //origin: "http://localhost:5173", // ✅ your frontend URL
    origin: "https://hireflowbynikita.netlify.app",
    credentials: true, // ✅ allow cookies/token
  })
);
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("API is running...");
});

module.exports = app;