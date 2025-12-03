import React from "react";
import AppImages from "../../../constants/AppImage";
import AppButton from "../../../components/AppButtons";

const TrendingAuctions: React.FC = () => {
  const data = [
    {
      image: AppImages.nft1_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },

    {
      image: AppImages.nft2_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },

    {
      image: AppImages.nft3_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },

    {
      image: AppImages.nft4_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },

    {
      image: AppImages.nft5_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },

    {
      image: AppImages.nft6_image,

      title: "Ape In Love",
      likes: "21,5K Likes",
      cx_image: AppImages.nft1_image,

      cx_id: "@hawksg",

      price: "9.19",
      crypto: "ETH",
    },
  ];
  return (
    <div className="p-6 bg-bgPrimary rounded-2xl mt-10 ">
      <div className="flex justify-between mb-4 lg-mb-6 xl:mb-9">
        <h2
          className="


            text-sm

           sm:text-lg
           lg:text-xl
           font-bold
           font-Nunito
           text-black
         "
        >
          TRENDING AUCTIONS
        </h2>

        <button
          //   onClick={() => navigate("/transaction-history")}
          className="
           flex
           items-center
           gap-1

           cursor-pointer
           text-textPrimary
         
            text-sm
           sm:text-lg
           lg:text-lg
           xl:text-xl
           font-bold
           font-Nunito

           hover:opacity-70
           transition-opacity
         "
        >
          VIEW ALL
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4 sm:w-5 sm:h-5"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-4 gap-y-8">
        {data.map((el) => (
          <div
            className="rounded-2xl shadow-custom cursor-pointer hover:scale-[0.98]
          
          transition-transform duration-300 ease-in-out

          "
          >
            <img src={el.image} alt="" className=" rounded-2xl" />

            <div className="flex justify-between items-center mt-6 mx-6">
              <h4 className="font-bold text-textPrimary text-2xl">
                {el.title}
              </h4>

              <p className="text-textSecondary font-normal text-base">
                {el.likes}
              </p>
            </div>

            <div className="flex justify-between items-center mt-4 mx-6">
              <img
                src={el.cx_image}
                alt=""
                className="h-7 w-7 rounded-full



"
              />

              <p className="text-textSecondary font-semibold text-sm">
                {el.cx_id}
              </p>
            </div>

            <div
              className="
          
          flex justify-between items-center mt-4 mx-6 mb-6
          "
            >
              <h4 className="font-bold text-textSecondary text-base">
                Current Bid
              </h4>

              <div className="flex items-center">
                <img src={AppImages.eth_coin} alt="" className="w-5 h-5 mr-2" />

                <p className="text-textPrimary text-base font-semibold">
                  {el.price}
                </p>

                <p className=". ml-1 text-textSecondary text-base font-semibold">
                  {el.crypto}
                </p>
              </div>
            </div>

            <div className="mx-2 mb-5">
              <AppButton
                bgColor="bg-secondary"
                titleColor="text-primary"
                buttonTitle="Place a Bid"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingAuctions;
