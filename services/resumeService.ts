const API_URL =
  "http://localhost:8000/api/resume/upload";

export const uploadResume = async (
  file: File
) => {

  const token =
    localStorage.getItem("token");

  if (!token) {
    throw new Error(
      "Please login first"
    );
  }  

  const formData = new FormData();

  formData.append(
    "resume",
    file
  );

  const response = await fetch(
    API_URL,
    {
      method: "POST",

      headers: {
        Authorization:
          `Bearer ${token}`,
      },

      body: formData,
    }
  );

  const data =
    await response.json();

  if (!response.ok) {

    throw new Error(
      data.message ||
      "Upload failed"
    );
  }

  return data;
};