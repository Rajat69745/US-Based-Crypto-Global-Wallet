import React from "react";

interface PageHeaderTitleProps {
  previousPage: string;
  currentPage: string;
}

const PageHeaderTitle: React.FC<PageHeaderTitleProps> = ({
  previousPage,
  currentPage,
}) => {
  return (
    <div className="space-y-2">
      <h3 className="xl:text-3xl lg:text-2xl md:text-xl text-lg font-bold text-textPrimary">
        {currentPage.toLocaleUpperCase()}
      </h3>

      <div className="flex items-center gap-2">
        <p className="lg:text-sm text-xs font-semibold text-textSecondary">
          {previousPage}
        </p>

        <span className="lg:text-sm text-xs text-textSecondary">.</span>

        <p className="lg:text-sm text-xs font-semibold text-textPrimary">
          {currentPage}
        </p>
      </div>
    </div>
  );
};

export default PageHeaderTitle;
