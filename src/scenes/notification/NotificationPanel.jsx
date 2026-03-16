import React, { useEffect, useState } from "react";
import { getNotificationsByUser } from "../../api/controller/Notification_controller";
import { imagePath } from "../../api/api_url";
import "./notification.css";

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setError("Login required to view notifications.");
      return;
    }

    let isMounted = true;
    const loadNotifications = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getNotificationsByUser(userId);
        const items = res?.data?.notifications || [];
        if (!isMounted) return;
        setNotifications(Array.isArray(items) ? items : []);
        setUnreadCount(res?.data?.unread_count || 0);
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError("Unable to load notifications.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadNotifications();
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

  const formatDate = (value) => {
    if (!value) return "Just now";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Just now";
    return date.toLocaleString();
  };

  return (
    <div className="card notification-panel">
      <header className="notification-panel-header">
        <div>
          <h3>Notifications</h3>
          <p>Activity updates and requests.</p>
        </div>
        <div className="notification-count">Unread: {unreadCount}</div>
      </header>

      {loading && <div className="notification-state">Loading...</div>}
      {!loading && error && (
        <div className="notification-state error">{error}</div>
      )}
      {!loading && !error && notifications.length === 0 && (
        <div className="notification-state">No notifications yet.</div>
      )}

      <div className="notification-list">
        {notifications.map((item) => {
          const name = item?.user?.name || "Member";
          const avatarUrl = resolveAvatar(item?.user?.profile_photo_path);
          return (
            <div className="notification-card" key={item.id}>
              <div className="notification-avatar">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : null}
                <span>{getInitials(name)}</span>
              </div>
              <div className="notification-body">
                <div className="notification-meta">
                  <strong>{item?.title || "Notification"}</strong>
                  <span>{formatDate(item?.created_at)}</span>
                </div>
                <p>{item?.body || ""}</p>
              </div>
              <span
                className={
                  item?.is_read
                    ? "notification-pill"
                    : "notification-pill unread"
                }
              >
                {item?.is_read ? "Read" : "Unread"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationPanel;
