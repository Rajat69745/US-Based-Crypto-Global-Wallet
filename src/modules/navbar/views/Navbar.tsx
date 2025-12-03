import React from "react";
import SearchBar from "../../../components/SearchBar";
import RedeemSection from "../components/RedeemSection";
import Notfication from "../components/Notfication";
import ProfileSection from "../components/ProfileSection";
import Sidebar from "../../sidebar/views/SideBar";
import { EllipsisVertical } from "lucide-react";

const Navbar: React.FC = () => {
  return (
    <div className="flex items-center  ">
      <Sidebar />
      <div className="w-full ml-2">
        <SearchBar placeholder="Search Item, Collection and Account.." />
      </div>

      <div className="md:flex items-center xl:gap-6 lg:gap-5 md:gap-4 justify-end  md:w-full hidden ">
        <RedeemSection />

        <Notfication />

        <ProfileSection />
      </div>

      <EllipsisVertical
        className="block md:hidden h-6 w-6 ml-2
      
          text-textPrimary

      "
      />
    </div>
  );
};

export default Navbar;
