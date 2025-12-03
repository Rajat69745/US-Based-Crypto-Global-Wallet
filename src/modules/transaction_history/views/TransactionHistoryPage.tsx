import React, { useState } from "react";
import PageHeaderTitle from "../../../components/PageHeaderTitle";
import AppImages from "../../../constants/AppImage";
import { shortenAddress } from "../../dashboard/helpers/dashboard_helpers";
import SearchBar from "../../../components/SearchBar";

const TransactionHistoryPage: React.FC = () => {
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

    {
      id: 5,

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
      id: 6,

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

  // ✅ Tab state
  const [activeTab, setActiveTab] = useState<"All" | "Sent" | "Received">(
    "All"
  );

  // ✅ Filter logic
  const filteredData = tokenData.filter((token) => {
    if (activeTab === "All") return true;
    if (activeTab === "Sent") return !token.isPositive;
    if (activeTab === "Received") return token.isPositive;
    return true;
  });

  return (
    <div
      className=" xl:px-10 lg:px-9 md:px-8 sm:px-7 px-6 
    

    "
    >
      <PageHeaderTitle
        currentPage="Transaction History"
        previousPage="Dashboard"
      />

      {/* ✅ Tabs Section */}

      {/* ✅ Transactions List */}
      <div
        className="xl:px-6 lg:px-5 md:px-4 px-3 bg-bgPrimary md:rounded-3xl rounded-2xl
      
      shadow-md


      md:mt-10 mt-6
    xl:py-10 lg:py-9 md:py-8 sm:py-7 py-6


      "
      >
        <SearchBar placeholder="Search for transactions history..." />
        <div className="flex justify-between xl:mt-6 lg:mt-5 md:mt-4 mt-3">
          {["All", "Sent", "Received"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`xl:px-17 lg:px-16 md:px-15 px-6 
                
                xl:py-4 lg:py-3 md:py-2 py-1
                rounded-full font-semibold text-sm sm:text-base transition-all duration-300 

                cursor-pointer
                xl:mb-6 lg:mb-5 md:mb-4 mb-4
              ${
                activeTab === tab
                  ? "bg-primary text-textWhite shadow-md scale-105 xl:text-xl lg:text-lg md:text-base text-sm  "
                  : "bg-secondary text-primary hover:bg-gray-300   xl:text-xl lg:text-lg md:text-base text-sm"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredData.length === 0 ? (
          <p className="text-center py-6 text-gray-400 font-Nunito">
            No transactions found.
          </p>
        ) : (
          filteredData.map((token) => (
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
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionHistoryPage;
