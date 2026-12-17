
import React, { useState } from 'react'
import {
  HiMicrophone,
  HiPaperClip,
  HiArrowUp
} from 'react-icons/hi2'

function ChatInput() {
  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (!message.trim()) return

    console.log(message)
    setMessage('')
  }

  return (
    <div className="w-full px-3 md:px-5 py-4">
      <div className="flex items-center gap-3 bg-[#1c1c1c] border border-white/10 rounded-full px-4 py-2.5 shadow-lg">

        {/* Left Buttons */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Attachment */}
          <button
            className="text-slate-300 hover:text-white transition"
            title="Attach file"
          >
            <HiPaperClip size={21} />
          </button>

        </div>

        {/* Text Input */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
          placeholder="Ask AGENVYR 🥱"
          rows={1}
          className="flex-1 bg-transparent outline-none resize-none text-[15px] text-white placeholder:text-slate-400 leading-relaxed max-h-32"
        />

        {/* Right Buttons */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Microphone */}
          <button
            className="text-slate-300 hover:text-white transition"
            title="Voice input"
          >
            <HiMicrophone size={21} />
          </button>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-white transition-all duration-200"
            title="Send message"
          >
            <HiArrowUp size={23} />
          </button>

        </div>

      </div>
    </div>
  )
}

export default ChatInput
