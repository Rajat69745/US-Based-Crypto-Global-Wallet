import React, { useState } from "react";

const PushNotification: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="w-full relative">
      <label
        className={
          "  absolute -top-4 text-xs ml-3 z-10 text-textPrimary font-medium "
        }
      >
        Push Notification
      </label>

      <div
        className="w-full flex items-center justify-between bg-placeHolder rounded-lg
        px-3 cursor-pointer transition hover:bg-bgSecondary h-14"
      >
        {/* Left: Text */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-textPrimary font-semibold sm:text-sm text-xs">
              {enabled ? "Turn off Notification" : "Turn on Notification"}
            </span>
          </div>
        </div>

        {/* Right: Responsive Toggle Switch */}

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={() => setEnabled(!enabled)}
            className="sr-only peer"
          />
          <div
            className="
              w-9 h-5 
              sm:w-10 sm:h-5 
              md:w-11 md:h-6 
              bg-gray-300 peer-focus:outline-none rounded-full 
              peer peer-checked:bg-green-500
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:border-gray-300 after:border after:rounded-full
              after:h-4 after:w-4 sm:after:h-4 sm:after:w-4 md:after:h-5 md:after:w-5
              after:transition-all duration-300 ease-in-out
              peer-checked:after:translate-x-full
            "
          ></div>
        </label>
      </div>
    </div>
  );
};

export default PushNotification;
