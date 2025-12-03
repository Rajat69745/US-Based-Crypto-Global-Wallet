import React from "react";
import AppDivider from "../../../components/AppDivider";

const TermsAndConditions: React.FC = () => {
  const data = [
    {
      pointer:
        "The referral offer is valid only when your friend signs up using your unique referral link or through the referral section of the app.",
    },

    {
      pointer:
        "The reward is applied after your friend successfully completes their first crypto transaction on the platform.",
    },

    {
      pointer:
        "The referrer will receive a 5% bonus on their next transaction, while the friend will get a 5%discount/bonus on their first transaction.",
    },

    {
      pointer:
        "Referral rewards cannot be combined with any other promotional offers, bonuses, or coupon codes.",
    },

    {
      pointer:
        "Global trades reserves the right to modify, suspend, or discontinue the referral program at any time without prior notice.",
    },
  ];

  return (
    <div
      className="bg-lightGrey
    
    md:rounded-4xl rounded-2xl

    xl:mt-10 lg:mt-9 md:mt-8 mt-7


    xl:py-12 lg:py-11 md:py-10 py-9

    xl:px-8 lg:px-7 md:px-6 px-5


    xl:mx-10 lg:mx-9 md:mx-8 sm:mx-7 mx-4
    "
    >
      <h5 className="xl:text-xl lg:text-lg md:text-base text-sm font-bold text-textPrimary mb-8">
        HOW IT WORKS?
      </h5>
      {data.map((el, i) => (
        <div>
          <div className="flex gap-3 mt-6">
            <div
              className="





                 bg-primaryMedium
        rounded-full
        flex items-center justify-center


xl:h-10
xl:w-10

w-8
h-8



    "
            >
              {
                <h5
                  className="xl:text-lg lg:text-base md:text-sm text-xs font-semibold text-primary
                
                m-4
                "
                >
                  {i + 1}
                </h5>
              }
            </div>

            <h6 className="xl:text-lg lg:text-base md:text-sm text-xs font-semibold text-textSecondary ">
              {el.pointer}
            </h6>
          </div>

          <AppDivider thickness="2px" color="bg-bgPrimary" />
        </div>
      ))}
    </div>
  );
};

export default TermsAndConditions;
