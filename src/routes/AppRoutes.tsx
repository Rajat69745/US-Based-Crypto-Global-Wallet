import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts

// Auth Pages
import LoginPage from "../modules/auth/pages/LoginPage";
import OtpPage from "../modules/auth/pages/OtpPage";
import CreatePinPage from "../modules/auth/pages/CreatePinPage";
import AddProfileDetailsPage from "../modules/auth/pages/AddProfileDetailsPage";

// App Pages
import DashboardPage from "../modules/dashboard/pages/DashboardPage";
import SendCryptoPage from "../modules/send_crypto/pages/SendCryptoPage";
import ReceiveCryptoPage from "../modules/receive-crypto/pages/ReceiveCrypto";
import ProfilePage from "../modules/profile/pages/ProfilePage";
import ReferEarnPage from "../modules/refer_and_earn/views/ReferEarnPage";
import TransactionHistoryPage from "../modules/transaction_history/views/TransactionHistoryPage";
import HomeLayout from "./HomeLayout";
import AuthLayout from "./AuthLayout";
import ScrollToTop from "../components/ScrollToTop";

const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* 🔐 Auth Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route
            path="/add-profile-details"
            element={<AddProfileDetailsPage />}
          />
          <Route path="/create-pin" element={<CreatePinPage />} />
        </Route>

        {/* 🏠 Main App Layout */}
        <Route element={<HomeLayout />}>
          <Route path="/home" element={<DashboardPage />} />
          <Route path="/send-crypto" element={<SendCryptoPage />} />
          <Route path="/receive-crypto" element={<ReceiveCryptoPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/refer-earn" element={<ReferEarnPage />} />
          <Route
            path="/transaction-history"
            element={<TransactionHistoryPage />}
          />
        </Route>

        {/* ⚠️ Catch-all 404 */}
        <Route
          path="*"
          element={
            <div className="flex items-center justify-center h-screen text-2xl font-semibold text-gray-600">
              404 - Page Not Found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
