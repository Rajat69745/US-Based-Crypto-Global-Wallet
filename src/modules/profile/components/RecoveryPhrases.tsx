import React, { useState } from "react";
import { X, Plus } from "lucide-react";

const RecoveryPhrases: React.FC = () => {
  const [phrases, setPhrases] = useState<string[]>([
    "Pet’s Name",
    "First Holiday",
  ]);
  const [inputVisible, setInputVisible] = useState(false);
  const [newPhrase, setNewPhrase] = useState("");

  const handleAdd = () => {
    if (!newPhrase.trim()) return;
    setPhrases([...phrases, newPhrase.trim()]);
    setNewPhrase("");
    setInputVisible(false);
  };

  const handleRemove = (index: number) => {
    const updated = [...phrases];
    updated.splice(index, 1);
    setPhrases(updated);
  };

  return (
    <div className="w-full relative">
      <label
        className={
          "  absolute -top-4 text-xs ml-3 z-10 text-textPrimary font-medium "
        }
      >
        Recovery Phrases
      </label>

      <div className="flex items-center justify-between bg-gray-50 rounded-lg w-full h-14 px-3  sm:px-4 md:px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          {phrases.map((phrase, index) => (
            <div
              key={index}
              className="flex items-center  justify-between bg-blue-50 text-primary font-semibold  md:text-sm  text-xs px-4 sm:px-6 py-1 rounded-lg gap-3 whitespace-nowrap"
            >
              <span>{phrase}</span>
              <button
                onClick={() => handleRemove(index)}
                className="bg-primary text-white 
              
              cursor-pointer
              rounded-full w-5 h-5 flex items-center justify-center"
              >
                <X size={13} />
              </button>
            </div>
          ))}

          {/* Input Field */}
          {inputVisible && phrases.length < 2 && (
            <div className="flex items-center bg-blue-50 text-primary font-semibold text-base sm:text-lg md:text-xl px-4 sm:px-6  rounded-lg gap-3">
              <input
                type="text"
                value={newPhrase}
                onChange={(e) => setNewPhrase(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                placeholder="Enter phrase"
                className="bg-transparent md:w-24 w-18 text-xs md:text-sm py-2 outline-none border-none text-primary font-semibold placeholder:text-primary  "
                autoFocus
              />
              {newPhrase && (
                <button
                  onClick={handleAdd}
                  className="bg-primary
                
                cursor-pointer
                text-white w-7 h-7 md:w-14 md:h-12 rounded-lg  flex items-center justify-center"
                >
                  <Plus className="w-4 xl:w-7" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Plus Button */}
        {!inputVisible && phrases.length < 2 && (
          <button
            onClick={() => setInputVisible(true)}
            className="bg-primary text-white rounded-lg w-7 h-7 md:w-14 md:h-12 flex items-center justify-center flex-shrink-0"
          >
            <Plus className="w-4 xl:w-7" />
          </button>
        )}
      </div>
    </div>
  );
};

export default RecoveryPhrases;
