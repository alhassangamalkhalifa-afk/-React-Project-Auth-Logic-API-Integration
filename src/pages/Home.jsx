import { useNavigate } from "react-router-dom";
import { FiCheckCircle, FiLogOut } from "react-icons/fi";

import AuthCard from "../components/common/AuthCard";
import Button from "../components/common/Button";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-bg p-md font-sans">
      <AuthCard
        icon={FiCheckCircle}
        badge="LinkVault Dashboard"
        title="Welcome to LinkVault"
        subtitle="You are successfully signed in to your protected vault."
      >
        <Button type="button" icon={FiLogOut} onClick={handleLogout}>
          Logout
        </Button>
      </AuthCard>
    </div>
  );
}

export default Home;