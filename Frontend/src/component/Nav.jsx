
import React from "react";
import { useSelector } from "react-redux";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineEllipsisHorizontal,
  HiOutlineShare,
} from "react-icons/hi2";

function Nav() {
  const selectedConversation = useSelector(
    (state) => state.conversation.selectedConversation
  );
  const message = useSelector((state) => state.message.message);

  return (
    <nav className="flex h-14 w-full items-center justify-between gap-3 rounded-b-lg border-b border-white/6 bg-[#0c0d10] px-5 ">

      {/* LEFT SECTION */}
      <div className="flex min-w-0 items-center gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400">
          <HiOutlineChatBubbleLeftRight size={21} />
        </div>

        <span className="truncate text-sm font-medium text-slate-200">
          {selectedConversation?.title || "New Chat"}
        </span>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex shrink-0 items-center gap-2">

        <button
          title="Share conversation"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <HiOutlineShare size={19} />
        </button>

        <button
          title="More options"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <HiOutlineEllipsisHorizontal size={21} />
        </button>

      </div>

    </nav>
  );
}

export default Nav;
