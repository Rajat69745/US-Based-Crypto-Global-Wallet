import React, { useState } from "react";
import SectionTitle from "../../../components/SectionTitle";
import AppInputField from "../../../components/AppInputField";
import ChangeLanguage from "./ChangeLanguage";
import ChangeCurrency from "./ChangeCurrency";
import PushNotification from "./PushNotification";
import AppButton from "../../../components/AppButtons";

const ProfileDetails: React.FC = () => {
  // 👇 Step 1: Create state for each input field
  const [profile, setProfile] = useState({
    mobileNumber: "",
    email: "",
    username: "",
    password: "",
  });

  // 👇 Step 2: Handle input changes dynamically
  const handleChange = (key: keyof typeof profile, value: string) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // (Optional) Step 3: Handle Save Button
  const handleSave = () => {
    console.log("Profile Details Updated:", profile);
    // You can later call API or update Firebase here
  };

  return (
    <div
      className="xl:mt-10 lg:mt-9 md:mt-8 mt-7
      bg-bgPrimary
      xl:px-6 lg:px-5 md:px-4 px-3
      xl:p7-8 lg:py-7 md:py-6 py-5
      rounded-2xl
      shadow-md"
    >
      <SectionTitle title="Profile Details" />

      <div
        className="grid md:grid-cols-2 grid-cols-1 gap-x-4 gap-y-8
        xl:mt-10 lg:mt-9 md:mt-8 mt-7
        xl:mb-12 lg:mb-11 md:mb-10 mb-9"
      >
        <AppInputField
          showCountryPicker={true}
          placeholder="Mobile Number"
          value={profile.mobileNumber}
          onChange={(val: string) => handleChange("mobileNumber", val)}
        />

        <AppInputField
          placeholder="Email"
          value={profile.email}
          onChange={(val: string) => handleChange("email", val)}
        />

        <AppInputField
          placeholder="Username"
          value={profile.username}
          onChange={(val: string) => handleChange("username", val)}
        />

        <AppInputField
          placeholder="Password"
          type="password"
          value={profile.password}
          onChange={(val: string) => handleChange("password", val)}
        />

        <ChangeLanguage />
        <ChangeCurrency />
        <PushNotification />
      </div>

      <AppButton buttonTitle="CHANGE DETAILS" onClick={handleSave} />
    </div>
  );
};

export default ProfileDetails;
