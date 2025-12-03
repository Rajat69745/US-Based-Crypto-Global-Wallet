import React from "react";
import AppImages from "../../../constants/AppImage";

const RedeemSection: React.FC = () => {
  return (
    <div
      className="xl:h-14 lg:h-13 md:h-12 h-11 rounded-full
  
  bg-placeHolder

  flex items-center justify-center gap-3 

  xl:px-6 lg:px-5 md:px-4 px-3 w-fit
  "
    >
      <div
        className="xl:h-11 lg:h-10 md:h-9 h-8 
      
bg-secondary flex items-center

      xl:w-25 lg:w-24 md:w-22 w-20


      justify-center gap-2 rounded-full

      "
      >
        <img
          src={AppImages.usdc_coin}
          alt=""
          className="xl:w-5 xl:h-5 lg:w-4 lg:h-4 md:w-3 md:h-3"
        />

        <p className="xl:text-base lg:text-sm text-xs font-bold text-primary">
          150
        </p>
      </div>

      <p className="xl:text-base lg:text-sm text-base font-medium text-primary">
        Redeem
      </p>
    </div>
  );
};

export default RedeemSection;
