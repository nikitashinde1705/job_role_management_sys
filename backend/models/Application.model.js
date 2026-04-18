const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    linkedin: {
      type: String,
    },

    portfolio: {
      type: String,
    },

    resume: {
      type: String, // store file URL (Cloudinary / local)
      required: true,
    },

    status: {
      type: String,
      enum: ["shortlisted", "selected", "hired", "rejected"],
      default: "shortlisted",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);