import React from "react";
import AppImages from "../../../constants/AppImage";

const DepositViaAddress: React.FC = () => {
  return (
    <div
      className="rounded-2xl
  
  bg-secondary


  xl:mt-10 lg:mt-9 md:mt-8 sm:mt-7 mt-6

  xl:py-11 lg:py-10 md:py-9 sm:py-8 py-7
  border border-primaryLight


  flex 

  justify-center
  items-center
  flex-col
  "
    >
      <h4 className="xl:text-2xl lg:text-xl md:text-lg text-base text-textPrimary font-bold ">
        Deposit Via Address
      </h4>
      <p className="xl:text-base lg:text-sm text-xs  text-textPrimary font-semibold mt-1 ">
        Send funds to your wallet
      </p>

      <img
        src={AppImages.qr_code_black}
        alt=""
        className="
        xl:mt-11 lg:mt-10 md:mt-9 mt-8
        
        xl:w-55 lg:w-50 md:w-45 w-40
        
        xl:h-55 lg:h-50 md:h-45 h-40

        "
      />
    </div>
  );
};

export default DepositViaAddress;
