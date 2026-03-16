import React, { useEffect, useState } from "react";
import {
  ThumbUpAltOutlined,
  ChatBubbleOutline,
  ShareOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import { fetchPublicFeed } from "../../../api/controller/Content_controller";
import {
  addComment,
  getCommentsByVote,
} from "../../../api/controller/comment_controller";
import { imagePath } from "../../../api/api_url";
import "./public_feed.css";

const PublicFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openComments, setOpenComments] = useState({});
  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentsLoading, setCommentsLoading] = useState({});
  const [commentsError, setCommentsError] = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [commentSubmitting, setCommentSubmitting] = useState({});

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
  }, [userId]);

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
          return (
            <article className="post card" key={post.id}>
              <div className="post-header">
                <div className="post-avatar">
                  {post?.user?.profile_photo_path ? (
                    <img
                      src={post.user.profile_photo_path}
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
                <span>
                  <ThumbUpAltOutlined /> {post?.like_count || 0} likes
                </span>
                <span>
                  <ChatBubbleOutline /> {post?.comment_count || 0} comments
                </span>
              </div>

              <div className="post-actions">
                <button type="button">
                  <ThumbUpAltOutlined /> Like
                </button>
                <button type="button" onClick={() => toggleComments(post.id)}>
                  <ChatBubbleOutline /> Comment
                </button>
                <button type="button">
                  <ShareOutlined /> Share
                </button>
              </div>

              {openComments[post.id] && (
                <div className="comment-panel">
                  <div className="comment-form">
                    <input
                      type="text"
                      placeholder={userId ? "Write a comment" : "Login to comment"}
                      value={commentInput[post.id] || ""}
                      onChange={(event) =>
                        setCommentInput((prev) => ({
                          ...prev,
                          [post.id]: event.target.value,
                        }))
                      }
                      disabled={!userId}
                    />
                    <button
                      type="button"
                      onClick={() => handleAddComment(post.id)}
                      disabled={!userId || commentSubmitting[post.id]}
                    >
                      {commentSubmitting[post.id] ? "Posting..." : "Post"}
                    </button>
                  </div>

                  {commentsLoading[post.id] && (
                    <div className="comment-state">Loading comments...</div>
                  )}

                  {!commentsLoading[post.id] && commentsError[post.id] && (
                    <div className="comment-state error">{commentsError[post.id]}</div>
                  )}

                  {!commentsLoading[post.id] &&
                    !commentsError[post.id] &&
                    (commentsByPost[post.id] || []).length === 0 && (
                      <div className="comment-state">No comments yet.</div>
                    )}

                  <div className="comment-list">
                    {(commentsByPost[post.id] || []).map((comment) => {
                      const commentName = comment?.user?.name || "Member";
                      const avatar = resolveAvatar(comment?.user?.profile_photo_path);
                      return (
                        <div className="comment-item" key={comment.id}>
                          <div className="comment-avatar">
                            {avatar ? (
                              <img
                                src={avatar}
                                alt={commentName}
                                onError={(event) => {
                                  event.currentTarget.style.display = "none";
                                }}
                              />
                            ) : null}
                            <span>{getInitials(commentName)}</span>
                          </div>
                          <div className="comment-body">
                            <div className="comment-meta">
                              <strong>{commentName}</strong>
                              <span>{formatDate(comment.created_at)}</span>
                            </div>
                            <p>{comment.comment}</p>
                            <div className="comment-stats">
                              <span>Upvotes {comment.upvotes_count || 0}</span>
                              <span>Downvotes {comment.downvotes_count || 0}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default PublicFeed;
