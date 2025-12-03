import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppInputField from "../../../components/AppInputField";
import AppButton from "../../../components/AppButtons";
import { useNavigate } from "react-router-dom";
import AuthBanner from "../components/AuthBanner";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

const AddProfileDetailsPage: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>({
    code: "IN",
    name: "India",
    dialCode: "+91",
    flag: "",
  });

  const navigate = useNavigate();

  // Validation Functions
  const validateFullName = (name: string): boolean => {
    const trimmedName = name.trim();
    // At least 2 characters, only letters and spaces
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(trimmedName);
  };

  const validateEmail = (email: string): boolean => {
    // Standard email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const validateUsername = (username: string): boolean => {
    const trimmedUsername = username.trim();
    // 3-20 characters, alphanumeric, underscore, no spaces
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(trimmedUsername);
  };

  const validateMobileNumber = (number: string): boolean => {
    const cleanNumber = number.replace(/\s+/g, "");

    if (!/^\d+$/.test(cleanNumber)) {
      return false;
    }

    // Country-specific validation
    if (selectedCountry.code === "IN") {
      return cleanNumber.length === 10;
    } else if (selectedCountry.code === "US" || selectedCountry.code === "CA") {
      return cleanNumber.length === 10;
    } else if (selectedCountry.code === "GB") {
      return cleanNumber.length === 10 || cleanNumber.length === 11;
    } else if (selectedCountry.code === "AU") {
      return cleanNumber.length === 9 || cleanNumber.length === 10;
    }

    return cleanNumber.length >= 7 && cleanNumber.length <= 15;
  };

  const handleSubmit = () => {
    // Full Name validation
    if (!fullName.trim()) {
      toast.error("Please enter your full name", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!validateFullName(fullName)) {
      toast.error(
        "Full name must contain only letters and be 2-50 characters",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
      return;
    }

    // Email validation
    if (!email.trim()) {
      toast.error("Please enter your email address", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    // Username validation
    if (!username.trim()) {
      toast.error("Please enter a username", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!validateUsername(username)) {
      toast.error(
        "Username must be 3-20 characters, alphanumeric and underscores only",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
      return;
    }

    // Mobile Number validation
    if (!mobileNumber.trim()) {
      toast.error("Please enter your mobile number", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!validateMobileNumber(mobileNumber)) {
      toast.error(
        `Please enter a valid mobile number for ${selectedCountry.name}`,
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
      return;
    }

    // Success

    navigate("/create-pin");
    toast.success("Profile details saved successfully!");

    // Handle form submission logic here
    console.log("Profile Details:", {
      fullName,
      email,
      username,
      country: selectedCountry,
      mobile: mobileNumber,
    });
  };

  return (
    <div className="w-full flex">
      <AuthBanner />
      <div
        className="min-h-screen flex flex-col justify-center bg-bgPrimary 
        px-5 md:px-10 lg:px-15 xl:px-25
        w-full xl:w-1/2"
      >
        <h2
          className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl
          xl:leading-16 lg:leading-14 md:leading-12 leading-9
          font-extrabold text-textPrimary"
        >
          Add Profile Details
        </h2>

        <h6
          className="text-xs md:text-sm lg:text-base xl:text-lg
          font-Nunito font-semibold text-textPrimary
          mt-[1rem] sm:mt-[1.25rem] md:mt-[1.5rem]"
        >
          Set up your profile now to stay connected, secure, and in control !
        </h6>

        <div
          className="flex flex-col xl:gap-7 lg:gap-6 md:gap-5 gap-4
          xl:mt-15 lg:mt-14 md:mt-13 mt-12
          
          xl:mb-15 lg:mb-14 md:mb-13 mb-12

          "
        >
          <AppInputField
            placeholder="Full Name"
            type="text"
            bgColor="bg-placeHolder"
            value={fullName}
            onChange={setFullName}
          />

          <AppInputField
            showCountryPicker={true}
            placeholder="Mobile Number"
            type="tel"
            bgColor="bg-placeHolder"
            value={mobileNumber}
            onChange={setMobileNumber}
            selectedCountry={selectedCountry}
            onCountryChange={setSelectedCountry}
          />
          <AppInputField
            placeholder="Email Address"
            type="email"
            bgColor="bg-placeHolder"
            value={email}
            onChange={setEmail}
          />

          <AppInputField
            placeholder="User Name"
            type="text"
            bgColor="bg-placeHolder"
            value={username}
            onChange={setUsername}
          />
        </div>

        <AppButton
          buttonTitle="CONTINUE"
          fontWeight="font-bold"
          fontSize="text-[1.25rem]"
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
};

export default AddProfileDetailsPage;
