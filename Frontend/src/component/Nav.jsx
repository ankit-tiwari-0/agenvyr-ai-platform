import React from 'react';
import { useSelector } from 'react-redux';
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineShare,
  HiOutlineEllipsisHorizontal,
} from "react-icons/hi2";

function Nav() {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { messages } = useSelector((state) => state.message);

  const messageCount = Array.isArray(messages) ? messages.length : 0;

  if (!selectedConversation) return null;

  return (
    <header className="h-14 shrink-0 flex items-center justify-between gap-3 px-4 mx-3 mt-2 rounded-xl border border-white/6 bg-[#0d0f14]">
      {/* Left: Icon + Title + Message Count */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 ">
          <HiOutlineChatBubbleLeftRight size={14} className="text-indigo-400" />
        </div>

        <h1 className="text-[14px] font-semibold text-slate-100 tracking-tight truncate">
          {selectedConversation?.title || "New Chat"}
        </h1>

        <span className="shrink-0 text-[10px] font-medium text-slate-400 bg-white/5 border border-white/6 px-2 py-0.5 rounded-full">
          {messageCount} {messageCount === 1 ? "Message" : "Messages"}
        </span>
      </div>

      {/* Right: Actions */}
      <div className="shrink-0 flex items-center gap-1">
        <button
          type="button"
          title="Share chat"
          aria-label="Share chat"
          className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <HiOutlineShare size={15} />
        </button>

        <button
          type="button"
          title="More options"
          aria-label="More options"
          className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <HiOutlineEllipsisHorizontal size={16} />
        </button>
      </div>
    </header>
  );
}

export default Nav;