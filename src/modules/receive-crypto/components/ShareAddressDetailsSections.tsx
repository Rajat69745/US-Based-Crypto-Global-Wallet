import React from "react";

const ShareAddressDetailsSections: React.FC = () => {
  return (
    <div
      className="bg-lightRed
    
    
    xl:py-4 lg:py-3 py-2

    rounded-lg

    xl:px-6 lg:px-5 md:px-4 px-3

    xl:mb-16 lg:mb-12 md:mb-10 mb-8

    "
    >
      <h5
        className="font-bold 

text-erroRed


xl:text-xl lg:text-lg md:text-base text-sm
"
      >
        Only Send Tron to this account <br />
        Minimum deposit : 0.001
        <br />
        Transaction may take upto 30 minutes
      </h5>
    </div>
  );
};

export default ShareAddressDetailsSections;
