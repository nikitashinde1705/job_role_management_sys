const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
    },

    level: {
      type: String,
      required: true,
    },

    salaryRange: {
      type: String,
    },

    description: {
      type: String,
    },

    deadlineDate: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

jobSchema.index({ jobTitle: "text", department: "text" });

module.exports = mongoose.model("Job", jobSchema);