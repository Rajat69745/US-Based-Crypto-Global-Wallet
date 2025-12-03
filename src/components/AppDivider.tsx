import React from "react";

interface AppDividerProps {
  color?: string; // tailwind color or custom hex
  thickness?: string;
  marginY?: string;
  width?: string;
}

const AppDivider: React.FC<AppDividerProps> = ({
  color = "bg-borderLightBlue", // default Tailwind gray-400 hex
  thickness = "1px",
  marginY = "my-4",
  width = "w-full",
}) => {
  return (
    <div
      className={`${width} ${marginY} ${color}`}
      style={{
        height: thickness,
        backgroundColor: color,
      }}
    />
  );
};

export default AppDivider;
