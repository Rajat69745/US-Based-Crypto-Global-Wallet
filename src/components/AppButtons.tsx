import React from "react";

type AppButtonProps = {
  buttonTitle: string;
  bgColor?: string;
  titleColor?: string;
  onClick?: () => void;
  className?: string;
  fontWeight?: string;
  fontSize?: string;
};

const AppButton: React.FC<AppButtonProps> = ({
  buttonTitle,
  bgColor = "bg-primary", // default background
  titleColor = "text-white", // default text color
  onClick,
  className = "",
  fontWeight,
  fontSize,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        ${bgColor} ${titleColor} 
      ${fontWeight} 
      ${fontSize} 

        rounded-[12px]

        cursor-pointer
        xl:h-15
        lg:h-14
        md:h-13
        h-12

        w-full
        text-sm
        md:text-base
        lg:text-lg 
        xl:text-lg
        font-bold
        transition-all duration-300 
        hover:opacity-90 active:scale-[0.98]
        ${className}
      `}
    >
      {buttonTitle}
    </button>
  );
};

export default AppButton;
