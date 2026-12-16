
import React from 'react';
import { useSelector } from 'react-redux';
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
function Nav() {
  const {selectedConversation} = useSelector((state) => state.conversation);
  const {messages} = useSelector((state) => state.message);
  return (
    <div className='h-14 flex items-center gap-2.5 px-5 border-b border-white/[0.06] bg-[#0d0f14]'>
      <div>
        <HiOutlineChatBubbleLeftRight size={21} />
      </div>

      <div>
        {selectedConversation?.title || "New Chat"}
      </div>

      <div>
        {messages?.length} Messages
      </div>
    </div>
  );
}

export default Nav;  7;9;56
