import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/auth",
});


// ======================
// SIGNUP
// ======================

export const signupUser = async (data: {
  fullName: string;
  email: string;
  password: string;
  role: string;
}) => {

  try {

    const response = await API.post("/signup", data);

    // Store token
    localStorage.setItem(
      "token",
      response.data.token
    );

    // Store user
    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    return response.data;

  } catch (error: any) {

    throw new Error(
      error.response?.data?.message || "Signup failed"
    );
  }
};


// ======================
// LOGIN
// ======================

export const loginUser = async (data: {
  email: string;
  password: string;
}) => {

  try {

    const response = await API.post("/login", data);

    // Store token
    localStorage.setItem(
      "token",
      response.data.token
    );

    // Store user
    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    return response.data;

  } catch (error: any) {

    throw new Error(
      error.response?.data?.message || "Login failed"
    );
  }
};