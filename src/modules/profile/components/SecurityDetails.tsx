import React, { useState } from "react";
import SectionTitle from "../../../components/SectionTitle";
import AppInputField from "../../../components/AppInputField";
import AppButton from "../../../components/AppButtons";
import RecoveryPhrases from "./RecoveryPhrases";

const SecurityDetails: React.FC = () => {
  // Step 1: Create state for PIN
  const [security, setSecurity] = useState({
    pin: "",
  });

  // Step 2: Handle input change
  const handleChange = (key: keyof typeof security, value: string) => {
    setSecurity((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Step 3: Handle Reset
  const handleReset = () => {
    console.log("Security Details Updated:", security);
    // 🔒 Later you can call API or Firebase update function here
  };

  return (
    <div
      className="xl:mt-10 lg:mt-9 md:mt-8 mt-7
      xl:px-6 lg:px-5 md:px-4 px-3
      xl:p7-8 lg:py-7 md:py-6 py-5
      rounded-2xl
      shadow-md
      bg-bgPrimary"
    >
      <SectionTitle title="Security Details" />

      <div
        className="grid md:grid-cols-2 grid-cols-1 gap-x-4 gap-y-8
        xl:mt-10 lg:mt-9 md:mt-8 mt-7
        xl:mb-12 lg:mb-11 md:mb-10 mb-9"
      >
        <AppInputField
          placeholder="Your Pin"
          type="password"
          value={security.pin}
          onChange={(val: string) => handleChange("pin", val)}
        />

        <RecoveryPhrases />
      </div>

      <AppButton buttonTitle="RESET DETAILS" onClick={handleReset} />
    </div>
  );
};

export default SecurityDetails;
