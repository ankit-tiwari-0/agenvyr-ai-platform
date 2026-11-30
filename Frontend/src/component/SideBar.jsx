import React, { use, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  HiOutlinePlus,
  HiOutlineMagnifyingGlass,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCube,
  HiOutlineCodeBracket,
  HiOutlineDocumentText,
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineQuestionMarkCircle,
  HiOutlineEllipsisHorizontal,
} from "react-icons/hi2";
import { setConversations } from "../redux/conversationSlice";
import { addConversation } from "../redux/conversationSlice";
import { getConversion } from "../feature/getConversion";
import { createConversion } from "../feature/Createconversion.js";


const SideBar = () => {
   
  const dispatch = useDispatch();
 useEffect(() => {
  const getconv = async () => {
    const data = await getConversion();

    console.log("API response:", data);

    dispatch(setConversations(data.getCreateConversations));
  };

  getconv();
}, []);
  const handleCreateConversation = async () => {
    const data = await createConversion();
    dispatch(addConversation(data));
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[270px] shrink-0 flex-col border-r border-white/6 bg-[#0d0f14] lg:static">

      {/* SIDEBAR CONTENT */}
      <div className="flex h-full flex-col">

        {/* BRAND HEADER */}
        <div className="flex items-center gap-3 border-b border-white/6 px-4 py-4">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
            <HiOutlineCube className="h-5 w-5 text-violet-400" />
          </div>

          <div className="flex flex-1 flex-col">
            <span className="text-[16px] font-semibold tracking-tight text-slate-100">
              AGENVYR
            </span>

            <span className="text-[11px] text-slate-500">
              AI Workspace
            </span>
          </div>

          <button
            className="rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-slate-200"
            title="More options"
          >
            <HiOutlineEllipsisHorizontal className="h-5 w-5" />
          </button>

        </div>

        {/* MAIN ACTIONS */}
        <div className="space-y-2 px-3 py-4">

          {/* NEW CHAT */}
          <button
            className="flex w-full items-center gap-3 rounded-xl border border-violet-400/15 bg-violet-400/8 px-3 py-2.5 text-sm font-medium text-violet-300 transition hover:border-violet-400/30 hover:bg-violet-400/12"
            onClick={handleCreateConversation}
          >
            <HiOutlinePlus className="h-5 w-5" />
            New chat
          </button>

          {/* SEARCH */}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <HiOutlineMagnifyingGlass className="h-5 w-5" />
            Search chats
          </button>

        </div>

        {/* WORKSPACE NAVIGATION */}
        <div className="px-3 pt-2">

          <p className="mb-3 px-2 text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600">
            Workspace
          </p>

          <nav className="space-y-1">

            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              <HiOutlineChatBubbleLeftRight className="h-5 w-5" />
              Chats
            </button>

            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              <HiOutlineCodeBracket className="h-5 w-5" />
              Coding
            </button>

            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              <HiOutlineDocumentText className="h-5 w-5" />
              Documents
            </button>

            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              <HiOutlineClock className="h-5 w-5" />
              History
            </button>

          </nav>

        </div>

        {/* RECENT CHATS */}
        <div className="mt-6 flex-1 overflow-y-auto px-3">

          <p className="mb-3 px-2 text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600">
            Recent
          </p>

          <div className="space-y-1">

            <button
              className="w-full truncate rounded-lg px-3 py-2 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              Building an AI Agent
            </button>

            <button
              className="w-full truncate rounded-lg px-3 py-2 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              React Authentication
            </button>

            <button
              className="w-full truncate rounded-lg px-3 py-2 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              MongoDB Architecture
            </button>

          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="space-y-1 border-t border-white/6 p-3">

          <button
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <HiOutlineQuestionMarkCircle className="h-5 w-5" />
            Help
          </button>

          <button
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <HiOutlineCog6Tooth className="h-5 w-5" />
            Settings
          </button>

          {/* USER PROFILE */}
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] p-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-400/10 text-sm font-semibold text-violet-300">
              A
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium text-slate-200">
                Account
              </span>

              <span className="text-xs text-slate-500">
                Free plan
              </span>
            </div>

            <HiOutlineEllipsisHorizontal className="h-5 w-5 text-slate-500" />

          </div>

        </div>

      </div>
    </aside>
  );
};

export default SideBar;