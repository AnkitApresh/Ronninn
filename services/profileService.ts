import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/profile",
});


// GET TOKEN
const getToken = () => {

  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem("token");
};


// GET PROFILE
export const getProfile = async () => {

  const token = getToken();

  const response = await API.get("/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};


// UPDATE PROFILE
export const updateProfile = async (data: {
  fullName?: string;
  bio?: string;
  headline?: string;
  currentTitle?: string;
  currentCompany?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  certifications?: string;
  projects?: string;
  achievements?: string;
  industries?: string;
  preferedLocations?: string;
  preferedJobTypes?: string;
  skills?: string;
  languages?: string;
  experience?: number;
  location?: string;
  education?: string;
  hourlyRate?: number;
  resumeUrl?: string;
  profileImage?: string;
}) => {

  const token = getToken();

  const response = await API.put(
    "/",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};