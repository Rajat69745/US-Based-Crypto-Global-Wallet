import React from "react";
import AppImages from "../../../constants/AppImage";
import clsx from "clsx";

const CryptoOverviewSection: React.FC = () => {
  const data = [
    {
      title: "Revenue",
      price: "5.00",

      icon: AppImages.eth_coin,
      tag: "ETH",
      profit: "2.5%",
    },

    {
      title: "Spending",
      price: "2.00",

      icon: AppImages.eth_coin,
      tag: "ETH",
      profit: "2.5%",
    },

    {
      title: "ROI",
      price: "+14.02",

      tag: "%",
      loss: "5.3%",
    },

    {
      title: "Estimated",
      price: "5.00",

      icon: AppImages.eth_coin,
      tag: "ETH",
      profit: "5.3%",
    },
  ];
  return (
    <div
      className="grid xl:grid-cols-2 lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-x-4 gap-y-6
    

      w-full
        xl:max-w-[26.75rem]

    "
    >
      {data.map((el) => (
        <div
          className="

          rounded-2xl

            
            bg-bgPrimary

            flex flex-col items-center justify-center
            

        shadow-md


            p-8

            "
        >
          <p className="text-sm text-textPrimary font-semibold">{el.title}</p>

          <div className="mt-4 mb-7 flex items-center">
            {el.icon && <img src={el.icon} className="w-10 h-10" />}

            <h3
              className="text-3xl

font-bold
text-textPrimary
"
            >
              {el.price}
            </h3>

            <p
              className="text-xs text-textSecondary font-medium
            
            ml-3
            "
            >
              {el.tag}
            </p>
          </div>

          <div
            className="flex gap-1 items-center
          
          border-1

          border-[#d3d8dd]
          px-10 py-3

          rounded-xl

          shadow-sm
          "
          >
            <img
              src={el.profit ? AppImages.profit_icon : AppImages.loss_icon}
              className="w-6 h-6"
              alt=""
            />

            <p
              className={clsx(
                el.profit
                  ? "text-darkGreen"
                  : "text-darkRed font-semibold text-base"
              )}
            >
              {el.profit || el.loss}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CryptoOverviewSection;
