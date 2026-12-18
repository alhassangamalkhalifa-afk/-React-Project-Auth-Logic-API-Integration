const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function postRequest(endpoint, body) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = Array.isArray(data.message)
      ? data.message[0]
      : data.message || data.error || "Something went wrong";

    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const signup = ({ name, email, password, confirmPassword }) =>
  postRequest("/auth/signup", { name, email, password, confirmPassword });

export const verifyOtp = ({ email, otp }) =>
  postRequest("/auth/verify-otp", { email, otp });

export const resendOtp = ({ email }) =>
  postRequest("/auth/resend-otp", { email });

export const login = ({ email, password }) =>
  postRequest("/auth/login", { email, password });

export const forgotPassword = ({ email }) =>
  postRequest("/auth/forgot-password", { email });

export const resetPassword = ({ email, otp, newPassword, confirmNewPassword }) =>
  postRequest("/auth/reset-password", {
    email,
    otp,
    newPassword,
    confirmNewPassword,
  });