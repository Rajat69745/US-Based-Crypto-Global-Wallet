import React from "react";
import AppImages from "../../../constants/AppImage";
import { useNavigate } from "react-router-dom";

const WalletDetailsCard: React.FC = () => {
  const navigate = useNavigate();
  const handlers = [
    {
      icon: AppImages.arrow_up_icon,
      label: "Send",
      path: "/send-crypto",
    },
    {
      icon: AppImages.arrow_down_icon,

      label: "Receive",
      path: "/receive-crypto",
    },
    {
      icon: AppImages.qr_code_icon,

      label: "Scan QR",
      path: "",
    },
  ];

  return (
    <div
      className="

      h-fit
        flex
        flex-col
        sm:flex-row
        justify-between
        gap-4
        sm:gap-6

        rounded-[1.25rem]
        py-8
        sm:py-12
        w-full
        lg:py-16
        px-4
        sm:px-6
        sm:pr-4
        lg:pl-10
        lg:pr-7
        bg-primaryDark
      "
      style={{
        backgroundImage: `url(${AppImages.wallet_details_banner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex-shrink-0">
        <h3
          className="
            text-textWhite
            font-bold

            text-sm
            sm:text-base
          "
        >
          Wallet Balance
        </h3>

        <h3
          className="
            mt-3
            sm:mt-4
            mb-4
            sm:mb-6
            font-Nunito
            text-textWhite
            font-bold
            text-2xl
            sm:text-3xl
            lg:text-[2rem]
          "
        >
          $13,280.25
        </h3>

        <div className="flex gap-3 sm:gap-4 items-center flex-wrap">
          <div
            className="
              flex
              gap-1
              py-[0.438rem]
              justify-center
              items-center
              border-[0.094rem]
              border-[#d3d8dd]
              rounded-full
              px-[1.094rem]
              bg-bgPrimary
            "
          >
            <img
              src={AppImages.profit_icon}
              className="w-5 h-5 sm:w-6 sm:h-6"
              alt="Up arrow"
            />
            <h5 className="text-sm font-Nunito text-darkGreen font-light">
              2.5%
            </h5>
          </div>

          <h5
            className="
              text-textWhite
              font-semibold
              text-xs
              sm:text-sm
              font-Nunito
            "
          >
            $13,280.25
          </h5>
        </div>
      </div>

      <div className="flex gap-3 sm:gap-4 lg:gap-5 justify-center sm:justify-end flex-wrap sm:flex-nowrap">
        {handlers.map((el, index) => {
          return (
            <button
              onClick={() => navigate(el.path)}
              key={index}
              className="
                flex

                active:scale-[0.99]
                cursor-pointer
                items-center
                justify-center
                flex-col
                gap-2
                sm:gap-3
                border
                border-[#7bb4d9]
                rounded-2xl
                px-3
                sm:px-4
                lg:px-[1.063rem]
                py-2
                sm:py-3
                lg:py-[0.75rem]
                min-w-[5.5rem]
                sm:min-w-[6rem]
              "
            >
              <div
                className="

                bg-bgPrimary

                  rounded-full
                  p-3
                  sm:p-4
                  lg:p-[1.063rem]
                "
              >
                <img
                  src={el.icon}
                  alt={el.label}
                  className="w-6 h-6 sm:w-7 sm:h-7"
                />
              </div>

              <h5
                className="
                  text-sm
                  sm:text-base
                  font-semibold
                  font-Nunito
                  text-textWhite
                "
              >
                {el.label}
              </h5>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default WalletDetailsCard;
