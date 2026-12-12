import React, { use, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  HiOutlinePlus,
  HiOutlineMagnifyingGlass,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCube,
  HiOutlineCodeBracket,
  HiOutlineDocumentText,
  HiOutlineBars3, 
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineQuestionMarkCircle,
  HiOutlineEllipsisHorizontal,
  HiOutlineUserCircle,
  HiOutlineArrowRightOnRectangle
} from "react-icons/hi2";
import { LuPanelLeft } from "react-icons/lu";
import { setConversations } from "../redux/conversationSlice";
import { addConversation } from "../redux/conversationSlice";
import { setselectedConversation } from "../redux/conversationSlice";
import { useSelector } from "react-redux";
import { getConversion } from "../feature/getConversion";
import { createConversion } from "../feature/Createconversion.js";
import logout from "../feature/logout.js";
import { setUsedata } from "../redux/userSlice.js";
import toast from "react-hot-toast";


const SideBar = () => {

  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { conversations, selectedConversation } = useSelector((state) => state.conversation);
  const userData = useSelector((state) => state.user.userData?.user);
  useEffect(() => {
    const getconv = async () => {
      const data = await getConversion();

      console.log("API response:", data);

      dispatch(setConversations(data.getCreateConversations));
    };

    getconv();
  }, [userData?._id]);
  const handleCreateConversation = async () => {
    const data = await createConversion();
    dispatch(addConversation(data));
    dispatch(setselectedConversation(data));
  };

  const handleLogout = async () => {
  try {
    await logout();

    dispatch(setUsedata(null));

    toast.success("Logged out successfully!");
  } catch (error) {
    toast.error("Logout failed. Please try again.");
  }
};


if (collapsed) {
  return (
    <aside className="hidden lg:flex h-dvh w-[65px] shrink-0 flex-col items-center border-r border-white/6 bg-[#0d0f14] py-4">

      {/* LOGO */}
      <div
        title="AGENVYR"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10"
      >
        <HiOutlineCube className="h-5 w-5 text-violet-400" />
      </div>

      {/* EXPAND BUTTON */}
      <button
        onClick={() => setCollapsed(false)}
        title="Expand sidebar"
        className="mt-3 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
      >
        <LuPanelLeft size={20} />
      </button>

      {/* MAIN ACTIONS */}
      <div className="mt-5 flex w-full flex-col items-center gap-2">

        <button
          onClick={handleCreateConversation}
          title="New Chat"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-violet-300 transition hover:bg-violet-400/10"
        >
          <HiOutlinePlus size={21} />
        </button>

        <button
          title="Search Chats"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <HiOutlineMagnifyingGlass size={21} />
        </button>

      </div>

      {/* WORKSPACE */}
      {/* <div className="mt-5 flex w-full flex-col items-center gap-2">

        <button title="Chats"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
          <HiOutlineChatBubbleLeftRight size={21} />
        </button>

        <button title="Coding"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
          <HiOutlineCodeBracket size={21} />
        </button>

        <button title="Documents"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
          <HiOutlineDocumentText size={21} />
        </button>

        <button title="History"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
          <HiOutlineClock size={21} />
        </button>

      </div> */}

      {/* RECENT CONVERSATIONS */}
      <div className="mt-5 flex min-h-0 w-full flex-1 flex-col items-center gap-2 overflow-y-auto hide-scrollbar">

        {conversations.map((conv, i) => (
          <button
            key={conv._id || i}
            title={conv.title || "New Chat"}
            onClick={() => dispatch(setselectedConversation(conv))}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
              selectedConversation?._id === conv?._id
                ? "bg-indigo-500/15 text-indigo-300"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <HiOutlineChatBubbleLeftRight size={19} />
          </button>
        ))}

      </div>

      {/* BOTTOM ACTIONS */}
      <div className="mt-auto flex w-full flex-col items-center gap-2 border-t border-white/6 pt-3">

        {/* <button
          title="Help"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <HiOutlineQuestionMarkCircle size={21} />
        </button>

        <button
          title="Settings"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <HiOutlineCog6Tooth size={21} />
        </button> */}

        {/* USER PROFILE */}
        <div
          title={userData?.name || "User"}
          className="mt-2 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-violet-400/10"
        >
          {userData?.avatar && !imageError ? (
            <img
              src={userData.avatar}
              alt="User"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <HiOutlineUserCircle className="h-7 w-7 text-violet-400" />
          )}
        </div>

  

      </div>

    </aside>
  );
}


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
          onClick={() => setCollapsed(true)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-slate-200"
            title="More options"
          >
            <LuPanelLeft className="h-5 w-5" />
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

          {conversations.length === 0 ? (
            <div className="px-5 pt-4 pb-1 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
              No Recent Conversations
            </div>
          ) : (
            <div className="px-5 pt-4 pb-1 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
              Recents
            </div>
          )}
          <div className="flex-1 overflow-y-auto hide-scrollbar px-2 py-2">
            {conversations.map((conv, i) => {
              const isActive = selectedConversation?._id === conv?._id;

              return (
                <button
                  key={conv._id || i}
                  onClick={() => dispatch(setselectedConversation(conv))}
                  className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm transition ${isActive
                    ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                    : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                >
                  {conv.title || "New Chat"}
                </button>
              );
            })}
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
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] p-3 hover:bg-white/10">

            {userData ? (
              <>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-400/10 text-sm font-semibold text-violet-300">
                  {userData?.avatar && !imageError ? (
                    <img
                      src={userData.avatar}
                      alt="User"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        console.log("Avatar loading failed:", e.currentTarget.src);
                        setImageError(true);
                      }}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <HiOutlineUserCircle className="h-7 w-7" />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium text-slate-200">
                    {userData?.name || "User"}
                  </span>

                  <span className="text-xs text-slate-500">
                    Free plan
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-all duration-200 hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400 active:scale-95"
                >
                  <HiOutlineArrowRightOnRectangle size={18} />
                </button>

                {/* <HiOutlineEllipsisHorizontal className="h-5 w-5 text-slate-500" /> */}
              </>
            ) : (
              <span className="text-sm text-slate-400">Not logged in</span>
            )}

          </div>


        </div>

      </div>
    </aside>
  );
};

export default SideBar;