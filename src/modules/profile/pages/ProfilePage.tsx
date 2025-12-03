import React from "react";
import PageHeaderTitle from "../../../components/PageHeaderTitle";
import ProfileBanner from "../components/ProfileBanner";
import ProfileDetails from "../components/ProfileDetails";
import SecurityDetails from "../components/SecurityDetails";
import Logout from "../components/Logout";

const ProfilePage: React.FC = () => {
  return (
    <div
      className="
    
    





    "
    >
      <PageHeaderTitle currentPage="Profile" previousPage="Dashboard" />

      <ProfileBanner />
      <ProfileDetails />

      <SecurityDetails />

      <Logout />
    </div>
  );
};

export default ProfilePage;
