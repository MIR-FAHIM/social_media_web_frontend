import React, { useState } from "react";
import AddContent from "../add_content/AddContent";
import ProfileCardHome from "./components/profile_card_home";
import QuickLinksHome from "./components/quick_links_home";
import SuggestionsCardHome from "./components/suggestions_card_home";
import PublicFeed from "./public_feed/PublicFeed";
import "./home_page_structure.css";

const HomePageStructure = () => {
  const [feedRefreshKey, setFeedRefreshKey] = useState(0);

  const handlePostCreated = () => {
    setFeedRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="home-grid">
      <aside className="left-rail">
        <ProfileCardHome />
    <div className="right-rail-divider" />
        <QuickLinksHome />
      </aside>

      <section className="center-rail">
        <AddContent onPostCreated={handlePostCreated} />
        <PublicFeed refreshKey={feedRefreshKey} />
      </section>

      <aside className="right-rail">
        <div className="card info-card">
          <h4>Today in Pulse</h4>
          <p>Warm up with a quick puzzle and spark a new conversation.</p>
          <button className="solid-button" type="button">Try now</button>
        </div>
    <div className="right-rail-divider" />
        <SuggestionsCardHome />

        <div className="right-rail-divider" />

        <div className="card inbox-card">
          <h4>Messaging</h4>
          <div className="inbox-item">
            <div className="inbox-avatar">FG</div>
            <div>
              <strong>Franco Garita</strong>
              <span>Hi Rifat, nice to connect.</span>
            </div>
          </div>
          <div className="inbox-item">
            <div className="inbox-avatar">DM</div>
            <div>
              <strong>Dr. Mevlut</strong>
              <span>Just a friendly note.</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default HomePageStructure;
