import React, { useState } from "react";
import { voteOnComment } from "../../api/controller/comment_controller";

const CommentPanel = ({
  postId,
  userId,
  commentInput,
  onInputChange,
  onSubmit,
  submitting,
  loading,
  error,
  comments,
  onRefresh,
  resolveAvatar,
  getInitials,
  formatDate,
}) => {
  const [voteSubmitting, setVoteSubmitting] = useState({});
  const [voteError, setVoteError] = useState("");

  const handleVote = async (commentId, voteType) => {
    if (!userId || !commentId) return;
    setVoteSubmitting((prev) => ({ ...prev, [commentId]: true }));
    setVoteError("");
    try {
      await voteOnComment({
        user_id: userId,
        comment_id: commentId,
        vote_type: voteType,
      });
      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      console.error(err);
      setVoteError("Unable to submit vote.");
    } finally {
      setVoteSubmitting((prev) => ({ ...prev, [commentId]: false }));
    }
  };
  return (
    <div className="comment-panel">
      <div className="comment-form">
        <input
          type="text"
          placeholder={userId ? "Write a comment" : "Login to comment"}
          value={commentInput}
          onChange={(event) => onInputChange(event.target.value)}
          disabled={!userId}
        />
        <button type="button" onClick={onSubmit} disabled={!userId || submitting}>
          {submitting ? "Posting..." : "Post"}
        </button>
      </div>

      {loading && <div className="comment-state">Loading comments...</div>}

      {!loading && error && <div className="comment-state error">{error}</div>}

      {!loading && !error && comments.length === 0 && (
        <div className="comment-state">No comments yet.</div>
      )}

      {voteError && <div className="comment-state error">{voteError}</div>}

      <div className="comment-list">
        {comments.map((comment) => {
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
                  <button
                    type="button"
                    onClick={() => handleVote(comment.id, "upvote")}
                    disabled={!userId || voteSubmitting[comment.id]}
                  >
                    Upvote {comment.upvotes_count || 0}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote(comment.id, "downvote")}
                    disabled={!userId || voteSubmitting[comment.id]}
                  >
                    Downvote {comment.downvotes_count || 0}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CommentPanel;
