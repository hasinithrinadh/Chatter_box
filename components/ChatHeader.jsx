import React from "react";

function ChatHeader({ name }) {
  return (
    <div className="chat-header">
      <div className="profile">
        <div className="avatar">
          {name.charAt(0)}
        </div>

        <div>
          <h3>{name}</h3>
          <p>Online</p>
        </div>
      </div>
    </div>
  );
}

export default ChatHeader;