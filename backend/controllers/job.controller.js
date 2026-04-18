const Job = require("../models/Job.model");


// ✅ Create Job
exports.createJob = async (req, res) => {
  try {
    const {
      jobTitle,
      department,
      customDepartment,
      level,
      customLevel,
      salaryRange,
      description,
      deadlineDate,
      isActive,
    } = req.body;

    // Validation
    if (!jobTitle || !department || !level) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // Handle custom values
    const finalDepartment =
      department === "Other" ? customDepartment : department;

    const finalLevel =
      level === "Other" ? customLevel : level;

    const job = await Job.create({
      jobTitle,
      department: finalDepartment,
      level: finalLevel,
      salaryRange,
      description,
      deadlineDate,
      isActive,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ Get all jobs (Admin)
exports.getAllJobs = async (req, res) => {
  try {
    const { search, department, page = 1, limit = 10 } = req.query;

    let query = { isDeleted: false };

    // Search
    if (search) {
      query.$text = { $search: search };
    }

    // Filter
    if (department) {
      query.department = department;
    }

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(jobs);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Public jobs (Career page)
exports.getPublicJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      isActive: true,
      isDeleted: false,
      deadlineDate: { $gte: new Date() },
    }).sort({ createdAt: -1 });

    res.json(jobs);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Job
exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job || job.isDeleted) {
      return res.status(404).json({ message: "Job not found" });
    }

    Object.assign(job, req.body);

    await job.save();

    res.json({
      message: "Job updated successfully",
      job,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ Soft delete
exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.isDeleted = true;
    await job.save();

    res.json({ message: "Job deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};