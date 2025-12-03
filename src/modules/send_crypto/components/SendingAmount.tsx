import React, { useState } from "react";

import AppImages from "../../../constants/AppImage";
import SectionTitle from "../../../components/SectionTitle";

// Example list of crypto options

const SendingAmount: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className=" w-full ">
      <SectionTitle title="Sending Amount" />
      <div
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between bg-[#EDF7FD] rounded-lg
        
  px-3  cursor-pointer transition hover:bg-[#e1f1fa]
        


  md:mt-2 mt-1


    
lg:h-17
md:h-16
sm:h-15
h-14

        "
      >
        <input
          className="xl:text-2xl lg:text-xl md:text-lg text-base text-primary font-bold
        

          h-9
          outline-none
        "
        />

        <div className="flex items-center gap-1">
          <img src={AppImages.usdc_coin} className="w-6 h-6" alt="" />

          <h6 className="font-semibold md:text-lg text-sm text-textSecondary">
            USDC
          </h6>
        </div>

        {/* Left: Icon + Text */}
      </div>
    </div>
  );
};

export default SendingAmount;
