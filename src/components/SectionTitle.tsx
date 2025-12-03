import React from "react";

interface SectionProps {
  title: string;
}

const SectionTitle: React.FC<SectionProps> = ({ title }) => {
  return (
    <div className="space-y-2">
      <h5 className="xl:text-xl lg:text-lg md:text-base text-sm font-bold text-textPrimary">
        {title}
      </h5>
    </div>
  );
};

export default SectionTitle;
