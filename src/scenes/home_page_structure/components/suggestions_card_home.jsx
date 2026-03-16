import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getRecommendedFriends,
  sendFriendRequest,
} from "../../../api/controller/Friendship_controller";
import { imagePath } from "../../../api/api_url";

const SuggestionsCardHome = () => {
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [followSubmitting, setFollowSubmitting] = useState({});

  const userId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    const loadSuggestions = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getRecommendedFriends(userId);
        const items = res?.data?.data || [];
        if (isMounted) {
          setSuggestions(Array.isArray(items) ? items : []);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError("Unable to load suggestions.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadSuggestions();
    return () => {
      isMounted = false;
    };
  }, [userId]);

  const resolveAvatar = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${imagePath}${path}`;
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  };

  const statusLabel = useMemo(() => ({
    friend: "Friends",
    requested: "Requested",
    follow: "Follow",
  }), []);

  const getButtonState = (item) => {
    if (item?.is_friend) return { label: statusLabel.friend, disabled: true };
    if (item?.is_requested) return { label: statusLabel.requested, disabled: true };
    return { label: statusLabel.follow, disabled: false };
  };

  const handleFollow = async (item) => {
    if (!userId || !item?.user_id) return;
    setFollowSubmitting((prev) => ({ ...prev, [item.user_id]: true }));
    try {
      await sendFriendRequest({ sender_id: userId, receiver_id: item.user_id });
      setSuggestions((prev) =>
        prev.map((entry) =>
          entry.user_id === item.user_id
            ? { ...entry, is_requested: true }
            : entry
        )
      );
    } catch (err) {
      console.error(err);
      setError("Unable to send request.");
    } finally {
      setFollowSubmitting((prev) => ({ ...prev, [item.user_id]: false }));
    }
  };

  const openProfile = (profileId) => {
    if (!profileId) return;
    navigate(`/profile/${profileId}`);
  };

  return (
    <div className="card suggestions">
      <h4>Add to your feed</h4>
      {loading && <div className="suggestion-state">Loading suggestions...</div>}
      {!loading && error && <div className="suggestion-state error">{error}</div>}
      {!loading && !error && suggestions.length === 0 && (
        <div className="suggestion-state">No recommendations right now.</div>
      )}
      {!loading && !error && suggestions.map((item) => {
        const { label, disabled } = getButtonState(item);
        const avatarUrl = resolveAvatar(item?.image);
        return (
          <div className="suggestion-item" key={item.user_id}>
            <button
              className="suggestion-user"
              type="button"
              onClick={() => openProfile(item.user_id)}
            >
              <div className="suggestion-avatar">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : null}
                <span>{getInitials(item?.name)}</span>
              </div>
              <div>
                <strong>{item?.name || "Member"}</strong>
                <span>{item?.email || ""}</span>
              </div>
            </button>
            <button
              className="outline-button"
              type="button"
              disabled={disabled || !userId || followSubmitting[item.user_id]}
              onClick={() => handleFollow(item)}
            >
              {followSubmitting[item.user_id] ? "Sending..." : label}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default SuggestionsCardHome;
