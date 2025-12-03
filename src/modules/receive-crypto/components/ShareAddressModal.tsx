import React from "react";
import AppButton from "../../../components/AppButtons";
import { useNavigate } from "react-router-dom";
import AppImages from "../../../constants/AppImage";

interface ShareAddressModalProps {
  openModal: boolean;
  handleClose: () => void;
}

const ShareAddressModal: React.FC<ShareAddressModalProps> = ({
  openModal,
  handleClose,
}) => {
  if (!openModal) return null;

  const navigate = useNavigate();
  return (
    <div
      className="fixed
      

      inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm transition-all duration-300"
      onClick={handleClose}
    >
      <div
        className="bg-gradient-to-b from-[#002943] to-[#005993] text-center rounded-2xl p-6 md:p-8 lg:p-10 xl:p-12 w-[95%] shadow-lg
        
        

        "
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={AppImages.share_address_gif}
          className="xl:h-62 xl:w-62 lg:h-55 lg:w-55 md:w-50 md:h-50  w-35 h-35 mx-auto mb-5"
          alt=""
        />
        {/* Success Message */}
        <h2 className="text-2xl md:text-3xl font-semibold text-textWhite mb-2">
          0.2ETH has been sent successfully!
        </h2>
        <p className="text-textWhite text-sm md:text-base mb-8">
          Success! Your crypto has been sent to the recipient&apos;s wallet.
        </p>

        {/* Transaction Summary */}
        <div
          className="bg-white rounded-xl p-4 sm:p-6 md:p-8 shadow-md
        

        xl:mt-25 lg:mt-20 md:mt-15 mt-10
        "
        >
          <h3 className="text-left font-semibold mb-4 text-gray-900">
            Transaction Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-5 gap-y-3 gap-x-4 text-left">
            <div>
              <p className="text-gray-500 text-sm">Amount Sent</p>
              <p className="font-medium text-gray-900">0.25 ETH</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Wallet Address</p>
              <p className="font-medium text-gray-900 truncate">
                0v56565564646454cc
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Transaction Id</p>
              <p className="font-medium text-gray-900">#164646565</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Date & Time</p>
              <p className="font-medium text-gray-900">Thursday 01-05-2025</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Network Fee</p>
              <p className="font-medium text-gray-900">0.00002 ETH</p>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8">
            <AppButton
              buttonTitle="GO TO HOMEPAGE"
              onClick={() => {
                navigate("/home");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareAddressModal;
