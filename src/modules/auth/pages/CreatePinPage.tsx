import React, { useState, useRef } from "react";
import AppButton from "../../../components/AppButtons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthBanner from "../components/AuthBanner";

const CreatePinPage: React.FC = () => {
  const [addPin, setAddPin] = useState<string[]>(["", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState<string[]>(["", "", "", ""]);
  const addPinRefs = useRef<(HTMLInputElement | null)[]>([]);
  const confirmPinRefs = useRef<(HTMLInputElement | null)[]>([]);

  const navigate = useNavigate();

  const handleAddPinChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newPin = [...addPin];
    newPin[index] = value;
    setAddPin(newPin);

    // Auto-focus next input
    if (value && index < addPin.length - 1) {
      addPinRefs.current[index + 1]?.focus();
    }
  };

  const handleConfirmPinChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newPin = [...confirmPin];
    newPin[index] = value;
    setConfirmPin(newPin);

    // Auto-focus next input
    if (value && index < confirmPin.length - 1) {
      confirmPinRefs.current[index + 1]?.focus();
    }
  };

  const handleAddPinKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !addPin[index] && index > 0) {
      addPinRefs.current[index - 1]?.focus();
    }
  };

  const handleConfirmPinKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !confirmPin[index] && index > 0) {
      confirmPinRefs.current[index - 1]?.focus();
    }
  };

  const handleCreate = () => {
    const addPinValue = addPin.join("");
    const confirmPinValue = confirmPin.join("");

    if (addPinValue.length < 4) {
      toast.error("Please enter at least 4 digits");
      return;
    }

    if (addPinValue !== confirmPinValue) {
      toast.error("PINs do not match!");
      return;
    }

    // Handle PIN creation logic here
    console.log("PIN created:", addPinValue);

    navigate("/home");
  };

  return (
    <div className="w-full flex">
      <AuthBanner />
      <div
        className="min-h-screen flex flex-col justify-center bg-bgPrimary 
  px-[1rem] sm:px-[2rem] md:px-[2.5rem] lg:px-[3.5rem] xl:px-[6rem]
  w-full xl:w-1/2"
      >
        <h2
          className="text-[1.5rem] sm:text-[1.875rem] md:text-[2.25rem] lg:text-[2.625rem] xl:text-[3rem]
    font-extrabold text-textPrimary font-Nunito leading-tight"
        >
          Secure your Wallet <br className="hidden md:block sm:hidden" />
          <span className="text-primary">Create Pin</span> !
        </h2>

        <h6
          className="text-[0.875rem] sm:text-[0.938rem] md:text-[1rem] lg:text-[1.063rem] xl:text-[1.125rem]
    font-Nunito font-semibold text-textPrimary 
    mt-[1rem] sm:mt-[1.25rem] md:mt-[1.5rem]"
        >
          Create a unique 4–6 digit PIN to safeguard your account. Your Security
          PIN keeps your digital assets protected from unauthorized access.
        </h6>

        <div className="mt-[2.5rem] flex flex-col gap-[0.75rem] mb-[1.5rem]">
          <h5
            className="text-[0.938rem] sm:text-[1rem] md:text-[1.063rem] lg:text-[1.125rem] xl:text-[1.125rem]
      font-Nunito font-semibold text-textPrimary"
          >
            Add Pin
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
            {addPin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  addPinRefs.current[index] = el;
                }}
                maxLength={1}
                value={digit ? "*" : ""}
                onChange={(e) => handleAddPinChange(e.target.value, index)}
                onKeyDown={(e) => handleAddPinKeyDown(e, index)}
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
        </div>

        <div className="flex flex-col gap-[0.75rem] mb-[1.5rem]">
          <h5
            className="text-[0.938rem] sm:text-[1rem] md:text-[1.063rem] lg:text-[1.125rem] xl:text-[1.125rem]
      font-Nunito font-semibold text-textPrimary"
          >
            Confirm Pin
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
            {confirmPin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  confirmPinRefs.current[index] = el;
                }}
                maxLength={1}
                value={digit ? "*" : ""}
                onChange={(e) => handleConfirmPinChange(e.target.value, index)}
                onKeyDown={(e) => handleConfirmPinKeyDown(e, index)}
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
        </div>

        <AppButton buttonTitle="CREATE" onClick={handleCreate} />
      </div>
    </div>
  );
};

export default CreatePinPage;
