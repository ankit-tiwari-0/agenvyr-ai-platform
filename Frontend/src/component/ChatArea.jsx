import React from "react";
import Nav from "./Nav";
import MessageList from "./MessageList";
import ChatInpute from "./ChatInpute";

const ChatArea = () => {
  return (
    <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <Nav />
      <MessageList />
      <ChatInpute />
      
    </section>
  );
};

export default ChatArea;