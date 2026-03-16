import React, { useState } from "react";
import { createContent } from "../../api/controller/Content_controller";
import "./add_content.css";

const defaultFlags = {
  isGeneral: true,
  isDiscussion: false,
  isNews: false,
  isEducation: false,
  isFired: false,
  isBurnt: false,
  isAuthenticated: false,
  isDebate: false,
  isAuthorWritting: false,
};

const AddContent = ({ onPostCreated }) => {
  const [textContent, setTextContent] = useState("");
  const [textTitle, setTextTitle] = useState("");
  const [textUrl, setTextUrl] = useState("");
  const [flags, setFlags] = useState(defaultFlags);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const userId =
    localStorage.getItem("userId") || sessionStorage.getItem("userId");

  const toggleFlag = (key) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetForm = () => {
    setTextContent("");
    setTextTitle("");
    setTextUrl("");
    setFlags(defaultFlags);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");

    if (!userId) {
      setStatus("Login required to post.");
      return;
    }

    if (!textContent.trim()) {
      setStatus("Write something to post.");
      return;
    }

    setSubmitting(true);
    try {
      await createContent({
        text_content: textContent,
        text_title: textTitle,
        text_url: textUrl,
        isGeneral: flags.isGeneral ? 1 : 0,
        isDiscussion: flags.isDiscussion ? 1 : 0,
        isNews: flags.isNews ? 1 : 0,
        isEducation: flags.isEducation ? 1 : 0,
        isFired: flags.isFired ? 1 : 0,
        isBurnt: flags.isBurnt ? 1 : 0,
        score: 0,
        view_count: 0,
        is_authenticated: flags.isAuthenticated ? 1 : 0,
        is_debate: flags.isDebate ? 1 : 0,
        user_id: userId,
        is_author_writting: flags.isAuthorWritting ? 1 : 0,
      });
      resetForm();
      setStatus("Posted successfully.");
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (err) {
      console.error(err);
      setStatus("Unable to publish. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card add-content">
      <div className="add-content-header">
        <div>
          <h3>Start a post</h3>
          <p>Share updates, questions, or news with your community.</p>
        </div>
        <span className="add-content-badge">Social</span>
      </div>

      <form className="add-content-form" onSubmit={handleSubmit}>
        <textarea
          rows={3}
          placeholder="What do you want to talk about?"
          value={textContent}
          onChange={(event) => setTextContent(event.target.value)}
        />

        <div className="add-content-row">
          <input
            type="text"
            placeholder="Optional title"
            value={textTitle}
            onChange={(event) => setTextTitle(event.target.value)}
          />
          <input
            type="text"
            placeholder="Optional link"
            value={textUrl}
            onChange={(event) => setTextUrl(event.target.value)}
          />
        </div>

        <div className="add-content-tags">
          {[
            { key: "isGeneral", label: "General" },
            { key: "isDiscussion", label: "Discussion" },
            { key: "isNews", label: "News" },
            { key: "isEducation", label: "Education" },
            { key: "isDebate", label: "Debate" },
          ].map((tag) => (
            <button
              key={tag.key}
              type="button"
              className={flags[tag.key] ? "tag active" : "tag"}
              onClick={() => toggleFlag(tag.key)}
            >
              {tag.label}
            </button>
          ))}
        </div>

        <div className="add-content-flags">
          {[
            { key: "isFired", label: "Fire" },
            { key: "isBurnt", label: "Burnt" },
            { key: "isAuthenticated", label: "Authenticated" },
            { key: "isAuthorWritting", label: "Author" },
          ].map((item) => (
            <label key={item.key}>
              <input
                type="checkbox"
                checked={flags[item.key]}
                onChange={() => toggleFlag(item.key)}
              />
              {item.label}
            </label>
          ))}
        </div>

        {status && <div className="add-content-status">{status}</div>}

        <div className="add-content-actions">
          <button type="button" onClick={resetForm} disabled={submitting}>
            Clear
          </button>
          <button type="submit" disabled={submitting}>
            {submitting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddContent;
