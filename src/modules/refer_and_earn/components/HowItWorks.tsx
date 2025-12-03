import React from "react";
import AppImages from "../../../constants/AppImage";

const HowItWorks: React.FC = () => {
  const data = [
    {
      icon: AppImages.refer_icon_1,
      title: "Invite Your Friends",
      descripton: "Share your referral link or add your friend in referral",
    },

    {
      icon: AppImages.refer_icon_2,

      title: "They Join the Fam",
      descripton:
        "Your friend must sign up using your unique link or referral code",
    },

    {
      icon: AppImages.refer_icon_3,

      title: "Double the Discount",
      descripton:
        "You both get 5% off on your next service after your friend's first booking.",
    },

    {
      icon: AppImages.refer_icon_4,

      title: "Keep Referring, Keep Saving",
      descripton: "Refer more, save more!",
    },
  ];

  return (
    <div
      className="bg-gradient-to-b from-secondary to-bgPrimary
    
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
      {data.map((el) => (
        <div className="flex gap-3 mt-6">
          <img
            src={el.icon}
            alt=""
            className="xl:w-14 xl:h-14 lg:h-13 lg:w-13 md:h-12 md:w-12 w-10 h-10"
          />

          <div>
            <h4 className="xl:text-2xl lg:text-xl md:text-lg text-base font-bold text-textPrimary mb-1">
              {el.title}
            </h4>

            <h6 className="xl:text-lg lg:text-base md:text-sm text-xs font-semibold text-textSecondary ">
              {el.descripton}
            </h6>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HowItWorks;
