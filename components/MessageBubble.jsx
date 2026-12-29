import React from "react";

function MessageBubble({ text, sender, time }) {
  return (
    <div
      className={`message ${
        sender === "me" ? "sent" : "received"
      }`}
    >
      <p>{text}</p>
      <span>{time}</span>
    </div>
  );
}

export default MessageBubble;