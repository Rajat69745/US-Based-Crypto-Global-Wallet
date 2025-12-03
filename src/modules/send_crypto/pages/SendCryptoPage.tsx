import React from "react";
import PageHeaderTitle from "../../../components/PageHeaderTitle";
import SelectCrypto from "../components/SelectCrypto";
import AmountDetails from "../components/AmountDetails";
import TransferDetails from "../components/TransferDetails";
import AppButton from "../../../components/AppButtons";

const SendCryptoPage: React.FC = () => {
  return (
    <div
      className="
    
    





    "
    >
      <PageHeaderTitle currentPage="Send Crypto" previousPage="Dashboard" />

      <div
        className="xl:px-9 lg:px-8 md:px-7 sm:px-6 px-5 xl:my-12 lg:my-11 md:my-10 sm:my-9 my-8 bg-bgPrimary rounded-4xl
      
      xl:py-12 lg:py-11 md:py-10 sm:py-9 py-8

      "
      >
        <SelectCrypto />

        <AmountDetails />
        <TransferDetails />
        <AppButton buttonTitle="SEND" />
      </div>
    </div>
  );
};

export default SendCryptoPage;
