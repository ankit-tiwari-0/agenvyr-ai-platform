
import React, { useState } from 'react'
import {
  HiMicrophone,
  HiPaperClip,
  HiArrowUp
} from 'react-icons/hi2'

import sendMessage from '../feature/sendMessage'
import { useSelector } from 'react-redux'

function ChatInput() {
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)

  const { selectedConversation } = useSelector(
    (state) => state.conversation
  )

  const handleSendMessage = async () => {
    const prompt = value.trim()

    if (!prompt || loading) return

    const payload = {
      prompt,
      conversationId: selectedConversation?._id
    }

    try {
      setLoading(true)

      const data = await sendMessage(payload)

      console.log('AI Response:', data)

      setValue('')

    } catch (error) {
      console.error(
        'Chat Error:',
        error.response?.data || error.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full px-3 md:px-5 py-4">
      <div className="flex items-center gap-3 bg-[#1c1c1c] border border-white/10 rounded-full px-4 py-2.5 shadow-lg">

        {/* Attachment */}
        <button
          type="button"
          className="text-slate-300 hover:text-white transition"
          title="Attach file"
        >
          <HiPaperClip size={21} />
        </button>

        {/* Text Input */}
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSendMessage()
            }
          }}
          placeholder="Ask AGENVYR 🥱"
          rows={1}
          disabled={loading}
          className="flex-1 bg-transparent outline-none resize-none text-[15px] text-white placeholder:text-slate-400 leading-relaxed max-h-32 disabled:opacity-50"
        />

        {/* Microphone */}
        <button
          type="button"
          className="text-slate-300 hover:text-white transition"
          title="Voice input"
        >
          <HiMicrophone size={21} />
        </button>

        {/* Send */}
        <button
          type="button"
          onClick={handleSendMessage}
          disabled={!value.trim() || loading}
          className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-white transition-all duration-200"
          title="Send message"
        >
          <HiArrowUp size={22} />
        </button>

      </div>
    </div>
  )
}

export default ChatInput
