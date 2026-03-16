import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ThumbUpAltOutlined,
  ChatBubbleOutline,
  ShareOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import {
  fetchPublicFeed,
  getContentLikesUser,
  likeContent,
  unlikeContent,
} from "../../../api/controller/Content_controller";
import {
  addComment,
  getCommentsByVote,
} from "../../../api/controller/comment_controller";
import CommentPanel from "../../comment/CommentPanel";
import { imagePath } from "../../../api/api_url";
import "./public_feed.css";

const PublicFeed = ({ refreshKey }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openComments, setOpenComments] = useState({});
  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentsLoading, setCommentsLoading] = useState({});
  const [commentsError, setCommentsError] = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [commentSubmitting, setCommentSubmitting] = useState({});
  const [likesOpen, setLikesOpen] = useState({});
  const [likesByPost, setLikesByPost] = useState({});
  const [likesLoading, setLikesLoading] = useState({});
  const [likesError, setLikesError] = useState({});
  const [likeSubmitting, setLikeSubmitting] = useState({});
  const navigate = useNavigate();

  const userId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");

  const loadFeed = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchPublicFeed(userId ? { user_id: userId } : {});
      const items = res?.data?.data?.data || res?.data?.data || [];
      setPosts(Array.isArray(items) ? items : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load the feed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, [userId, refreshKey]);

  const formatDate = (value) => {
    if (!value) return "Just now";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Just now";
    return date.toLocaleString();
  };

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.split(" ").filter(Boolean);
    const letters = parts.slice(0, 2).map((part) => part[0].toUpperCase());
    return letters.join("") || "U";
  };

  const getTags = (post) => {
    const tags = [];
    if (post?.isGeneral) tags.push("General");
    if (post?.isDiscussion) tags.push("Discussion");
    if (post?.isNews) tags.push("News");
    if (post?.isEducation) tags.push("Education");
    if (post?.is_debate) tags.push("Debate");
    return tags;
  };

  const resolveAvatar = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${imagePath}${path}`;
  };

  const openProfile = (profileId) => {
    if (!profileId) return;
    navigate(`/profile/${profileId}`);
  };

  const loadComments = async (postId) => {
    setCommentsLoading((prev) => ({ ...prev, [postId]: true }));
    setCommentsError((prev) => ({ ...prev, [postId]: "" }));
    try {
      const res = await getCommentsByVote(postId);
      const items = res?.data?.comments || [];
      setCommentsByPost((prev) => ({ ...prev, [postId]: items }));
    } catch (err) {
      console.error(err);
      setCommentsError((prev) => ({
        ...prev,
        [postId]: "Unable to load comments. Please try again.",
      }));
    } finally {
      setCommentsLoading((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const toggleComments = (postId) => {
    const shouldOpen = !openComments[postId];
    setOpenComments((prev) => ({ ...prev, [postId]: shouldOpen }));
    if (shouldOpen && !commentsByPost[postId]) {
      loadComments(postId);
    }
  };

  const handleAddComment = async (postId) => {
    const text = (commentInput[postId] || "").trim();
    if (!text || !userId) return;

    setCommentSubmitting((prev) => ({ ...prev, [postId]: true }));
    try {
      await addComment({
        post_content_id: postId,
        user_id: userId,
        comment: text,
        comment_type: "comment",
       
        status: "approved",
      });
      setCommentInput((prev) => ({ ...prev, [postId]: "" }));
      await loadComments(postId);
    } catch (err) {
      console.error(err);
      setCommentsError((prev) => ({
        ...prev,
        [postId]: "Unable to add comment. Please try again.",
      }));
    } finally {
      setCommentSubmitting((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const updatePost = (postId, updater) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? updater(post) : post))
    );
  };

  const loadLikes = async (postId) => {
    setLikesLoading((prev) => ({ ...prev, [postId]: true }));
    setLikesError((prev) => ({ ...prev, [postId]: "" }));
    try {
      const res = await getContentLikesUser(postId);
      const items = res?.data?.data || [];
      setLikesByPost((prev) => ({ ...prev, [postId]: items }));
    } catch (err) {
      console.error(err);
      setLikesError((prev) => ({
        ...prev,
        [postId]: "Unable to load likes. Please try again.",
      }));
    } finally {
      setLikesLoading((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const toggleLikes = (postId) => {
    const shouldOpen = !likesOpen[postId];
    setLikesOpen((prev) => ({ ...prev, [postId]: shouldOpen }));
    if (shouldOpen && !likesByPost[postId]) {
      loadLikes(postId);
    }
  };

  const handleToggleLike = async (post) => {
    if (!userId || likeSubmitting[post.id]) return;
    const shouldLike = !post.like_status;

    setLikeSubmitting((prev) => ({ ...prev, [post.id]: true }));
    try {
      if (shouldLike) {
        await likeContent({ user_id: userId, content_id: post.id });
      } else {
        await unlikeContent({ user_id: userId, content_id: post.id });
      }

      updatePost(post.id, (item) => ({
        ...item,
        like_status: shouldLike,
        like_count: Math.max(0, (item.like_count || 0) + (shouldLike ? 1 : -1)),
      }));

      if (likesOpen[post.id]) {
        loadLikes(post.id);
      }
    } catch (err) {
      console.error(err);
      setLikesError((prev) => ({
        ...prev,
        [post.id]: "Unable to update like. Please try again.",
      }));
    } finally {
      setLikeSubmitting((prev) => ({ ...prev, [post.id]: false }));
    }
  };
  
  return (
    <div className="feed">
      <div className="feed-header">
        <div>
          <h2>Public feed</h2>
          <p>Latest posts from the community</p>
        </div>
        <button className="outline-button" type="button" onClick={loadFeed}>
          Refresh
        </button>
      </div>

      {loading && (
        <div className="feed-state">Loading the conversation...</div>
      )}

      {!loading && error && <div className="feed-state error">{error}</div>}

      {!loading && !error && posts.length === 0 && (
        <div className="feed-state">No posts yet. Start the conversation.</div>
      )}

      <div className="feed-list">
        {posts.map((post) => {
          const tags = getTags(post);
          const name = post?.user?.name || "Community member";
          const profileId = post?.user?.id;
          const avatarUrl = resolveAvatar(post?.user?.profile_photo_path);
          return (
            <article className="post card" key={post.id}>
              <div className="post-header">
                <button
                  className="post-user"
                  type="button"
                  onClick={() => openProfile(profileId)}
                >
                  <div className="post-avatar">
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
                  <div className="post-meta">
                    <strong>{name}</strong>
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                </button>
                <button className="ghost-button" type="button">
                  Follow
                </button>
              </div>

              {tags.length > 0 && (
                <div className="post-tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}

              <p className="post-text">
                {post?.text_content || "No text content provided."}
              </p>

              {post?.single_image && (
                <img
                  className="post-image"
                  src={post.single_image}
                  alt="Post media"
                />
              )}

              <div className="post-stats">
                <span>
                  <VisibilityOutlined /> {post?.view_count || 0} views
                </span>
                <button
                  className="link-button"
                  type="button"
                  onClick={() => toggleLikes(post.id)}
                >
                  <ThumbUpAltOutlined /> {post?.like_count || 0} likes
                </button>
                <span>
                  <ChatBubbleOutline /> {post?.comment_count || 0} comments
                </span>
              </div>

              <div className="post-actions">
                <button
                  type="button"
                  onClick={() => handleToggleLike(post)}
                  disabled={!userId || likeSubmitting[post.id]}
                >
                  <ThumbUpAltOutlined />
                  {post.like_status ? "Unlike" : "Like"}
                </button>
                <button type="button" onClick={() => toggleComments(post.id)}>
                  <ChatBubbleOutline /> Comment
                </button>
                <button type="button">
                  <ShareOutlined /> Share
                </button>
              </div>

              {likesOpen[post.id] && (
                <div className="likes-panel">
                  {likesLoading[post.id] && (
                    <div className="comment-state">Loading likes...</div>
                  )}

                  {!likesLoading[post.id] && likesError[post.id] && (
                    <div className="comment-state error">{likesError[post.id]}</div>
                  )}

                  {!likesLoading[post.id] &&
                    !likesError[post.id] &&
                    (likesByPost[post.id] || []).length === 0 && (
                      <div className="comment-state">No likes yet.</div>
                    )}

                  <div className="likes-list">
                    {(likesByPost[post.id] || []).map((likeUser) => {
                      const likeName = likeUser?.name || "Member";
                      const likeAvatar = resolveAvatar(likeUser?.image);
                      return (
                        <div className="likes-item" key={likeUser.user_id}>
                          <div className="comment-avatar">
                            {likeAvatar ? (
                              <img
                                src={likeAvatar}
                                alt={likeName}
                                onError={(event) => {
                                  event.currentTarget.style.display = "none";
                                }}
                              />
                            ) : null}
                            <span>{getInitials(likeName)}</span>
                          </div>
                          <div>
                            <strong>{likeName}</strong>
                            <span className="likes-email">{likeUser?.email}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {openComments[post.id] && (
                <CommentPanel
                  postId={post.id}
                  userId={userId}
                  commentInput={commentInput[post.id] || ""}
                  onInputChange={(value) =>
                    setCommentInput((prev) => ({ ...prev, [post.id]: value }))
                  }
                  onSubmit={() => handleAddComment(post.id)}
                  submitting={commentSubmitting[post.id]}
                  loading={commentsLoading[post.id]}
                  error={commentsError[post.id]}
                  comments={commentsByPost[post.id] || []}
                  onRefresh={() => loadComments(post.id)}
                  resolveAvatar={resolveAvatar}
                  getInitials={getInitials}
                  formatDate={formatDate}
                />
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default PublicFeed;
