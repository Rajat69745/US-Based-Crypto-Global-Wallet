import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import AppImages from "../../../constants/AppImage";
import SectionTitle from "../../../components/SectionTitle";

// Example list of crypto options
const cryptoList = [
  {
    id: "eth",
    name: "CRYPTO",
    sub: "USDT",
    icon: AppImages.token_usd_coin,
  },
  {
    id: "btc",
    name: "BTC",
    sub: "USDT",

    icon: AppImages.eth_coin,
  },
  {
    id: "bnb",
    name: "ETH",
    sub: "USDT",

    icon: AppImages.token_usd_coin,
  },
];

const AmountIn: React.FC = () => {
  const [selected, setSelected] = useState(cryptoList[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className=" w-full ">
      <SectionTitle title="Amount In" />
      <div
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between bg-[#EDF7FD] rounded-lg
        
  px-3  cursor-pointer transition hover:bg-[#e1f1fa]
        


  md:mt-2 mt-1

  
lg:h-17
md:h-16
sm:h-15
h-14


        "
      >
        {/* Left: Icon + Text */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-primary font-semibold sm:text-sm  text-xs">
              {selected.name}
            </span>
          </div>
        </div>

        {/* Right: Arrow */}

        <ChevronDown
          size={18}
          className={`text-primary transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      <h6 className="xl:text-lg lg:text-base md:text-sm text-xs font-normal text-primaryLight mt-1">
        Available : 0.00 INR
      </h6>

      {/* Dropdown List */}
      {open && (
        <div className="absolute  bg-white rounded-2xl shadow-sm z-20 p-3 md:p-4 w-1/2">
          {cryptoList.map((crypto) => (
            <div
              key={crypto.id}
              onClick={() => {
                setSelected(crypto);
                setOpen(false);
              }}
              className="flex items-center gap-3 p-2 md:p-3 rounded-xl cursor-pointer hover:bg-[#EDF7FD] transition"
            >
              <div className="flex flex-col">
                <span className="text-textPrimary  font-semibold sm:text-sm  text-xs">
                  {crypto.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AmountIn;
