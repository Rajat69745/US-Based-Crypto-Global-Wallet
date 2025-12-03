import React from "react";
import AppImages from "../../../constants/AppImage";

const FeeSection: React.FC = () => {
  return (
    <div
      className="


    xl:p-8 lg:p-7 md:p-6 sm:px-5 p-4 

    border border-borderYellow

    rounded-lg

    bg-lightYellow

    xl:mt-7 lg:mt-6 md:mt-5 mt-4
    
    flex justify-between items-center
    "
    >
      <div>
        <h5 className="xl:text-xl lg:text-lg md:text-base text-sm md:font-bold font-semibold text-darkYellow">
          Fee : 0.000001656
        </h5>

        <p className="xl:text-base lg:text-sm text-xs  md:font-semibold font-normal text-textSecondary mt-1">
          This fee is based on amount details you fill
        </p>
      </div>

      <img
        src={AppImages.fee_image}
        alt=""
        className="

xl:w-17 lg:w-16 md:w-15 sm:w-14 w-10
xl:h-17 lg:h-16 md:h-15 sm:h-14 h-10

"
      />
    </div>
  );
};

export default FeeSection;
