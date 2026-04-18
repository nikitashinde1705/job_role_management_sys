const Application = require("../models/Application.model");
const Job = require("../models/Job.model");


// ✅ Apply for Job (PUBLIC)
exports.applyJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const { fullName, email, phone, linkedin, portfolio } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // Check job exists
    const job = await Job.findById(jobId);
    if (!job || job.isDeleted) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Resume upload (assuming multer)
    const resume = req.file ? req.file.path : null;

    if (!resume) {
      return res.status(400).json({ message: "Resume is required" });
    }

    const application = await Application.create({
      job: jobId,
      fullName,
      email,
      phone,
      linkedin,
      portfolio,
      resume,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get All Applications (ADMIN)
exports.getApplications = async (req, res) => {
  try {
    const { search } = req.query;

    let query = { isDeleted: false };

    if (search) {
      query.fullName = { $regex: search, $options: "i" };
    }

    const applications = await Application.find(query)
      .populate("job", "jobTitle")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Update Status
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const app = await Application.findById(id);

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    app.status = status;
    await app.save();

    res.json({ message: "Status updated", app });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Delete Application
exports.deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const app = await Application.findById(id);

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    app.isDeleted = true;
    await app.save();

    res.json({ message: "Application deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Dashboard Stats
exports.getApplicationStats = async (req, res) => {
  try {
    const total = await Application.countDocuments({ isDeleted: false });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaysApplications = await Application.countDocuments({
      createdAt: { $gte: today },
      isDeleted: false,
    });

    res.json({
      totalApplications: total,
      todaysApplications,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};