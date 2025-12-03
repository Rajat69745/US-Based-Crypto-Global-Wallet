import React, { useEffect, useRef, useState } from "react";

import AppButton from "../../../components/AppButtons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthBanner from "../components/AuthBanner";
// import AppInputField from "../../../components/AppInputField";
// import AppButton from "../../../components/AppButton";

const OtpPage: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  // Timer state for resend functionality
  const [timer, setTimer] = useState<number>(30);
  const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

  // Refs to store input elements for focus management
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer countdown effect

  const navigate = useNavigate();

  useEffect(() => {
    let interval: number | null = null;

    if (isResendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            setIsResendDisabled(false);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isResendDisabled, timer]);

  // Handle input change
  const handleChange = (value: string, index: number) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input if value is entered
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle keyboard events (backspace, delete, arrow keys)
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        // If current input is empty, move to previous input
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    } else if (e.key === "Delete") {
      // Clear current input
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle resend OTP
  const handleResend = () => {
    if (!isResendDisabled) {
      // Clear OTP inputs
      setOtp(["", "", "", ""]);

      // Reset timer
      setTimer(30);
      setIsResendDisabled(true);

      // Focus first input
      inputRefs.current[0]?.focus();

      // Here you would typically call your API to resend OTP
      console.log("Resending OTP...");
    }
  };

  // Handle verify button click
  const handleVerify = () => {
    const otpCode = otp.join("");

    if (otpCode.length === 4) {
      console.log("Verifying OTP:", otpCode);

      navigate("/add-profile-details");
      // Here you would typically call your API to verify OTP
      // Example: verifyOTP(otpCode);
    } else {
      toast.error("Enter Valid OTP");
    }
  };

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);
  return (
    <div className="flex w-full">
      <AuthBanner />

      <div
        className="min-h-screen flex flex-col justify-center bg-bgPrimary 

      px-5  md:px-10 lg:px-15 xl:px-25
      w-full xl:w-1/2"
      >
        <h2
          className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl
      xl:leading-16 lg:leading-14 md:leading-12 leading-9

        font-extrabold text-textPrimary "
        >
          OTP Verfication
        </h2>

        <h6
          className="text-xs md:text-sm lg:text-base xl:text-lg
        font-Nunito font-semibold text-textPrimary
        mt-[1rem] sm:mt-[1.25rem] md:mt-[1.5rem]"
        >
          We’ve sent you a One-Time Password (OTP) on
        </h6>

        {/* OTP Inputs */}

        <h5
          className="text-base sm:text-lg md:text-lg lg:text-[18px] 

        xl:mt-6 lg:mt-5 md:mt-4 mt-3
    font-bold  text-textPrimary"
        >
          Enter 4 digit code
        </h5>
        <div
          className="
    flex 
    gap-[0.5rem] sm:gap-[0.75rem] md:gap-[1rem] lg:gap-[1.25rem]
    xl:mb-10 ld:mb-8 md:mb-6 mb-5 w-full


    xl:mt-6 lg:mt-5 md:mt-4 mt-3


    xl:justify-between


 

  "
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="



        h-14 md:h-20 lg:h-21 xl:h-21




        lg:w-25
        md:w-20
        w-15
        bg-placeHolder 


        rounded-xl 
        text-center 
        text-[1.125rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[2rem]
        text-textPrimary font-bold 
        focus:outline-none focus:ring-1 focus:ring-primary
      "
            />
          ))}
        </div>

        <button
          onClick={handleResend}
          disabled={isResendDisabled}
          className="bg-transparent border-none p-0 m-0 w-auto text-left
        
         xl:mb-15 ld:mb-14 md:mb-13 mb-12
        "
        >
          <h5
            className="text-sm sm:text-base md:text-base lg:text-[16px] 
      text-primary font-Nunito font-semibold"
          >
            {isResendDisabled ? (
              <>
                RESEND CODE in <span className="text-black">{timer}s</span>
              </>
            ) : (
              "RESEND CODE"
            )}
          </h5>
        </button>

        <AppButton buttonTitle="VERIFY" onClick={handleVerify} />
      </div>
    </div>
  );
};

export default OtpPage;
