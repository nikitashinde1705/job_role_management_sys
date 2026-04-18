import api from "./api";

// ✅ Login
export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);

  // Save token
  localStorage.setItem("token", res.data.token);

  return res.data;
};

// ✅ Logout
export const logoutUser = () => {
  localStorage.removeItem("token");
};