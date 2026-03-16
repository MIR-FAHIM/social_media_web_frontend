import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import AddContent from "../add_content/AddContent";
import { getProfileById } from "../../api/controller/auth_controller";
import { imagePath } from "../../api/api_url";
import "./profile.css";

const tabs = [
  "About",
  "Content",
  "Photos",
  "Friends",
  "Books",
  "Collections",
  "Skill",
  "Reviewed Product",
];

const badgeMap = [
  { key: "isAuthor", label: "Author" },
  { key: "is_guard", label: "Guard" },
  { key: "is_fireman", label: "Fireman" },
  { key: "is_fire_fighter", label: "Fire Fighter" },
  { key: "is_peace_keeper", label: "Peace Keeper" },
  { key: "is_guardian_angel", label: "Guardian Angel" },
  { key: "is_weesdom_keeper", label: "Wisdom Keeper" },
  { key: "is_shadow_hunter", label: "Shadow Hunter" },
  { key: "is_whistleblower", label: "Whistleblower" },
  { key: "is_community_builder", label: "Community Builder" },
];

const tabCopy = {
  About: "Profile overview and bio will appear here.",
  Content: "Your posts and highlights will show here.",
  Photos: "Photo albums and tagged images will appear here.",
  Friends: "Friend list and mutuals will appear here.",
  Books: "Saved books and reading lists will appear here.",
  Collections: "Saved collections and bookmarks will appear here.",
  Skill: "Skill badges and endorsements will appear here.",
  "Reviewed Product": "Product reviews and ratings will appear here.",
};

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("About");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { id } = useParams();
  const storedUserId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");
  const resolvedUserId = id || storedUserId;

  useEffect(() => {
    if (!resolvedUserId) {
      setLoading(false);
      setError("Login required to view your profile.");
      return;
    }

    let isMounted = true;
    const loadProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getProfileById(resolvedUserId);
        if (!isMounted) return;
        setProfile(res?.data?.data || null);
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError("Unable to load profile.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();
    return () => {
      isMounted = false;
    };
  }, [resolvedUserId]);

  const displayName = profile?.name || "Community member";
  const displayEmail = profile?.email || "";

  const avatarUrl = useMemo(() => {
    const path = profile?.profile_photo_path;
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${imagePath}${path}`;
  }, [profile]);

  const initials = useMemo(() => {
    if (!displayName) return "U";
    return displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }, [displayName]);

  const activeBadges = badgeMap.filter((badge) => profile?.[badge.key]);

  return (
    <div className="profile-page">
      <section className="profile-header card">
        <div className="profile-avatar-large">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : null}
          <span>{initials}</span>
        </div>
        <div className="profile-main">
          <h2>{displayName}</h2>
          <p>{displayEmail}</p>
          <div className="profile-badges">
            {activeBadges.length === 0 && (
              <span className="badge">Member</span>
            )}
            {activeBadges.map((badge) => (
              <span className="badge" key={badge.key}>
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <AddContent />

      <section className="profile-tabs card">
        <div className="tab-bar">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={activeTab === tab ? "tab active" : "tab"}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="tab-panel">
          <h3>{activeTab}</h3>
          <p>{tabCopy[activeTab]}</p>
        </div>
      </section>

      {loading && <div className="profile-state">Loading profile...</div>}
      {!loading && error && <div className="profile-state error">{error}</div>}
    </div>
  );
};

export default ProfilePage;
