import React from "react";
import AppImages from "../../../constants/AppImage";

const AuthBanner: React.FC = () => {
  return (
    <div
      className="hidden xl:w-1/2
    

      xl:flex flex-col items-center justify-center 
    bg-[#12162d]
    "
    >
      <img src={AppImages.app_logo} alt="logo" className="w-57 h-20" />

      <h2
        className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl
          xl:leading-16 lg:leading-14 md:leading-12 leading-9

          text-center
          mt-17
          font-extrabold text-textWhite"
      >
        Your Digital Value,
        <br />
        <span className="text-primary">Secured</span> &
        <span className="text-primary"> Simplified</span>
      </h2>

      <div className="flex  items-end">
        <img
          src={AppImages.auth_banner_image}
          alt="logo"
          className="w-full h-120"
        />
      </div>
    </div>
  );
};

export default AuthBanner;
