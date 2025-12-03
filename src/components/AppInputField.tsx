import React, { useState } from "react";
import { Eye, EyeOff, ChevronDown, Search } from "lucide-react";
import clsx from "clsx";
import { countries } from "../constants/CountriesList";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

interface AppInputFieldProps {
  type?: "text" | "password" | "email" | "number" | "tel";
  placeholder?: string;
  bgColor?: string;
  height?: string;
  radius?: string;
  value?: string;
  onChange?: (value: string) => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  showCountryPicker?: boolean;
  selectedCountry?: Country;
  onCountryChange?: (country: Country) => void;
}

const AppInputField: React.FC<AppInputFieldProps> = ({
  type = "text",
  placeholder = "Enter text",
  bgColor = "bg-placeHolder",
  height = "h-14",
  radius = "rounded-xl",
  value = "",
  onChange = () => {},
  startIcon,
  endIcon,
  showCountryPicker = false,
  selectedCountry,
  onCountryChange,
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [currentCountry, setCurrentCountry] = useState<Country>(
    selectedCountry || countries[1] // Default India
  );

  const handleCountrySelect = (country: Country) => {
    setCurrentCountry(country);
    setCountryOpen(false);
    setCountrySearch("");
    onCountryChange?.(country);
  };

  // Filter countries based on search
  const filteredCountries = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      country.dialCode.includes(countrySearch) ||
      country.flag.includes(countrySearch)
  );

  const isActive = focused || value.length > 0;

  return (
    <div className="w-full relative">
      {/* Floating Label - Outside Container */}
      {isActive && (
        <label
          className={clsx(
            "absolute -top-4 px-2 text-xs text-textPrimary font-medium z-10 transition-all duration-300",
            showCountryPicker ? "left-25" : "left-3"
          )}
        >
          {placeholder}
        </label>
      )}

      {/* Country Picker */}
      {showCountryPicker && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 cursor-pointer z-20">
          <span
            onClick={() => setCountryOpen(!countryOpen)}
            className="flex items-center gap-1 text-textPrimary text-sm font-medium"
          >
            <h5 className="text-xl">{currentCountry.flag}</h5>
            {currentCountry.dialCode}

            <ChevronDown size={14} />
          </span>
          {countryOpen && (
            <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-70 z-30 border border-gray-200">
              {/* Search Box */}
              <div className="p-2 border-b border-gray-200">
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder="Search country..."
                    className="w-full pl-9 pr-3 py-2 md:text-sm text-xs border border-gray-300 rounded-lg outline-none focus:border-primary text-textPrimary"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>

              {/* Country List */}
              <div className="max-h-48 overflow-y-auto ">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <div
                      key={country.code}
                      onClick={() => handleCountrySelect(country)}
                      className={clsx(
                        "px-5 py-2 hover:bg-gray-100 cursor-pointer text-sm text-textPrimary flex gap-2",
                        currentCountry.code === country.code && "bg-blue-50"
                      )}
                    >
                      <h5 className="text-xl">{country.flag}</h5> {country.name}{" "}
                      ({country.dialCode})
                    </div>
                  ))
                ) : (
                  <div className="px-3 py-2 text-sm text-gray-400 text-center">
                    No countries found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input Wrapper */}
      <div
        className={clsx(
          "relative w-full flex items-center transition-all duration-300",
          bgColor,
          height,
          radius,
          "px-4",
          showCountryPicker ? "pl-25" : "pl-4"
        )}
      >
        {startIcon && <div className="mr-2 text-secondary">{startIcon}</div>}

        {/* Input Field */}
        <input
          type={type === "password" && !showPassword ? "text" : type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={!isActive ? placeholder : ""}
          className={clsx(
            "w-full bg-transparent outline-none font-medium",

            " md:text-sm text-xs text-textPrimary placeholder:textSecondary"
          )}
        />

        {/* End Icon or Password Toggle */}
        {(type === "password" || endIcon) && (
          <div className="ml-2 text-secondary cursor-pointer flex-shrink-0">
            {type === "password" ? (
              showPassword ? (
                <EyeOff
                  size={20}
                  onClick={() => setShowPassword(false)}
                  className="text-black"
                />
              ) : (
                <Eye
                  size={20}
                  className="text-black"
                  onClick={() => setShowPassword(true)}
                />
              )
            ) : (
              endIcon
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppInputField;
