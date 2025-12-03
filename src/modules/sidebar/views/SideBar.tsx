import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Send,
  Download,
  Gift,
  History,
  User,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import AppImages from "../../../constants/AppImage";
import GwalletBalanceCard from "../components/GwalletBalanceCard";

const Sidebar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Disable scroll when sidebar is open
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
  }, [open]);

  // ✅ Sidebar menu items
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      route: "/home",
    },
    {
      title: "Send Crypto",
      icon: Send,
      route: "/send-crypto",
    },
    {
      title: "Receive Crypto",
      icon: Download,
      route: "/receive-crypto",
    },
    {
      title: "Refer & Earn",
      icon: Gift,
      route: "/refer-earn",
    },
    {
      title: "Transaction History",
      icon: History, // ✅ Relatable icon for past transactions
      route: "/transaction-history",
    },
    {
      title: "Profile",
      icon: User, // ✅ Relatable icon for user profile
      route: "/profile",
    },
  ];

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(true)}
        className=" rounded-lg cursor-pointer hover:bg-gray-100 transition-all"
      >
        <Menu
          className="
        

          text-textPrimary
        md:w-7 md:h-7
        h-5 w-5
        
        "
        />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white shadow-2xl rounded-r-3xl flex flex-col justify-between transform transition-transform duration-300 z-50
       ${open ? "translate-x-0" : "-translate-x-full"}
       `}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between p-5 ">
            <img
              src={AppImages.app_logo}
              alt="logo"
              className="h-10 w-30 md:h-15 md:w-40"
            />
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* PROFILE Section */}
          <div className="mt-6">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.title}
                title={item.title}
                icon={item.icon}
                active={location.pathname === item.route}
                onClick={() => {
                  navigate(item.route);
                  setOpen(false);
                }}
              />
            ))}
          </div>
        </div>

        {/* Wallet Card */}
        <GwalletBalanceCard />
      </aside>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
        />
      )}
    </>
  );
};

type SidebarItemProps = {
  icon: React.ElementType;
  title: string;
  active?: boolean;
  onClick?: () => void;
};

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon: Icon,
  title,
  active,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={`group flex items-center w-full gap-4 py-3 px-5 font-medium transition-all duration-200

     cursor-pointer
     ${
       active
         ? "bg-blue-50 text-primary"
         : "text-textSecondary hover:bg-blue-50 hover:text-primary font-Nunito"
     }
   `}
  >
    <Icon
      size={20}
      className={`transition-colors duration-200 ${
        active ? "primary" : "text-textSecondary group-hover:text-primary"
      }`}
    />
    <span>{title}</span>
  </button>
);

export default Sidebar;
