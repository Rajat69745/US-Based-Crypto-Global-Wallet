import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

// Example list of crypto options
const cryptoList = [
  {
    lang: "English",
  },
  {
    lang: "Hindi",
  },
  {
    lang: "Kannada",
  },
];

const ChangeLanguage: React.FC = () => {
  const [selected, setSelected] = useState(cryptoList[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className=" w-full relative">
      <label
        className={
          "  absolute -top-4 text-xs ml-3 z-10 text-textPrimary font-medium "
        }
      >
        Change Language
      </label>
      <div
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between bg-placeHolder rounded-lg
        
  px-3  cursor-pointer transition hover:bg-bgSecondary
        




  
h-14


        "
      >
        {/* Left: Icon + Text */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-textPrimary font-semibold sm:text-sm  text-xs">
              {selected.lang}
            </span>
          </div>
        </div>

        {/* Right: Arrow */}

        <ChevronDown
          size={18}
          className={`text-textPrimary transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {/* Dropdown List */}
      {open && (
        <div className="absolute  bg-white rounded-2xl shadow-sm z-20 p-3 md:p-4 w-1/3">
          {cryptoList.map((crypto) => (
            <div
              key={crypto.lang}
              onClick={() => {
                setSelected(crypto);
                setOpen(false);
              }}
              className="flex items-center gap-3 p-2 md:p-3 rounded-xl cursor-pointer hover:bg-[#EDF7FD] transition"
            >
              <div className="flex flex-col">
                <span className="text-textPrimary  font-semibold sm:text-sm  text-xs">
                  {crypto.lang}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChangeLanguage;
