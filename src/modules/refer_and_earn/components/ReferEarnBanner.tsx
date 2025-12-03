import React from "react";
import { toast } from "react-toastify";
import AppImages from "../../../constants/AppImage";

const ReferAndEarnBanner: React.FC = () => {
  const referralCode = "SIMGLOBAL255";

  const handleShare = () => {
    navigator.clipboard.writeText(referralCode);

    toast.success("Referral Code Copied!", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
    });
  };
  return (
    <div className="relative lg:mt-10 md:mt-7 mt-5">
      <div
        className="flex bg-gradient-to-b from-[#002943] to-[#005993] items-start lg:items-center lg:flex-row flex-col pb-5
    

    
     "
      >
        <div
          className="lg:pt-20 md:pt-15 pt-10 lg:pb-25 pb-5

lg:mt-10 md:mt-7 mt-5



lg:w-1/2
  
   lg:px-10 md:px-8 px-5
   "
        >
          <div>
            <h2
              className="text-textWhite
        md:font-extrabold font-bold font-Nunito lg:text-4xl md:text-3xl text-xl"
            >
              Refer & Earn
            </h2>

            <h4
              className="text-textWhite
       md:font-bold font-semibold font-Nunito  lg:text-2xl md:text-xl text-base lg:mt-12 md:mt-8 mt-5 lg:mb-3 md:mb-2 mb-2"
            >
              Earn $10 For Each Referral
            </h4>

            <h4 className="text-textWhite md:font-bold font-semibold font-Nunito lg:text-xl md:text-lg text-sm lg:mb-11 md:mb-8 mb-5">
              Invite your friends to join G-Wallet and earn rewards
              <br className="hidden md:block" /> {""}when they complete their
              first transaction
            </h4>

            <h5 className="text-primaryDim font-bold font-Nunito  lg:text-xl md:text-lg text-sm">
              TERMS & CONDITIONS APPLY.
            </h5>
          </div>
        </div>

        <div className="flex justify-end lg:w-1/2  ">
          <img
            src={AppImages.refer_and_earn_image}
            alt=""
            className=" w-1/2 lg:w-full
      
       "
          />
        </div>
      </div>

      <div
        className="flex z-15 
    
     -mt-6 md:-mt-8 lg:-mt-10
     justify-between md:gap-13 gap-6  w-full md:px-11 px-4"
      >
        <div
          className="
  
   md:px-6 px-3 md:py-6 py-3 md:rounded-2xl rounded-lg

   bg-primaryMedium
   w-full


   "
        >
          <h4
            className="text-primary
       md:font-bold font-semibold font-Nunito  lg:text-2xl md:text-xl text-xs
      
       xl:text-left text-center
       "
          >
            {referralCode}
          </h4>
        </div>

        <div
          onClick={handleShare}
          className="

         cursor-pointer

         active:scale-[0.98]
  
   md:px-6 px-3 md:py-6 py-3 md:rounded-2xl rounded-lg

   bg-primary
   xl:w-1/3
   w-full


   "
        >
          <h4
            className="text-textWhite
       md:font-bold font-semibold font-Nunito  lg:text-2xl md:text-xl text-xs  text-center "
          >
            SHARE CODE
          </h4>
        </div>
      </div>
    </div>
  );
};

export default ReferAndEarnBanner;
