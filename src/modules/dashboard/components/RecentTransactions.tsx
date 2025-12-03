import React from "react";

import { useNavigate } from "react-router-dom";
import AppImages from "../../../constants/AppImage";
import { shortenAddress } from "../helpers/dashboard_helpers";

const RecentTransactions: React.FC = () => {
  const navigate = useNavigate();
  const tokenData = [
    {
      id: 1,

      icon: AppImages.arrow_down_green_icon,

      name: "Received TRON",
      amount: "0.0824 USDT",
      transactionId: "0x1a2b3c4d5e6f7a8b9c0d1e2f7f8e",
      time: "2 hrs ago",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: true,
    },
    {
      id: 2,
      icon: AppImages.arrow_up_red_icon,
      transactionId: "61x1a2b3c4d5e6f7a8b9c0d1e2fuu8e",

      time: "Yesterday",
      name: "Sent TRON",
      amount: "0.0824 USDT",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: false,
    },

    {
      id: 3,

      icon: AppImages.arrow_down_green_icon,

      transactionId: "9r1a2b3c4d5e6f7a8b9c0d1e2f7ffe5",

      time: "02/10/2024",

      name: "Received TRON",
      amount: "0.0824 USDT",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: true,
    },
    {
      id: 4,

      icon: AppImages.arrow_up_red_icon,

      transactionId: "0x1a2b3c4d5e6f7a8b9c0d1e2f7f8e",

      name: "Sent TRON",
      amount: "0.0824 USDT",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: false,
      time: "06/10/2024",
    },
  ];
  return (
    <div
      className="

      bg-bgPrimary
       shadow-sm
          rounded-[1.25rem]
       sm:rounded-[1.5rem]

       w-full

       py-4
       px-4
       md:py-6


       bg-background
md:px-6
  
   "
    >
      <div className="flex justify-between mb-4 lg-mb-6">
        <h2
          className="


            text-sm

           sm:text-lg
           lg:text-xl
           font-bold
           font-Nunito
           text-black
         "
        >
          RECENT TRANSACTIONS
        </h2>

        <button
          onClick={() => navigate("/transaction-history")}
          className="
           flex
           items-center
           gap-1

           cursor-pointer
           text-textPrimary
         
            text-sm
           sm:text-lg
           lg:text-lg
           xl:text-xl
           font-bold
           font-Nunito

           hover:opacity-70
           transition-opacity
         "
        >
          VIEW ALL
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4 sm:w-5 sm:h-5"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div
        className="
    
                    
    flex flex-col

   gap-2  md:gap-5
     "
      >
        {tokenData.map((token) => (
          <div
            key={token.id}
            className="flex items-center justify-between py-2 sm:py-3 rounded-xl transition-colors"
          >
            {/* Left: Icon and Name */}
            <div className="flex items-center gap-2 sm:gap-3 flex-1">
              <div
                className={`p-2 lg:p-4 rounded-full ${
                  token.isPositive ? "bg-lightGreen" : "bg-lightRed"
                }`}
              >
                <img
                  src={token.icon}
                  alt={token.name}
                  className="w-3 h-3 md:w-6 md:h-6 object-contain"
                />
              </div>

              <div>
                <h3 className="text-xs sm:text-base lg:text-lg font-semibold font-Nunito text-textPrimary">
                  {token.name}
                </h3>

                <div className="flex gap-1 lg:gap-3 items-center">
                  <h3 className="text-xs lg:text-sm md:font-semibold font-normal font-Nunito text-textSecondary">
                    {shortenAddress(token.transactionId)}
                  </h3>
                  <p className="text-[#cad0d8] text-[4px]">⬤</p>
                  <h3 className="text-[10px] lg:text-sm md:font-semibold font-light font-Nunito text-textSecondary">
                    {token.time}
                  </h3>
                </div>
              </div>
            </div>

            {/* Right: Amount and Value */}
            <div className="text-right">
              <h3 className="text-xs sm:text-base lg:text-lg font-semibold font-Nunito text-black">
                {token.amount}
              </h3>

              <div className="flex items-center justify-end gap-1.5 sm:gap-3">
                <span className="text-[10px] sm:text-sm md:font-semibold font-Nunito text-textSecondary">
                  {token.value}
                </span>

                <div className="flex items-center gap-0.5">
                  <img
                    src={
                      token.isPositive
                        ? AppImages.loss_icon
                        : AppImages.profit_icon
                    }
                    alt=""
                    className="w-4 h-4 md:w-8 md:h-8"
                  />
                  <span className="text-[10px] sm:text-sm lg:text-base md:font-semibold font-Nunito text-darkGreen">
                    {token.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;
