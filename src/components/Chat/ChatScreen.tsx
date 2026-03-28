import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { ChatMessage } from './ChatMessage'
import { RichResponse, SecondResponse } from './RichResponse'
import { SourcePanel } from './SourcePanel'

interface Message {
  id: string
  role: 'user' | 'ai'
  text?: string
  rich?: 'first' | 'second'
}

export function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'user', text: 'Хочу предложить поправку: сдвинуть запрет на продажу алкоголя с 23:00 на 22:00' },
    { id: '2', role: 'ai', rich: 'first' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [sourceId, setSourceId] = useState<number | null>(null)
  const [sent, setSent] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }), 50)
  }

  useEffect(scrollToBottom, [messages, isTyping])

  const send = () => {
    const text = input.trim()
    if (!text || sent) return
    setSent(true)
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'ai', rich: 'second' }])
    }, 3000)
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white flex items-center gap-3 shrink-0">
          <h2 className="text-base font-semibold">Анализ НПА</h2>
          <span className="text-[11px] font-medium bg-[#EFF6FF] text-[#2563EB] px-2.5 py-1 rounded-full">
            Кодексы и законы РК
          </span>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-3xl mx-auto flex flex-col gap-5">
            {messages.map(msg => (
              <ChatMessage key={msg.id} role={msg.role}>
                {msg.text && <p>{msg.text}</p>}
                {msg.rich === 'first' && <RichResponse onCitationClick={setSourceId} />}
                {msg.rich === 'second' && <SecondResponse onCitationClick={setSourceId} />}
              </ChatMessage>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2.5 text-[13px] text-gray-500">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
                LexKZ анализирует...
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="px-6 py-4 bg-gray-50/80 shrink-0">
          <div className="max-w-3xl mx-auto relative">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
              placeholder="Задайте вопрос о законодательстве РК..."
              className="w-full px-4 py-3.5 pr-12 border border-gray-200 rounded-xl bg-white text-sm outline-none focus:border-[#2D5F8B] focus:ring-2 focus:ring-[#2D5F8B]/10 transition-all"
            />
            <button onClick={send}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-[#1E3A5F] text-white hover:bg-[#163050] transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      <SourcePanel sourceId={sourceId} onClose={() => setSourceId(null)} />
    </div>
  )
}
