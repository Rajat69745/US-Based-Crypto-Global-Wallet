import { ChevronRight, PlusCircle } from "lucide-react";
import React from "react";
import AppImages from "../../../constants/AppImage";

const GwalletBalanceCard: React.FC = () => {
  return (
    <div
      className="

        rounded-3xl
        p-5
        m-5
        shadow-lg
        text-white
        overflow-hidden
      "
      style={{
        backgroundImage: `url(${AppImages.wallet_g_balance_banner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gradient */}

      {/* Foreground content */}
      <div className="">
        <p className="text-xs md:text-base font-Nunito  mb-3 text-center text-[#D7D7DA]">
          Gwallet Balance
        </p>

        <h1 className="text-3xl font-bold mb-1 font-Nunito text-center">
          1,034.02
        </h1>

        <div className="flex items-center justify-center gap-2">
          <div className="w-6 h-6 bg-bgPrimary rounded-full flex justify-center items-center">
            <img src={AppImages.eth_coin} alt="ETH" className="w-4 h-4" />
          </div>
          <p className="text-sm">ETH</p>
        </div>

        <button className="flex cursor-pointer items-center justify-between mt-4 px-4 bg-white text-blue-800 font-semibold rounded-xl py-2.5 w-full hover:bg-blue-50 transition-all">
          <PlusCircle className="w-5 h-5" />
          <p className="font-Nunito text-sm text-textPrimary">Top Up Balance</p>

          <ChevronRight className="w-5 h-5 text-textSecondary" />
        </button>
      </div>
    </div>
  );
};

export default GwalletBalanceCard;
