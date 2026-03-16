import React from "react";

const MessagesPanelHome = () => {
  return (
    <div className="card messages-panel">
      <header className="messages-panel-header">
        <div>
          <h3>Messages</h3>
          <p>Direct messages and chats will appear here.</p>
        </div>
        <button className="outline-button" type="button">
          New message
        </button>
      </header>

      <div className="messages-panel-empty">
        No conversations yet. Start a new message.
      </div>
    </div>
  );
};

export default MessagesPanelHome;
