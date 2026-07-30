// src/utils/utils.js
export const BACKEND_URL = "https://course-selling-project-1.onrender.com/api/v1";


export const API = {
  async get(path, token) {
 const res = await fetch(`${BACKEND_URL}${path}`, {       headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return res.json();
  },

  async post(path, body, token) {
    const res = await fetch(`/api/v1${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });
    return res.json();
  },

  async put(path, body, token) {
    const res = await fetch(`/api/v1${path}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });
    return res.json();
  },
};
