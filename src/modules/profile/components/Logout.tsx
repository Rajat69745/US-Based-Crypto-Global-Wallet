import React from "react";
import SectionTitle from "../../../components/SectionTitle";
import AppImages from "../../../constants/AppImage";
import { useNavigate } from "react-router-dom";

const Logout: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div
      className="xl:mt-10 lg:mt-9 md:mt-8 mt-7
    


    xl:px-6 lg:px-5 md:px-4 px-3
    xl:p7-8 lg:py-7 md:py-6 py-5

    rounded-2xl
      bg-bgPrimary

    shadow-md

    "
    >
      <SectionTitle title="Account" />

      <div
        onClick={() => navigate("/")}
        className="w-full md:w-1/2 flex items-center justify-between bg-placeHolder rounded-lg

      xl:mt-10 lg:mt-9 md:mt-8 mt-7


        
  px-3  cursor-pointer transition hover:bg-bgSecondary
        




  
h-14


        "
      >
        <span className="text-textPrimary font-semibold sm:text-sm  text-xs">
          Logout
        </span>

        <img
          src={AppImages.logout_icon}
          alt=""
          className="md:w-8 md:h-8 h-6 w-6"
        />
      </div>
    </div>
  );
};

export default Logout;
