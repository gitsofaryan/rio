"use client"

import { useState, useRef, useEffect } from "react"
import { Send } from "lucide-react"

interface Message {
  id: number
  sender: "rio" | "user"
  text: string
}

interface ChatTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function ChatTab({ addToast }: ChatTabProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: "rio", text: "Hey! I'm Rio, your money bestie" },
    { id: 2, sender: "rio", text: "I noticed you saved ₹2,450 this week — that's amazing!" },
    { id: 3, sender: "rio", text: "You skipped Swiggy 5 times. Character development" },
    { id: 4, sender: "rio", text: "Can I move ₹890 into your 'Quit My Job' goal?" },
    { id: 5, sender: "user", text: "Let's do it!" },
    { id: 6, sender: "rio", text: "You're now one month closer to your dream. Keep this energy" },
  ])
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: "user", text: inputValue }])
      setInputValue("")
      addToast("Message sent!", "success")

      setTimeout(() => {
        const responses = [
          "That's the energy!",
          "You're crushing it today",
          "Respect the hustle",
          "Character development unlocked",
          "Your future self is proud",
          "This is the way",
          "Wealth building in progress",
          "You've got this mindset locked",
        ]
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "rio",
            text: responses[Math.floor(Math.random() * responses.length)],
          },
        ])
      }, 600)
    }
  }

  const colors = [
    "bg-gradient-to-r from-blue-200 to-blue-300",
    "bg-gradient-to-r from-pink-200 to-rose-300",
    "bg-gradient-to-r from-purple-200 to-purple-300",
    "bg-gradient-to-r from-green-200 to-emerald-300",
    "bg-gradient-to-r from-amber-200 to-orange-300",
  ]

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-stone-50 to-amber-50">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3 py-4 pb-2">
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
          >
            {msg.sender === "rio" && (
              <div
                className={`max-w-xs px-5 py-3 rounded-3xl ${colors[idx % colors.length]} text-stone-900 shadow-md border-2 border-white/60 backdrop-blur`}
              >
                <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
              </div>
            )}
            {msg.sender === "user" && (
              <div className="max-w-xs px-5 py-3 rounded-3xl bg-gradient-to-r from-stone-700 to-stone-800 text-white shadow-md">
                <p className="text-sm font-medium">{msg.text}</p>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Reply Buttons */}
      <div className="px-4 pb-3 flex gap-2 overflow-x-auto">
        {["Goals", "Spend", "Invest"].map((label, idx) => (
          <button
            key={idx}
            className="px-4 py-2 bg-white rounded-full text-sm text-stone-900 whitespace-nowrap shadow-md hover:shadow-lg hover:bg-stone-50 transition-all active:scale-95 font-bold border-2 border-amber-100"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t-2 border-amber-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Tell Rio..."
            className="flex-1 px-4 py-3 rounded-full bg-stone-50 border-2 border-amber-200 text-stone-900 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition font-medium"
          />
          <button
            onClick={handleSendMessage}
            className="w-11 h-11 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white flex items-center justify-center hover:shadow-lg hover:scale-105 active:scale-95 transition-all shadow-md"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        div.animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
