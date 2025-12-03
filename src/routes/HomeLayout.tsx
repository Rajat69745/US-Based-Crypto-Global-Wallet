import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../modules/navbar/views/Navbar";
// adjust path

const HomeLayout: React.FC = () => {
  return (
    <div
      className="min-h-screen flex flex-col bg-gradient-to-b from-[#f0eaf9] from-1 to-bgSecondary to-100%
    
        xl:p-10 lg:p-9 md:p-8 p-4

    "
    >
      {/* Navbar visible on all main pages */}
      <Navbar />

      {/* Main page content */}
      <main
        className="flex-1
      
      xl:mt-10 lg:mt-9 md:mt-8 mt-7

      "
      >
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
