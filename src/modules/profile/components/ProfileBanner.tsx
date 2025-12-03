import React, { useState } from "react";

import { User } from "lucide-react";
import AppImages from "../../../constants/AppImage";

const ProfileBanner: React.FC = () => {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full md:mt-10 mt-6  rounded-2xl overflow-hidden shadow-custom ">
      {/* Banner Section */}
      <div
        className="relative md:h-56 h-30 flex items-center px-6"
        style={{
          backgroundImage: `url(${AppImages.profile_background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-blue-900/60" />

        {/* Profile Image + Name */}
        <div className="relative flex items-center  z-10">
          <div className="relative md:mt-40 mt-20  flex items-center md:gap-5 gap-2 ">
            <label
              htmlFor="profile-upload"
              className=" rounded-full bg-bgSecondary
            
             cursor-pointer
             md:ml-5
             "
            >
              <input
                type="file"
                id="profile-upload"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />

              <div>
                {profileImage ? (
                  <img
                    src={profileImage}
                    className="md:w-28 md:h-28 w-20 h-20 rounded-full border-2 border-white object-cover"
                  />
                ) : (
                  <User
                    className="
                
                 md:w-28 md:h-28 w-20 h-20 rounded-full border-2 text-textSecondary border-white object-cover
                 "
                  />
                )}
              </div>
            </label>

            <h1 className="text-textWhite font-Nunito lg:text-3xl md:text-2xl text-xl font-bold">
              Simrat Kaur
            </h1>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="bg-white flex justify-end   ">
        <div
          className="border-b-2 border-black

         mt-3
      
         md:mr-10
         mr-5
       flex  items-center
       md:gap-2 gap-1
       pb-3
       "
        >
          <img
            src={AppImages.profile_icon}
            alt=""
            className="md:w-6 md:h-6 w-4 h-4"
          />
          <h4 className="font-Nunito md:text-sm text-xs text-textPrimary font-semibold">
            Basic Details
          </h4>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
