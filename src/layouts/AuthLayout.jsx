import { Outlet } from "react-router-dom";
function AuthLayout() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg p-md font-sans">
      <Outlet />
    </main>
  );
}

export default AuthLayout;