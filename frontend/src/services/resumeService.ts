import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const resumeService = {
  uploadResume: async (file: File, token: string) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(`${API_URL}/resumes/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  getResumes: async (token: string) => {
    const response = await axios.get(`${API_URL}/resumes/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};
