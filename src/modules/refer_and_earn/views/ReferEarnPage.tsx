import React from "react";
import PageHeaderTitle from "../../../components/PageHeaderTitle";
import ReferAndEarnBanner from "../components/ReferEarnBanner";
import HowItWorks from "../components/HowItWorks";
import TermsAndConditions from "../components/TermsAndConditions";

const ReferEarnPage: React.FC = () => {
  return (
    <div
      className="
    
    





    "
    >
      <PageHeaderTitle currentPage="Refer" previousPage="Dashboard" />

      <div className="bg-bgPrimary">
        <ReferAndEarnBanner />
        <HowItWorks />
        <TermsAndConditions />
      </div>
    </div>
  );
};

export default ReferEarnPage;
