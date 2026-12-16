import React, { useEffect } from "react";
import Nav from "./Nav";
import MessageList from "./MessageList";
import ChatInpute from "./ChatInpute";
import { useDispatch, useSelector } from "react-redux";
import getMessage from "../feature/getMessage";
import { setMessages } from "../redux/messageSlice";

const ChatArea = () => {

  const {selectedConversation} = useSelector((state) => state.conversation);
  const dispatch = useDispatch();
  useEffect(() => {
    const getMesg = async () => {
      if (selectedConversation) {
        const { data } = await getMessage(selectedConversation._id);
        dispatch(setMessages(data));
      }
    };
    getMesg();
  }, [selectedConversation]);

  return (
    <div className="flex-1 flex flex-col">

      <Nav />
      <MessageList />
      <ChatInpute />

    </div>
  );
};

export default ChatArea;