import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  HomeRounded,
  GroupRounded,
  WorkRounded,
  ChatBubbleRounded,
  NotificationsRounded,
  SearchRounded,
} from "@mui/icons-material";
import "../home_page_structure/home_page_structure.css";

const MainLayout = () => {
  const navClass = ({ isActive }) => (isActive ? "nav-item active" : "nav-item");

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="brand">
          <span className="brand-mark">in</span>
          <span className="brand-name">PulseLink</span>
        </div>
        <div className="search-bar">
          <SearchRounded className="icon" />
          <input type="text" placeholder="Search posts, people, topics" />
        </div>
        <nav className="nav-icons">
          <NavLink to="/home" className={navClass}>
            <HomeRounded />
            <span>Home</span>
          </NavLink>
          <NavLink to="/network" className={navClass}>
            <GroupRounded />
            <span>Network</span>
          </NavLink>
          <NavLink to="/jobs" className={navClass}>
            <WorkRounded />
            <span>Jobs</span>
          </NavLink>
          <NavLink to="/messages" className={navClass}>
            <ChatBubbleRounded />
            <span>Messages</span>
          </NavLink>
          <NavLink to="/notifications" className={navClass}>
            <NotificationsRounded />
            <span>Alerts</span>
          </NavLink>
        </nav>
      </header>

      <main className="main-frame">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
