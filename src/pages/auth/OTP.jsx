import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiMail, FiUserCheck } from "react-icons/fi";
import AuthCard from "../../components/AuthCard";
import InfoBar from "../../components/InfoBar";
import OtpInput from "../../components/OtpInput";
import Button from "../../components/Button";
import AuthFooter from "../../components/AuthFooter";

function OTP() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { otp: Array(4).fill("") },
    onSubmit: (values) => {
      console.log(values.otp.join(""));
      navigate("/reset-password");
    },
  });

  return (
    <AuthCard
      icon={FiUserCheck}
      badge="Identity Verification"
      title="Enter verification code"
      subtitle="We sent a 4-digit confirmation code to your email. Enter it below to verify your identity."
    >
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-md">
        <InfoBar icon={FiMail} email="alex@example.com">
          <Link to="/forget-password" className="text-accent">Change</Link>
        </InfoBar>

        <p className="text-center text-xs font-semibold uppercase text-muted">
          4-digit security code
        </p>
        <OtpInput value={formik.values.otp} onChange={(otp) => formik.setFieldValue("otp", otp)} />

        <p className="rounded-md bg-field py-sm text-center text-xs text-muted">
          Didn't get a code? Resend in 00:30
        </p>
        <Button type="submit" icon={FiCheckCircle}>Verify & Continue →</Button>
      </form>

      <AuthFooter to="/forget-password" linkText="← Back to Request Code" />
    </AuthCard>
  );
}

export default OTP;
