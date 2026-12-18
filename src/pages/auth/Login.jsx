import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiLock, FiLogIn, FiMail, FiShield } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Checkbox from "../../components/common/Checkbox";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import FieldError from "../../components/common/FieldError";
import SocialButtons from "../../components/common/SocialButtons";
import AuthFooter from "../../components/common/AuthFooter";
import { login } from "../../services/authService";
import { validateEmail } from "../../utils/validation";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    validate: (values) => {
      const errors = {};
      const emailError = validateEmail(values.email);
      if (emailError) errors.email = emailError;
      if (!values.password) errors.password = "Password is required";
      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      setSuccessMessage("");
      try {
        const data = await login({
          email: values.email.trim(),
          password: values.password,
        });

        localStorage.setItem("accessToken", data.accessToken);
        navigate("/home", { replace: true });
      } catch (err) {
        setApiError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      icon={FiShield}
      badge="Secure Sign In"
      title="Welcome back"
      subtitle="Sign in to your LinkVault account to access your saved links and collections."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
        noValidate
      >
        <Alert>{apiError}</Alert>

        <Alert type="success">{successMessage}</Alert>

        <div>
          <Input
            label="Email Address"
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

        <div>
          <Input
            label="Password"
            icon={FiLock}
            type="password"
            name="password"
            placeholder="••••••••"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            labelRight={
              <Link to="/forget-password" className="text-xs text-accent">
                Forgot password?
              </Link>
            }
          />
          <FieldError className="mt-xs">{formik.touched.password && formik.errors.password}</FieldError>
        </div>

        <Checkbox
          name="remember"
          checked={formik.values.remember}
          onChange={formik.handleChange}
        >
          Remember me on this device
        </Checkbox>

        <Button
          type="submit"
          icon={FiLogIn}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      <SocialButtons text="Or continue with" />

      <AuthFooter
        text="Don't have an account?"
        to="/register"
        linkText="Create one now →"
      />
    </AuthCard>
  );
}

export default Login;