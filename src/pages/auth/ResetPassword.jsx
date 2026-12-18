import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiKey, FiLock, FiMail, FiShield } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import InfoBar from "../../components/common/InfoBar";
import Input from "../../components/common/Input";
import OtpInput from "../../components/common/OtpInput";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import FieldError from "../../components/common/FieldError";
import AuthFooter from "../../components/common/AuthFooter";
import { resetPassword } from "../../services/authService";
import {
  validateConfirmPassword,
  validateOtp,
  validatePassword,
} from "../../utils/validation";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );

  const formik = useFormik({
    initialValues: {
      otp: Array(4).fill(""),
      newPassword: "",
      confirmNewPassword: "",
    },

    validate: (values) => {
      const errors = {};
      const otpError = validateOtp(values.otp.join(""));
      const passwordError = validatePassword(values.newPassword);
      const confirmError = validateConfirmPassword(
        values.newPassword,
        values.confirmNewPassword
      );

      if (otpError) errors.otp = otpError;
      if (passwordError) errors.newPassword = passwordError;
      if (confirmError) errors.confirmNewPassword = confirmError;

      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      setSuccessMessage("");

      if (!email) {
        setApiError("Email is missing. Please request a reset code again.");
        setSubmitting(false);
        return;
      }

      try {
        const data = await resetPassword({
          email,
          otp: values.otp.join(""),
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        });

        navigate("/login", {
          state: { message: data.message },
        });
      } catch (err) {
        setApiError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      icon={FiLock}
      badge="Security Verification"
      title="Reset Your Password"
      subtitle="Enter your 4-digit OTP code and choose a new secure password for your vault."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
        noValidate
      >
        <Alert>{apiError}</Alert>

        <Alert type="success">{successMessage}</Alert>

        <InfoBar icon={FiMail} email={email || "No email provided"}>
          <span className="flex items-center gap-xs text-success">
            <FiShield /> Reset Code Sent
          </span>
        </InfoBar>

        <div>
          <p className="text-center text-xs font-semibold uppercase text-muted mb-sm">
            4-digit reset code
          </p>
          <OtpInput
            value={formik.values.otp}
            onChange={(value) => formik.setFieldValue("otp", value)}
          />
          <FieldError className="mt-sm text-center">{formik.touched.otp && formik.errors.otp}</FieldError>
        </div>

        <div>
          <Input
            label="New Password"
            icon={FiLock}
            type="password"
            name="newPassword"
            placeholder="At least 8 characters"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <FieldError className="mt-xs">{formik.touched.newPassword && formik.errors.newPassword}</FieldError>
        </div>

        <div>
          <Input
            label="Confirm New Password"
            icon={FiLock}
            type="password"
            name="confirmNewPassword"
            placeholder="Repeat your new password"
            value={formik.values.confirmNewPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <FieldError className="mt-xs">
            {formik.touched.confirmNewPassword && formik.errors.confirmNewPassword}
          </FieldError>
        </div>

        <Button
          type="submit"
          icon={FiKey}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Resetting Password..." : "Reset Password"}
        </Button>
      </form>

      <AuthFooter
        text="Remember your credentials?"
        to="/login"
        linkText="Sign In"
      />
    </AuthCard>
  );
}

export default ResetPassword;