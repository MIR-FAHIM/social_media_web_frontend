import React from "react";
import {
  HomeRounded,
  GroupRounded,
  WorkRounded,
  ChatBubbleRounded,
  NotificationsRounded,
  SearchRounded,
  AddCircleOutlineRounded,
} from "@mui/icons-material";
import PublicFeed from "./public_feed/PublicFeed";
import "./home_page_structure.css";

const HomePageStructure = () => {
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
          <button className="nav-item active" type="button">
            <HomeRounded />
            <span>Home</span>
          </button>
          <button className="nav-item" type="button">
            <GroupRounded />
            <span>Network</span>
          </button>
          <button className="nav-item" type="button">
            <WorkRounded />
            <span>Jobs</span>
          </button>
          <button className="nav-item" type="button">
            <ChatBubbleRounded />
            <span>Messages</span>
          </button>
          <button className="nav-item" type="button">
            <NotificationsRounded />
            <span>Alerts</span>
          </button>
        </nav>
      </header>

      <main className="home-grid">
        <aside className="left-rail">
          <div className="card profile-card">
            <div className="profile-cover" />
            <div className="profile-body">
              <div className="profile-avatar">MR</div>
              <div>
                <h3>Mir Fahim Rahman</h3>
                <p>Flutter and Full-Stack Dev</p>
              </div>
            </div>
            <div className="profile-stats">
              <div>
                <span>Profile views</span>
                <strong>35</strong>
              </div>
              <div>
                <span>Post impressions</span>
                <strong>293</strong>
              </div>
            </div>
            <button className="outline-button" type="button">
              View profile
            </button>
          </div>

          <div className="card quick-links">
            <h4>My spaces</h4>
            <button type="button">Saved posts</button>
            <button type="button">Groups</button>
            <button type="button">Events</button>
            <button type="button">Newsletters</button>
          </div>
        </aside>

        <section className="center-rail">
          <div className="card composer">
            <div className="composer-top">
              <div className="composer-avatar">MR</div>
              <input type="text" placeholder="Start a post" />
            </div>
            <div className="composer-actions">
              <button type="button">Photo</button>
              <button type="button">Video</button>
              <button type="button">Write</button>
              <button className="solid-button" type="button">
                <AddCircleOutlineRounded />
                Post
              </button>
            </div>
          </div>

          <PublicFeed />
        </section>

        <aside className="right-rail">
          <div className="card info-card">
            <h4>Today in Pulse</h4>
            <p>Warm up with a quick puzzle and spark a new conversation.</p>
            <button className="solid-button" type="button">Try now</button>
          </div>

          <div className="card suggestions">
            <h4>Add to your feed</h4>
            <div className="suggestion-item">
              <div className="suggestion-avatar">WA</div>
              <div>
                <strong>Walid Ashik</strong>
                <span>UI Designer</span>
              </div>
              <button className="outline-button" type="button">Follow</button>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-avatar">CS</div>
              <div>
                <strong>Cefalo</strong>
                <span>Software Company</span>
              </div>
              <button className="outline-button" type="button">Follow</button>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-avatar">KZ</div>
              <div>
                <strong>Kaz Software</strong>
                <span>Engineering teams</span>
              </div>
              <button className="outline-button" type="button">Follow</button>
            </div>
          </div>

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
      </main>
    </div>
  );
};

export default HomePageStructure;
