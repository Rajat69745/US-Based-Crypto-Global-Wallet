import { Copy } from "lucide-react";
import React from "react";
import { toast } from "react-toastify";

const ShareCode: React.FC = () => {
  const code = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy");
    }
  };
  return (
    <div
      className="
    
    bg-secondary xl:px-6 lg:px-5 md:px-4 px-3



 py-2
    md:rounded-2xl rounded-xl

    flex justify-between items-center
    "
    >
      <h4 className="font-bold text-primary xl:text-2xl lg:text-xl md:text-lg text-xs">
        {code}
      </h4>

      <button
        onClick={handleCopy}
        className="bg-primary
      
      cursor-pointer

      xl:w-16 xl:h-16 lg:w-15 lg:h-15 md:w-14 md:h-14 h-9 w-9
      md:rounded-xl
      rounded-lg

      flex justify-center items-center


      active:scale-[0.98]
      "
      >
        <Copy className="text-textWhite xl:w-9 xl:h-9 lg:w-8 lg:h-8 md:w-7 md:h-7 h-5 w-5" />
      </button>
    </div>
  );
};

export default ShareCode;
