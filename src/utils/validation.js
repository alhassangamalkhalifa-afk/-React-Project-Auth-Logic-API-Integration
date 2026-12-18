const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
const OTP_REGEX = /^\d{4}$/;

export function validateEmail(email) {
  if (!email?.trim()) return "Email is required";
  if (!EMAIL_REGEX.test(email.trim())) return "Please enter a valid email address";
  return "";
}

export function validateName(name) {
  if (!name?.trim()) return "Name is required";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Password is required";
  if (!PASSWORD_REGEX.test(password)) {
    return "Password must be at least 8 characters and include uppercase, lowercase, number, and special character (@$!%*?&)";
  }
  return "";
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return "Please confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return "";
}

export function validateOtp(otp) {
  if (!otp?.trim()) return "OTP is required";
  if (!OTP_REGEX.test(otp.trim())) return "OTP must be exactly 4 digits";
  return "";
}