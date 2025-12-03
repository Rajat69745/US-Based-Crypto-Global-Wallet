import React, { useState } from "react";
import AppImages from "../../../constants/AppImage";

// Import your actual coin icon
// import usdCoinIcon from "../../../assets/png/usd_coin_icon.png";
// import arrowUpIcon from "../../../assets/png/arrow_up_icon.png";

const MyAssets: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"tokens" | "nfts">("tokens");

  const tokenData = [
    {
      id: 1,
      icon: AppImages.token_usd_coin,
      name: "USD Coin",
      amount: "0.0824 USDT",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: true,
    },
    {
      id: 2,

      icon: AppImages.token_usd_coin,

      name: "USD Coin",
      amount: "0.0824 USDT",
      value: "$2,345.64",
      change: "+2.5%",
      isPositive: true,
    },
  ];

  const nftData = [
    {
      id: 1,

      icon: AppImages.token_usd_coin,

      name: "Bored Ape #1234",
      collection: "BAYC",
      value: "$45,230.00",
    },
    {
      id: 2,

      icon: AppImages.token_usd_coin,

      name: "CryptoPunk #5678",
      collection: "Punks",
      value: "$78,450.00",
    },
  ];

  return (
    <div
      className="
        bg-bgPrimary
        rounded-[1.25rem]
        sm:rounded-[1.5rem]
        p-4
        sm:p-5
        lg:p-6
        w-full
        lg:max-w-[26.75rem]
        h-auto

        shadow-sm
      "
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 lg:mb-5">
        <h2
          className="
            text-lg
            sm:text-xl
            lg:text-2xl
            font-bold
            font-Nunito
            text-textPrimary
          "
        >
          MY ASSETS
        </h2>

        <button
          className="
            flex
            items-center
            gap-1
            text-black
            font-semibold
            font-Nunito
            text-sm
            sm:text-base
            lg:text-lg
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

      {/* Tabs */}
      <div
        className="
          bg-[#e8f4fb]
          rounded-full
          p-1.5
          flex
          gap-1.5
          mb-5
          lg:mb-6
        "
      >
        <button
          onClick={() => setActiveTab("tokens")}
          className={`
            flex-1
            py-2
            sm:py-2.5
            rounded-full
            font-semibold
            font-Nunito
            text-sm
            cursor-pointer
            sm:text-base
            lg:text-lg
            transition-all
            ${
              activeTab === "tokens"
                ? "bg-[#0a7abc] text-white shadow-md"
                : "bg-transparent text-black hover:bg-white/50"
            }
          `}
        >
          Tokens
        </button>
        <button
          onClick={() => setActiveTab("nfts")}
          className={`
            flex-1
            cursor-pointer

            py-2
            sm:py-2.5
            rounded-full
            font-semibold
            font-Nunito
            text-sm
            sm:text-base
            lg:text-lg
            transition-all
            ${
              activeTab === "nfts"
                ? "bg-[#0a7abc] text-white shadow-md"
                : "bg-transparent text-black hover:bg-white/50"
            }
          `}
        >
          NFTs
        </button>
      </div>

      {/* Token List */}
      {activeTab === "tokens" && (
        <div className="">
          {tokenData.map((token) => (
            <div
              key={token.id}
              className="


                flex
                items-center
                justify-between
                py-2
                sm:py-3
                hover:bg-gray-50
                rounded-xl
                px-2
                transition-colors
                cursor-pointer
              "
            >
              {/* Left: Icon and Name */}
              <div className="flex items-center gap-1 sm:gap-4 flex-1">
                <img
                  src={token.icon}
                  alt={token.name}
                  className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 object-contain"
                />

                <h3
                  className="
                    text-xs
                    sm:text-lg

                    xl:text-xl
                    font-semibold
                    font-Nunito
                    text-textPrimary
                  "
                >
                  {token.name}
                </h3>
              </div>

              {/* Right: Amount and Value */}
              <div className="text-left">
                <p
                  className="



  text-xs
                    sm:text-lg

                    lg:text-lg
                    xl:text-xl
                    font-semibold

                    mb-1
                    text-textPrimary
                  "
                >
                  {token.amount}
                </p>

                <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                  <span
                    className="
                    


text-xs
                    xl:text-sm
                    font-semibold
                      text-textSecondary
                    "
                  >
                    {token.value}
                  </span>

                  <div className="flex items-center gap-0.5">
                    <img
                      src={AppImages.profit_icon}
                      alt=""
                      className="xl:w-6 xl:h-6 lg:w-5 lg:h-5 w-4 h-4"
                    />
                    <span
                      className="
                      
                      text-xs
                    lg:text-sm
                    xl:text-base
                    font-semibold
                        text-green-500
                      "
                    >
                      {token.change}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* NFTs Tab Content */}
      {activeTab === "nfts" && (
        <div className="space-y-3 lg:space-y-4">
          {nftData.map((nft) => (
            <div
              key={nft.id}
              className="
                flex
                items-center
                justify-between
                py-2
                sm:py-3
                hover:bg-gray-50
                rounded-xl
                px-2
                transition-colors
                cursor-pointer
              "
            >
              {/* Left: NFT Image and Info */}
              <div className="flex items-center gap-3 sm:gap-4 flex-1">
                <div
                  className="
                    w-10
                    h-10
                    sm:w-12
                    sm:h-12
                    lg:w-14
                    lg:h-14
                    rounded-lg
                    overflow-hidden
                    flex-shrink-0
                    bg-gradient-to-br
                    from-purple-400
                    to-pink-400
                  "
                >
                  <img
                    src={nft.icon}
                    alt={nft.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3
                    className="
                      text-base
                      sm:text-lg
                      lg:text-xl
                      font-semibold
                      font-Nunito
                      text-black
                    "
                  >
                    {nft.name}
                  </h3>
                  <p
                    className="
                      text-xs
                      sm:text-sm
                      font-Nunito
                      text-gray-500
                    "
                  >
                    {nft.collection}
                  </p>
                </div>
              </div>

              {/* Right: Value */}
              <div className="text-right">
                <p
                  className="
                    text-base
                    sm:text-lg
                    lg:text-xl
                    font-semibold
                    font-Nunito
                    text-black
                  "
                >
                  {nft.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAssets;
