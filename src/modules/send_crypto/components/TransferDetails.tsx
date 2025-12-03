import React from "react";
import SectionTitle from "../../../components/SectionTitle";
import AppInputField from "../../../components/AppInputField";
import { Mail } from "lucide-react";
import AppImages from "../../../constants/AppImage";

const TransferDetails: React.FC = () => {
  return (
    <div
      className="mt-7


    xl:mb-12 lg:mb-11 md:mb-10 sm:mb-9 mb-8
    "
    >
      <SectionTitle title="TRANSER DETAILS" />

      <div
        className="flex flex-col gap-8
      
      xl:mt-8 lg:mt-7 md:mt-6 sm:mt-5 mt-4

      "
      >
        <AppInputField
          bgColor="bg-secondary"
          placeholder="Token Address"
          startIcon={
            <img
              src={AppImages.token_address_icon}
              alt="search"
              className="w-6 h-6"
            />
          }
        />

        <AppInputField
          bgColor="bg-secondary"
          placeholder="Email Address (Optional)"
          startIcon={<Mail className="w-5 h-5 text-textSecondary" />}
        />

        <AppInputField bgColor="bg-secondary" placeholder="Note (Optional)" />
      </div>
    </div>
  );
};

export default TransferDetails;
