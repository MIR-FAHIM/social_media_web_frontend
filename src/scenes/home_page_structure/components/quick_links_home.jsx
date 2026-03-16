import React from "react";

const links = [
  "About",
  "Content",
  "Photos",
  "Friends",
  "Books",
  "Collections",
  "Skill",
  "Reviewed Product",
];

const QuickLinksHome = () => {
  return (
    <div className="card quick-links">
      <h4>My spaces</h4>
      {links.map((label) => (
        <button type="button" key={label}>
          {label}
        </button>
      ))}
    </div>
  );
};

export default QuickLinksHome;
