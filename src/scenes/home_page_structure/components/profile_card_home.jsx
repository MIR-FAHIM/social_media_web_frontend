import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfileById } from "../../../api/controller/auth_controller";
import { imagePath } from "../../../api/api_url";

const ProfileCardHome = ({
  name = "Mir Fahim Rahman",
  title = "Founder and Developer at PulseLink",
  profileViews = 35,
  postImpressions = 293,
}) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  const userId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;

    let isMounted = true;
    const loadProfile = async () => {
      try {
        const res = await getProfileById(userId);
        if (!isMounted) return;
        setProfile(res?.data?.data || null);
      } catch (err) {
        console.error(err);
      }
    };

    loadProfile();
    return () => {
      isMounted = false;
    };
  }, [userId]);

  const displayName = profile?.name || name;
  const displayTitle = profile?.isAuthor ? "Author" : title;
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
  return (
    <div className="card profile-card">
      <div className="profile-body">
        <div className="profile-avatar">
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
        <div>
          <h3>{displayName}</h3>
          <p>{displayTitle}</p>
        </div>
      </div>
      <div className="profile-stats">
        <div>
          <span>Profile views</span>
          <strong>{profileViews}</strong>
        </div>
        <div>
          <span>Post impressions</span>
          <strong>{postImpressions}</strong>
        </div>
      </div>
      <button
        className="outline-button"
        type="button"
        onClick={() => navigate("/profile")}
      >
        View profile
      </button>
    </div>
  );
};

export default ProfileCardHome;
