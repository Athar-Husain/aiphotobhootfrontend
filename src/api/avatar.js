import axios from "axios";

// axios.post(`${import.meta.env.VITE_API_URL}/api/avatar/generate`, formData);
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/avatar";
export const generateAvatar = async (formData) => {
  console.log("formData", formData);
  const response = await axios.post(`${API_URL}/generate`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
