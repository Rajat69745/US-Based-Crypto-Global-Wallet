import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex w-full bg-red-100 ">
      {/* All auth pages will render here */}
      <Outlet />
    </div>
  );
};

export default AuthLayout;
