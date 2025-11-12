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
    { id: 1, sender: "rio", text: "Hey! I'm Rio, your AI money coach 🤖" },
    { id: 2, sender: "rio", text: "I noticed you saved ₹2,450 this week — that's amazing! 🎉" },
    { id: 3, sender: "rio", text: "You skipped Swiggy 5 times. Character development unlocked 💪" },
    { id: 4, sender: "rio", text: "You're ₹250 away from your 14-day streak record! Want me to help you save more?" },
    { id: 5, sender: "user", text: "Yes, let's do it!" },
    { id: 6, sender: "rio", text: "Perfect! I'll bump your Goa Trip auto-save to ₹550/day. You'll reach your goal 5 days earlier! 🏝️" },
  ])
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const rioRandomMessages = [
    "🍕 Spent ₹380 on pizza? That's 3 days of gold investment!",
    "☕ 4 coffee runs this week = ₹200. Your Emergency Fund misses you 😢",
    "🎯 You're ₹250 away from beating your streak record!",
    "💰 Saved ₹500 today! Only 47 days to Goa Trip 🏝️",
    "🔥 14-day streak! You're unstoppable! Keep it up 💪",
    "💡 Skip one Swiggy order = ₹300 closer to your Dream Ring 💍",
    "🏆 You unlocked 'Gold Saver' badge! ⭐",
    "📈 Gold up 2.3% today! Good time to invest ₹500?",
    "🎉 You're in top 18% of savers! Crushing it!",
    "⚡ Auto-saved ₹500 to Goa Trip. Beach mode: activated 🌊",
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Add random Rio messages periodically
  useEffect(() => {
    const addRandomRioMessage = () => {
      const randomMsg = rioRandomMessages[Math.floor(Math.random() * rioRandomMessages.length)]
      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, sender: "rio", text: randomMsg },
      ])
    }

    // Add a message every 20-30 seconds
    const intervalId = setInterval(addRandomRioMessage, Math.random() * 10000 + 20000)

    // Add first random message after 10 seconds
    const timeoutId = setTimeout(addRandomRioMessage, 10000)

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
    }
  }, [])

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: "user", text: inputValue }])
      setInputValue("")
      addToast("Message sent!", "success")

      setTimeout(() => {
        const contextualResponses = [
          // Motivational
          "That's the energy! Your future self will thank you 🙌",
          "You're crushing it! Keep this momentum going 🔥",
          "Respect the hustle! You're building real wealth 💰",
          // Spend awareness
          "I noticed your Zomato spend is up 23% this week. Want to save that ₹480 instead? 🍕→💰",
          "Your Uber rides cost ₹1,200 this week. That's 3 days closer to Goa if saved! 🚗",
          // Goal-based
          "You're 45% to your Goa Trip goal! Just ₹500 more this week gets you there faster 🏝️",
          "At this pace, you'll hit your Dream Ring goal in 180 days. Want to speed it up? 💍",
          // Playful roasts
          "Swiggy again? That's ₹380 your beach sunset could've used 🌅😅",
          "Coffee run #4 this week = ₹200. Your Emergency Fund is crying 😭☕",
          // Achievements
          "14-day streak! You're on fire 🔥 Only 16 days to Silver Badge!",
          "You just unlocked 'Gold Saver' badge! ⭐ Keep it up!",
        ]
        const randomResponse = contextualResponses[Math.floor(Math.random() * contextualResponses.length)]
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "rio",
            text: randomResponse,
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
      {/* Header */}
      <div className="px-4 pt-3 pb-2 shrink-0 border-b border-amber-200">
        <h1 className="text-2xl font-black text-stone-900">Chat with Rio</h1>
        <p className="text-xs text-stone-600 font-semibold mt-0.5">Your AI money bestie</p>
      </div>

      {/* Messages - This scrolls */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3 py-4 pb-2 min-h-0">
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
      <div className="px-4 pb-3 flex gap-2 overflow-x-auto scroll-hide">
        {["Goals", "Spending", "Invest", "Save More"].map((label, idx) => (
          <button
            key={idx}
            onClick={() => {
              const quickResponses: Record<string, string> = {
                Goals: "Show me my Goa Trip progress",
                Spending: "How much did I spend this week?",
                Invest: "Should I invest more in gold?",
                "Save More": "Help me save ₹1000 this week",
              }
              setMessages((prev) => [
                ...prev,
                { id: prev.length + 1, sender: "user", text: quickResponses[label] },
              ])
              setTimeout(() => {
                const quickAIResponses: Record<string, string> = {
                  Goals: "You're 45% to Goa! ₹55K saved. Just ₹200 more/day gets you there in 47 days! 🏝️",
                  Spending: "You spent ₹8,540 this week. Food took 42% (₹3,500). Let's cut that down? 🍕",
                  Invest: "Gold's up 1.8% today! Investing ₹500 now = ₹509 value. Want to do it? 💛",
                  "Save More": "Challenge accepted! Skip 2 coffee runs + 1 Swiggy = ₹1,000 saved. I'll track it! ☕🚫",
                }
                setMessages((prev) => [
                  ...prev,
                  { id: prev.length + 1, sender: "rio", text: quickAIResponses[label] },
                ])
              }, 800)
            }}
            className="px-4 py-2 bg-white rounded-full text-sm text-stone-900 whitespace-nowrap shadow-md hover:shadow-lg hover:bg-stone-50 transition-all active:scale-95 font-bold border-2 border-amber-100"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Input - Stays at bottom */}
      <div className="p-4 bg-white border-t-2 border-amber-100 shrink-0">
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
        .scroll-hide::-webkit-scrollbar {
          display: none;
        }
        .scroll-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}
