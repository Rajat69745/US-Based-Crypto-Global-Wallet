import React, { useState } from "react";

import AppInputField from "../../../components/AppInputField";
import AppButton from "../../../components/AppButtons";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AuthBanner from "../components/AuthBanner";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

const LoginPage: React.FC = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>({
    code: "IN",
    name: "India",
    dialCode: "+91",
    flag: "🇮🇳",
  });

  const navigate = useNavigate();

  const validateMobileNumber = (number: string): boolean => {
    // Remove any spaces or special characters
    const cleanNumber = number.replace(/\s+/g, "");

    // Check if it contains only digits
    if (!/^\d+$/.test(cleanNumber)) {
      return false;
    }

    // Validate based on country
    if (selectedCountry.code === "IN") {
      return cleanNumber.length === 10;
    } else if (selectedCountry.code === "US" || selectedCountry.code === "CA") {
      return cleanNumber.length === 10;
    } else if (selectedCountry.code === "GB") {
      return cleanNumber.length === 10 || cleanNumber.length === 11;
    } else if (selectedCountry.code === "AU") {
      return cleanNumber.length === 9 || cleanNumber.length === 10;
    }

    // Default: at least 7 digits, max 15
    return cleanNumber.length >= 7 && cleanNumber.length <= 15;
  };

  const validatePassword = (pass: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const minLength = pass.length >= 8;
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);

    return minLength && hasUpperCase && hasLowerCase && hasNumber;
  };

  const handleLogin = () => {
    // Mobile number validation
    if (!mobileNumber.trim()) {
      toast.error("Please enter your mobile number");
      return;
    }

    if (!validateMobileNumber(mobileNumber)) {
      toast.error(
        `Please enter a valid mobile number for ${selectedCountry.name}`
      );
      return;
    }

    // Password validation
    if (!password.trim()) {
      toast.error("Please enter your password");
      return;
    }

    if (!validatePassword(password)) {
      toast.error(
        "Password must be at least 8 characters with uppercase, lowercase, and numbers"
      );
      return;
    }

    // Success
    toast.success("Login successful!");

    // Handle login logic here

    navigate("/otp");

    console.log("Login with:", {
      country: selectedCountry,
      mobile: mobileNumber,
      password: password,
    });
  };

  const handleSignUp = () => {
    toast.success("Redirecting to Sign Up...");
    // Handle navigation to sign up page
  };

  return (
    <div className="flex w-full">
      <AuthBanner />
      <div
        className="min-h-screen flex flex-col justify-center bg-bgPrimary 
        px-5 md:px-[1rem] lg:px-[4rem] xl:px-[6rem]
        w-full xl:w-1/2"
      >
        <h2
          className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl
          xl:leading-16 lg:leading-14 md:leading-12 leading-9
          font-extrabold text-textPrimary"
        >
          Start your{" "}
          <span className="text-primary">
            digital <br />
            journey
          </span>{" "}
          today!
        </h2>

        <h6
          className="text-sm md:text-base lg:text-lg
          font-Nunito font-semibold text-textPrimary
          mt-[1rem] sm:mt-[1.25rem] md:mt-[1.5rem]"
        >
          Sign up to collect NFTs, earn rewards, and send/receive crypto
          effortlessly.
        </h6>

        <div
          className="mt-[2.5rem] sm:mt-[2.75rem] md:mt-[3rem] lg:mt-[3.75rem] 
          flex flex-col gap-[2rem] sm:gap-[2.25rem] md:gap-[2.5rem]"
        >
          <AppInputField
            type="tel"
            bgColor="bg-placeHolder"
            placeholder="Mobile Number"
            showCountryPicker={true}
            value={mobileNumber}
            onChange={setMobileNumber}
            selectedCountry={selectedCountry}
            onCountryChange={setSelectedCountry}
          />

          <AppInputField
            type="password"
            bgColor="bg-placeHolder"
            placeholder="Add Password"
            value={password}
            onChange={setPassword}
          />
        </div>

        <div
          className="mt-[2.5rem] sm:mt-[2.75rem] md:mt-[3rem] lg:mt-[3.5rem]
          flex flex-col gap-[1.25rem]"
        >
          <p
            className="text-xs md:text-sm xl:text-base
            font-semibold font-Nunito text-textTeritary leading-relaxed"
          >
            By continuing, you acknowledge that you have read, understood and
            agree to our{" "}
            <button
              onClick={() => {}}
              className="text-xs md:text-sm xl:text-base
                font-semibold font-Nunito text-primary hover:underline"
              aria-label="Open Terms of Service"
            >
              Terms of Service
            </button>{" "}
            and{" "}
            <button
              onClick={() => {}}
              className="text-xs md:text-sm xl:text-base
                font-semibold font-Nunito text-primary hover:underline"
              aria-label="Open Privacy Policy"
            >
              Privacy Policy
            </button>
          </p>

          <AppButton
            buttonTitle="LOGIN"
            fontWeight="font-bold"
            fontSize="text-[1.25rem]"
            onClick={handleLogin}
          />

          <AppButton
            buttonTitle="ALREADY HAVE AN ACCOUNT?"
            fontWeight="font-bold"
            fontSize="text-[1.25rem]"
            titleColor="text-primary"
            bgColor="background"
            onClick={handleSignUp}
          />
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
