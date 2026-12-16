import React from "react";
import Nav from "./Nav";
import MessageList from "./MessageList";
import ChatInpute from "./ChatInpute";

const ChatArea = () => {
  return (
    <div className="flex-1 flex flex-col">

      <Nav />
      <MessageList />
      <ChatInpute />
      
    </div>
  );
};

export default ChatArea;