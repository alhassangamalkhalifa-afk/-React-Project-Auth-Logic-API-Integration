import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import {
  FiCheckCircle,
  FiMail,
  FiUserCheck,
} from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import InfoBar from "../../components/common/InfoBar";
import OtpInput from "../../components/common/OtpInput";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import FieldError from "../../components/common/FieldError";
import AuthFooter from "../../components/common/AuthFooter";
import { resendOtp, verifyOtp } from "../../services/authService";
import { validateOtp } from "../../utils/validation";

function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [isResending, setIsResending] = useState(false);
  const [isResendBlocked, setIsResendBlocked] = useState(false);

  const formik = useFormik({
    initialValues: {
      otp: Array(4).fill(""),
    },

    validate: (values) => {
      const errors = {};
      const otpError = validateOtp(values.otp.join(""));
      if (otpError) errors.otp = otpError;
      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      setSuccessMessage("");

      if (!email) {
        setApiError("Email is missing. Please register again.");
        setSubmitting(false);
        return;
      }

      try {
        const data = await verifyOtp({
          email,
          otp: values.otp.join(""),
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

  const handleResend = async () => {
    setApiError("");
    setSuccessMessage("");

    if (!email) {
      setApiError("Email is missing. Please register again.");
      return;
    }

    setIsResending(true);
    try {
      const data = await resendOtp({ email });
      setSuccessMessage(data.message);
      if (typeof data.remainingAttempts === "number") {
        setRemainingAttempts(data.remainingAttempts);
      }
    } catch (err) {
      setApiError(err.message);
      if (err.status === 429) {
        setIsResendBlocked(true);
      }
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthCard
      icon={FiUserCheck}
      badge="Identity Verification"
      title="Enter verification code"
      subtitle="We sent a 4-digit confirmation code to your email. Enter it below to verify your identity."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
        noValidate
      >
        <Alert>{apiError}</Alert>

        <Alert type="success">{successMessage}</Alert>

        <InfoBar icon={FiMail} email={email || "No email provided"}>
          <Link to="/register" className="text-accent">
            Change
          </Link>
        </InfoBar>

        <p className="text-center text-xs font-semibold uppercase text-muted">
          4-digit security code
        </p>

        <div>
          <OtpInput
            value={formik.values.otp}
            onChange={(value) => formik.setFieldValue("otp", value)}
          />
          <FieldError className="mt-sm text-center">{formik.touched.otp && formik.errors.otp}</FieldError>
        </div>

        <div className="rounded-md bg-field py-sm text-center text-xs text-muted flex flex-col gap-xs">
          <div>
            Didn't get a code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending || isResendBlocked || remainingAttempts === 0}
              className="text-accent font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isResending
                ? "Resending..."
                : isResendBlocked
                ? "Resend Blocked (1 hour)"
                : "Resend OTP"}
            </button>
          </div>
          {remainingAttempts !== null && !isResendBlocked && (
            <p className="text-xs text-muted">
              Remaining attempts: {remainingAttempts}
            </p>
          )}
        </div>

        <Button
          type="submit"
          icon={FiCheckCircle}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Verifying..." : "Verify & Continue →"}
        </Button>
      </form>

      <AuthFooter to="/register" linkText="← Back to Register" />
    </AuthCard>
  );
}

export default OTPVerification;