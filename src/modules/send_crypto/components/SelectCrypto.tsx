import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import AppImages from "../../../constants/AppImage";
import SectionTitle from "../../../components/SectionTitle";

// Example list of crypto options
const cryptoList = [
  {
    id: "eth",
    name: "ETH",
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
    name: "BNB",
    sub: "USDT",

    icon: AppImages.token_usd_coin,
  },
];

const SelectCrypto: React.FC = () => {
  const [selected, setSelected] = useState(cryptoList[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className=" w-full ">
      <SectionTitle title="SELECT CRYPTO" />
      <div
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between bg-[#EDF7FD] rounded-xl md:rounded-2xl lg:rounded-3xl
        
       xl:px-13 lg:px-12 md:px-11 sm:px-10 px-4  cursor-pointer transition hover:bg-[#e1f1fa]
        
        xl:mt-7 lg:mt-6 md:mt-5 sm:mt-4 mt-3
        xl:py-5 lg:py-4 md:py-3  py-2

        "
      >
        {/* Left: Icon + Text */}
        <div className="flex items-center gap-3">
          <img
            src={selected.icon}
            alt={selected.name}
            className="xl:w-8 lg:w-7 md:w-6 sm:w-5 w-6


            xl:h-8 lg:h-7 md:h-6 sm:h-5 h-6

            

            
            "
          />
          <div className="flex flex-col gap-1">
            <span className="text-primary font-bold xl:text-xl lg:text-lg md:text-base sm:text-sm text-xs ">
              {selected.name}
            </span>
            <span className="text-primary xl:text-sm text-xs font-normal">
              {selected.sub}
            </span>
          </div>
        </div>

        {/* Right: Arrow */}
        <div className="w-7 h-7 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center">
          <ChevronDown
            className={`text-primary transition-transform duration-200 
              
             md:w-6 md:h-6 w-4 h-4
              ${open ? "rotate-180" : "rotate-0"}`}
          />
        </div>
      </div>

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
              <img
                src={selected.icon}
                alt={selected.name}
                className="xl:w-8 lg:w-7 md:w-6 sm:w-5 w-6


            xl:h-8 lg:h-7 md:h-6 sm:h-5 h-6

            

            
            "
              />
              <div className="flex flex-col">
                <span className="text-primary font-bold xl:text-xl lg:text-lg md:text-base sm:text-sm text-xs ">
                  {selected.name}
                </span>
                <span className="text-primary xl:text-sm text-xs font-normal">
                  {selected.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectCrypto;
