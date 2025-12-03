import React, { useState } from "react";
import PageHeaderTitle from "../../../components/PageHeaderTitle";
import AppButton from "../../../components/AppButtons";
import SelectCrypto from "../../send_crypto/components/SelectCrypto";
import DepositViaAddress from "../components/DepositViaAddress";
import ShareCode from "../components/ShareCode";
import AppDivider from "../../../components/AppDivider";
import ShareAddressDetailsSections from "../components/ShareAddressDetailsSections";
import ShareAddressModal from "../components/ShareAddressModal";

const ReceiveCryptoPage: React.FC = () => {
  // 🔹 State for modal visibility
  const [openModal, setOpenModal] = useState(false);

  // 🔹 Function to open modal
  const handleModal = () => {
    setOpenModal(true);
  };

  // 🔹 Function to close modal (passed to modal)
  const handleCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <div
      className="


      "
    >
      {/* Header */}
      <PageHeaderTitle currentPage="Receive Crypto" previousPage="Dashboard" />

      {/* Crypto Card Section */}
      <div
        className="
          xl:px-9 lg:px-8 md:px-7 sm:px-6 px-5 
          xl:my-12 lg:my-11 md:my-10 sm:my-9 my-8 
          bg-bgPrimary lg:rounded-4xl md:rounded-3xl rounded-2xl
          xl:py-12 lg:py-11 md:py-10 sm:py-9 py-8
          shadow-md
        "
      >
        <SelectCrypto />

        <DepositViaAddress />

        {/* Divider Section */}
        <div
          className="
            flex justify-between items-center gap-2
            xl:my-10 lg:my-9 md:my-8 my-6
          "
        >
          <AppDivider />
          <h4 className="font-bold text-textSecondary xl:text-2xl lg:text-xl md:text-lg text-base">
            or
          </h4>
          <AppDivider />
        </div>

        <ShareCode />
      </div>

      {/* Details Section */}
      <ShareAddressDetailsSections />

      {/* Share Button */}
      <div className="mt-8 text-center">
        <AppButton buttonTitle="SHARE ADDRESS" onClick={handleModal} />
      </div>

      {/* Success Modal */}
      <ShareAddressModal openModal={openModal} handleClose={handleCloseModal} />
    </div>
  );
};

export default ReceiveCryptoPage;
