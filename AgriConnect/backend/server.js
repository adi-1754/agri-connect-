const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ DATABASE CONNECTION (Uses Render Environment Variable or fallback to Atlas)
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://adityakalbhor1754_db_user:3qnb1P0FaVmybYjp@m0.viboc2h.mongodb.net/agroDB?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  family: 4 // IPv4 force karnyasathi (Render + Atlas sathi)
})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ MODEL
const Job = mongoose.model("Job", {
  name: String,
  phone: String,
  title: String,
  wage: String,
  location: String,
  status: String
});

// ✅ HEALTH CHECK ROUTE (Browser madhe base URL test karnyasathi)
app.get("/", (req, res) => {
  res.send("🌾 AgriConnect Backend is running!");
});

// ✅ POST JOB
app.post("/jobs", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json({ message: "Job Posted Successfully", job });
  } catch (err) {
    res.status(500).json({ message: "Failed to post job", error: err.message });
  }
});

// ✅ GET JOBS
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch jobs", error: err.message });
  }
});

// ✅ UPDATE JOB STATUS (used by coordinator panel to open/close a job)
app.patch("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job Updated Successfully", job });
  } catch (err) {
    res.status(400).json({ message: "Invalid job id", error: err.message });
  }
});

// ✅ START SERVER (Use process.env.PORT for Render)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
