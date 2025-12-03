import React from "react";
import WalletDetailsCard from "../components/WalletDetailsCard";
import MyAssets from "../components/MyAssets";
import RecentTransactions from "../components/RecentTransactions";
import CryptoOverviewSection from "../components/CryptoOverviewSection";
import TrendingAuctions from "../components/TrendingAuctions";

const DashboardPage: React.FC = () => {
  return (
    <div>
      <div
        className="flex justify-between lg:flex-row flex-col
      
       xl:gap-6 lg:gap-5 gap-8
      "
      >
        <WalletDetailsCard />

        <MyAssets />
      </div>

      <div
        className="flex xl:flex-row flex-col
      
      xl:mt-10 lg:mt-9 md:mt-8 mt-7

        
       xl:gap-6 lg:gap-5 gap-8

      "
      >
        <RecentTransactions />

        <CryptoOverviewSection />
      </div>

      <TrendingAuctions />
    </div>
  );
};

export default DashboardPage;
