import { User2 } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileSection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/profile")}
      className="

      cursor-pointer

    w-9 h-9 
    sm:w-10 sm:h-10 
    md:w-11 md:h-11 
    lg:w-12 lg:h-12 
    xl:w-14 xl:h-14 
    rounded-full bg-bgPrimary flex items-center justify-center"
    >
      <User2
        className="text-textPrimary
      
      xl:w-6 xl:h-6 lg:h-5 lg:w-5 md:w-4 md:h-4 
      "
      />
    </div>
  );
};

export default ProfileSection;
