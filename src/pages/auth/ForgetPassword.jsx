import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiKey, FiMail, FiSend } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import FieldError from "../../components/common/FieldError";
import AuthFooter from "../../components/common/AuthFooter";
import { forgotPassword } from "../../services/authService";
import { validateEmail } from "../../utils/validation";

function ForgetPassword() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validate: (values) => {
      const errors = {};
      const emailError = validateEmail(values.email);
      if (emailError) errors.email = emailError;
      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      try {
        const data = await forgotPassword({
          email: values.email.trim(),
        });

        navigate("/reset-password", {
          state: {
            email: values.email.trim(),
            message: data.message,
          },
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
      icon={FiKey}
      badge="Password Recovery"
      title="Reset your password"
      subtitle="Forgot your password? Enter your email address and we will send you a 4-digit verification code to reset it."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
        noValidate
      >
        <Alert>{apiError}</Alert>

        <div>
          <Input
            label="Registered Email"
            icon={FiMail}
            type="email"
            name="email"
            placeholder="enter your email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <FieldError className="mt-xs">{formik.touched.email && formik.errors.email}</FieldError>
        </div>

        <Button
          type="submit"
          icon={FiSend}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Sending Code..." : "Send Verification Code →"}
        </Button>
      </form>

      <AuthFooter to="/login" linkText="← Back to Sign In" />
    </AuthCard>
  );
}

export default ForgetPassword;