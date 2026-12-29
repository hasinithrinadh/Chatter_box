import React from "react";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";

function Layout({ chats, selectedChat, onSelectChat }) {
  return (
    <div className="layout">

      <Sidebar
        chats={chats}
        onSelectChat={onSelectChat}
      />

      <div className="chat-area">

        <ChatHeader name={selectedChat.name} />

        <div className="messages">
          {selectedChat.messages.map((message) => (
            <MessageBubble
              key={message.id}
              text={message.text}
              sender={message.sender}
              time={message.time}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default Layout;