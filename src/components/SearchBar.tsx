import clsx from "clsx";

import React from "react";
import AppImages from "../constants/AppImage";

type SearchBarProps = {
  bgColor?: string;
  placeholder: string;
};

const SearchBar: React.FC<SearchBarProps> = ({
  bgColor = "bg-placeHolder",
  placeholder,
}) => {
  return (
    <div
      className={clsx(
        "xl:h-14 lg:h-13 md:h-12 h-11 rounded-full flex gap-3 items-center xl:px-6 lg:px-5 md:px-4 px-3",
        bgColor
      )}
    >
      <img
        src={AppImages.search_icon}
        alt=""
        className="lg:h-6 lg:w-6 md:w-5 md:h-5  w-4 h-4"
      />

      <input
        placeholder={placeholder}
        className="text-textSecondary outline-none font-normal md:text-sm text-xs w-full"
      />
    </div>
  );
};

export default SearchBar;
