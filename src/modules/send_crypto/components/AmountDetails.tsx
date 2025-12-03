import React from "react";
import SectionTitle from "../../../components/SectionTitle";
import AmountIn from "./AmountIn";
import SendingAmount from "./SendingAmount";
import FeeSection from "./FeeSection";

const AmountDetails: React.FC = () => {
  return (
    <div className="xl:mt-10 lg:mt-9 md:mt-8 sm:mt-7 mt-6">
      <SectionTitle title="AMOUNT DETAILS" />

      <div
        className="flex md:flex-row flex-col gap-6
      
      xl:mt-8 lg:mt-7 md:mt-6 mt-5
      "
      >
        <AmountIn />

        <SendingAmount />
      </div>

      <FeeSection />
    </div>
  );
};

export default AmountDetails;
