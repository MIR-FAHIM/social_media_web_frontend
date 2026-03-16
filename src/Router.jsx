import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./scenes/auth/login";
import Register from "./scenes/auth/Register";
import HomePageStructure from "./scenes/home_page_structure/HomePageStructure";
import NotificationPage from "./scenes/notification";
import ProfilePage from "./scenes/profile/ProfilePage";
import MainLayout from "./scenes/layout/MainLayout";
import MessagesPage from "./scenes/messages";
import NetworkPage from "./scenes/network";
import JobsPage from "./scenes/jobs";
const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<HomePageStructure />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="notifications" element={<NotificationPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/:id" element={<ProfilePage />} />
          <Route path="network" element={<NetworkPage />} />
          <Route path="jobs" element={<JobsPage />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
