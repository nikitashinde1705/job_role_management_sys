import api from "./api";

// ✅ Apply Job
export const applyJob = async (jobId, data) => {
  const res = await api.post(`/applications/apply/${jobId}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// ✅ Get all applications (admin)
export const getApplications = async (search = "") => {
  const res = await api.get(`/applications?search=${search}`);
  return res.data;
};

// ✅ Update status
export const updateApplicationStatus = async (id, status) => {
  const res = await api.put(`/applications/${id}/status`, { status });
  return res.data;
};

// ✅ Delete
export const deleteApplication = async (id) => {
  const res = await api.delete(`/applications/${id}`);
  return res.data;
};

// ✅ Stats
export const getApplicationStats = async () => {
  const res = await api.get(`/applications/stats`);
  return res.data;
};