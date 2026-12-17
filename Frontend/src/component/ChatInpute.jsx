import React from 'react'

function ChatInput() {
  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/6 '>
      <div className='flex flex-col gap-2 bg-white/4 border border-white/[0.07] rounded-3xl px-4 pt-3.5 pb-3'>
        <textarea
          placeholder='Ask AGENVYR 🥱'
          className='w-full bg-transparent outline-none resize-none text-[14px] text-slate-50 placeholder:text-slate-600 leading-relaxed scrollbar-none [&::-webkit-scrollbar]:hidden disabled:opacity-50'
        rows={2}
        />
        <div>

        </div>
      </div>
    </div>
  )
}

export default ChatInput