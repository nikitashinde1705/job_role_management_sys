import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { createJob, updateJob } from "../services/jobService";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-toastify";

const JobModal = ({ show, handleClose, fetchJobs, editJob }) => {
  const [form, setForm] = useState({
    jobTitle: "",
    department: "",
    customDepartment: "",
    level: "",
    salaryRange: "",
    description: "",
    deadlineDate: null,
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let err = "";

    if (name === "jobTitle" && !value) err = "Job title is required";
    if (name === "department" && !value) err = "Department is required";
    if (name === "level" && !value) err = "Level is required";

    if (name === "customDepartment" && form.department === "Other" && !value) {
      err = "Custom department required";
    }

    if (name === "deadlineDate" && value) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (new Date(value) < today) {
        err = "Deadline cannot be in the past";
      }
    }

    setErrors(prev => ({ ...prev, [name]: err }));
  };

  const validateForm = () => {
    let newErrors = {};

    if (!form.jobTitle) newErrors.jobTitle = "Job title is required";
    if (!form.department) newErrors.department = "Department is required";
    if (!form.level) newErrors.level = "Level is required";

    if (form.department === "Other" && !form.customDepartment) {
      newErrors.customDepartment = "Custom department required";
    }

    if (form.deadlineDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (new Date(form.deadlineDate) < today) {
        newErrors.deadlineDate = "Deadline cannot be in the past";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (editJob) {
      setForm({
        jobTitle: editJob.jobTitle || "",
        department: editJob.department || "",
        customDepartment: "",
        level: editJob.level || "",
        salaryRange: editJob.salaryRange || "", // ✅ restored
        description: editJob.description || "",
        deadlineDate: editJob.deadlineDate
          ? new Date(editJob.deadlineDate)
          : null,
        isActive: editJob.isActive ?? true,
      });
    } else {
      setForm({
        jobTitle: "",
        department: "",
        customDepartment: "",
        level: "",
        salaryRange: "", // ✅ restored
        description: "",
        deadlineDate: null,
        isActive: true,
      });

      setErrors({});
    }
  }, [editJob, show]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const updatedValue = type === "checkbox" ? checked : value;

    setForm(prev => ({
      ...prev,
      [name]: updatedValue,
      ...(name === "department" && value !== "Other"
        ? { customDepartment: "" }
        : {})
    }));

    validateField(name, updatedValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        ...form,
        deadlineDate: form.deadlineDate
          ? form.deadlineDate.toISOString()
          : "",
        department:
          form.department === "Other"
            ? form.customDepartment
            : form.department,
      };

      if (editJob) {
        await updateJob(editJob._id, payload);
        toast.success("Job updated");
      } else {
        await createJob(payload);
        toast.success("Job created");
      }

      fetchJobs();
      handleClose();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        centered
        contentClassName="job-modal"
      >
        <Modal.Header closeButton className="modal-header-custom">
          <Modal.Title>
            {editJob ? "Edit Job" : "Add Job"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">
          <Form onSubmit={handleSubmit}>

            {/* Job Title */}
            <Form.Group className="mb-3">
              <Form.Label>Job Title *</Form.Label>
              <Form.Control
                name="jobTitle"
                value={form.jobTitle}
                onChange={handleChange}
                isInvalid={errors.jobTitle}
              />
            </Form.Group>

            {/* Department */}
            <Form.Group className="mb-3">
              <Form.Label>Department *</Form.Label>
              <Form.Select
                name="department"
                value={form.department}
                onChange={handleChange}
                isInvalid={errors.department}
              >
                <option value="">Select</option>
                <option>Engineering</option>
                <option>HR</option>
                <option>Sales</option>
                <option>Marketing</option>
                <option value="Other">Other</option>
              </Form.Select>
            </Form.Group>

            {form.department === "Other" && (
              <Form.Group className="mb-3">
                <Form.Label>Custom Department *</Form.Label>
                <Form.Control
                  name="customDepartment"
                  value={form.customDepartment}
                  onChange={handleChange}
                />
              </Form.Group>
            )}

            {/* Level */}
            <Form.Group className="mb-3">
              <Form.Label>Level *</Form.Label>
              <Form.Select
                name="level"
                value={form.level}
                onChange={handleChange}
                isInvalid={errors.level}
              >
                <option value="">Select</option>
                <option>Junior (0-2 years)</option>
                <option>Mid-Level (2-5 years)</option>
                <option>Senior (5-8 years)</option>
              </Form.Select>
            </Form.Group>

            {/* ✅ SALARY FIELD ADDED BACK */}
            <Form.Group className="mb-3">
              <Form.Label>Salary Range</Form.Label>
              <Form.Control
                name="salaryRange"
                value={form.salaryRange}
                onChange={handleChange}
                placeholder="e.g. ₹5L - ₹10L"
              />
            </Form.Group>

            {/* ✅ DESCRIPTION FIELD (NEW) */}
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write job description, responsibilities, requirements..."
                className="description-box"
              />
            </Form.Group>

            {/* Deadline */}
            <Form.Group className="mb-3">
              <Form.Label>Deadline</Form.Label>
              <DatePicker
                selected={form.deadlineDate}
                onChange={(date) => {
                  setForm({ ...form, deadlineDate: date });
                  validateField("deadlineDate", date);
                }}
                minDate={new Date()}
                dateFormat="dd/MM/yyyy"
                placeholderText="Select deadline"
                className={`form-control ${
                  errors.deadlineDate ? "is-invalid" : ""
                }`}
              />
            </Form.Group>

            <Button
              type="submit"
              className="w-100 save-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Job"}
            </Button>

          </Form>
        </Modal.Body>
      </Modal>

      <style>{`
        .job-modal {
          border-radius: 16px;
          overflow: hidden;
        }

        .modal-header-custom {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
        }

        .modal-body-custom {
          background: #f8fafc;
          padding: 20px;
        }

        .form-control, .form-select {
          border-radius: 10px;
        }

        .save-btn {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default JobModal;