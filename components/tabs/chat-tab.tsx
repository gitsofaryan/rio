"use client"

import { useState, useRef, useEffect } from "react"
import { FaPaperPlane, FaBell } from "react-icons/fa"

interface Message {
  id: number
  sender: "rio" | "user"
  text: string
}

interface ChatTabProps {
  addToast: (message: string, type: "success" | "info" | "warning") => void
}

export default function ChatTab({ addToast }: ChatTabProps) {
  // Mock conversation data that will appear one by one
  const mockConversation: Message[] = [
    { id: 1, sender: "user", text: "Hey Rio, how's my money looking like? 💰" },
    { id: 2, sender: "rio", text: "Like you've finally got your life together 😌" },
    { id: 3, sender: "rio", text: "No 2am takeout is unlike you? 🤔" },
    { id: 4, sender: "user", text: "I'm in my redemption arc 💪" },
    { id: 5, sender: "rio", text: "Here for it 👏" },
    { id: 6, sender: "rio", text: "While we're at it..." },
    { id: 7, sender: "rio", text: "Can I move the ₹499 you didn't blow on pizza into your savings? 🍕➡️💰" },
    { id: 8, sender: "rio", text: "Your Amazon addiction is showing 📦" },
    { id: 9, sender: "rio", text: "₹2,850 on Amazon this month! That's like 6 months of Spotify Premium you know? 🎵" },
    { id: 10, sender: "rio", text: "Zomato called. They want their money back 🍔" },
    { id: 11, sender: "rio", text: "₹1,680 on food delivery this week = Your Goa trip is crying 😭" },
    { id: 12, sender: "rio", text: "Uber: ₹1,200 | Walking: Free | Hotel in Goa: 3 nights 🏖️" },
    { id: 13, sender: "rio", text: "Just saying... those cab rides could've been beach days 🌊" },
  ]

  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [notificationCount, setNotificationCount] = useState(5)
  const [currentMockIndex, setCurrentMockIndex] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const rioRecommendations = [
    "💡 That ₹499 pizza? Your Goa fund felt that 🏝️💔",
    "🎯 You've ordered Zomato 12 times this month. Domino's should sponsor you at this point 🍕",
    "☕ Starbucks Gold member? More like Starbucks BROKE member ☕💸",
    "🚗 ₹1,200 on Uber this week = You could've bought 4 days of auto-invest in gold ✨",
    "💰 Amazon cart: ₹4,500 | Things you actually needed: ₹0 📦😅",
    "🍕 Fun fact: You've spent more on pizza than your parents spend on vegetables 🥦",
    "📺 Netflix, Prime, Spotify, Hotstar... You're basically funding every CEO's yacht ⛵",
    "💡 That ₹649 Netflix subscription? You watched 2 shows. That's ₹324 per show 🤡",
    "🎉 You saved ₹0 on impulse buys yesterday! Wait, that's because you bought everything 😂",
    "⚡ Swiggy at 2am again? Your future self is judging you HARD 👀",
    "🏆 Achievement unlocked: Spent more on cabs than your monthly gym membership you never use 💪❌",
    "🚨 Breaking news: Your wallet filed a missing person report 👛",
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Automatically add mock messages one by one
  useEffect(() => {
    if (currentMockIndex < mockConversation.length) {
      const timer = setTimeout(() => {
        setMessages(prev => [...prev, mockConversation[currentMockIndex]])
        setCurrentMockIndex(prev => prev + 1)
      }, 1500) // Add new message every 1.5 seconds

      return () => clearTimeout(timer)
    }
  }, [currentMockIndex, mockConversation])

  // Show toast-only recommendations periodically
  useEffect(() => {
    const showRecommendationToast = () => {
      const randomRec = rioRecommendations[Math.floor(Math.random() * rioRecommendations.length)]
      addToast(randomRec, "info")
      setNotificationCount((prev) => prev + 1)
    }

    // Show a toast every 20-30 seconds
    const intervalId = setInterval(showRecommendationToast, Math.random() * 10000 + 20000)

    // Show first toast after 10 seconds
    const timeoutId = setTimeout(showRecommendationToast, 10000)

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
    }
  }, [addToast, rioRecommendations])

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: "user", text: inputValue }])
      setInputValue("")
      addToast("Message sent!", "success")

      setTimeout(() => {
        const contextualResponses = [
          // Spend tracking - Amazon
          "🛍️ Whoa! I see Amazon charged you ₹899 just now. iPhone case? Really? That's 18 days of gold savings! 📦",
          "📦 Amazon delivery #3 this week detected! Your doorbell is getting a workout. Total damage: ₹2,847 💸",
          "🤑 Amazon Prime Day flashback: You spent ₹4,299. Remember 'just browsing'? Yeah, that was a lie 😏",
          
          // Spend tracking - Zomato/Swiggy
          "🍕 Zomato order incoming! Pizza AGAIN? That's ₹499 your beach fund could've used! 🏖️",
          "🍔 Swiggy Pro membership paying off... for Swiggy! 12 orders this month = ₹3,588. Your kitchen: 😢",
          "🥘 Late night Zomato at 11:47 PM? Bold move. That biryani costs more than your willpower 😏",
          "☕ Starbucks order detected: ₹385 for coffee. That's 7.7 days of gold. But caffeine > savings, right? ☕💰",
          
          // Spend tracking - Cabs
          "🚗 Uber ride: ₹285 for 6.2km. Walking is free AND you'd hit 10k steps! Just saying... 🚶‍♂️",
          "🚕 Ola Premium? Fancy! ₹450 to avoid the metro. Your Goa fund is judging you 👀",
          "🛺 8 Uber rides this week = ₹1,185! That's basically a flight to Goa. Priorities? 🤔",
          
          // Motivational roasts
          "That's the spirit! Your future self is doing a happy dance right now 💃",
          "Love the energy! You're 3 smart decisions away from being Rich Rio's friend 💰",
          "YES! This is the character development we needed! 🎉",
          
          // Goal-based motivation
          "You're 45% to Goa Trip! Skip 2 Zomato orders = 5 days closer to beach mode 🏝️",
          "Dream Ring fund: ₹35,000/₹120,000. At ₹250/day, you're 340 days away. Let's speed this up! 💍",
          "Emergency Fund looking thicc at ₹78,000! Almost 40% there! 💪",
          
          // Achievements & streaks
          "14-day streak! You're literally unstoppable! 16 more days = Silver Badge unlock! 🏆",
          "Achievement unlocked: 'Weekend Warrior' - You didn't impulse shop on Saturday! 🎉",
          "You just hit ₹50k total savings! That's officially adulting! 🎊",
          
          // Playful category tracking
          "📊 Your spending by vibe:\n• Food: 42% (pizza addiction confirmed)\n• Shopping: 28% (Amazon has you hostage)\n• Transport: 18% (uber dependency issues)\n• Entertainment: 12% (Netflix won) 😅",
          
          // Savings opportunities
          "💡 Savage savings tip: Cancel gym membership (₹1,299). You haven't been there in 43 days. Just run from your problems like normal people! 🏃",
          "🎯 Quick win: Switch Airtel plan from ₹799→₹399. You don't need 2GB/day for scrolling memes. Save ₹4,800/year! 📱",
          "⚡ Auto-saved ₹500 to Emergency Fund while you were sleeping. You're welcome, sleeping beauty! 😴💰",
          
          // Subscriptions roast
          "Netflix + Prime + Hotstar + Spotify = ₹1,497/month. Pick TWO max. You can't watch 4 screens at once! 📺",
          "SonyLIV: ₹499/month, 0 hours watched this month. Cancel it! This isn't charity! 😤",
          
          // Market insights
          "💰 Gold up 2.3% today! Perfect time to convert that ₹500 into 0.12g gold. Strike while hot! 📈",
          "₿ Bitcoin dipped! Not saying you should buy, but... your friend who did is crying less than you 😬",
          
          // Weekend spending alerts
          "Weekend damage: ₹4,850 in 2 days. That's 94% of your weekly budget! WHAT. HAPPENED?! 😱",
          "Sunday funday turned into Sunday spendday! ₹2,400 gone. Monday you is gonna be mad 😬",
          
          // Credit card warnings
          "💳 Credit card bill preview: ₹16,290 due in 5 days. Time to panic? Yes. Time to budget? ALSO YES! 😰",
          "Your credit card called. It's tired. Give it a break this weekend 💳😓",
        ]
        const randomResponse = contextualResponses[Math.floor(Math.random() * contextualResponses.length)]
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-stone-900">Chat with Rio</h1>
            <p className="text-xs text-stone-600 font-semibold mt-0.5">Your AI money bestie</p>
          </div>
          <button
            onClick={() => {
              addToast("💡 Check your recommendations for smart money tips!", "info")
              setNotificationCount(0)
            }}
            className="relative hover:scale-110 active:scale-95 transition-transform"
          >
            <FaBell size={22} className="text-violet-600" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </button>
        </div>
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
        {["Analysis", "Goals", "Spending", "Invest", "Save More"].map((label, idx) => (
          <button
            key={idx}
            onClick={() => {
              const quickResponses: Record<string, string> = {
                Analysis: "Show me my complete analysis",
                Goals: "Show me my Goa Trip progress",
                Spending: "How much did I spend this week?",
                Invest: "Should I invest more in gold?",
                "Save More": "Help me save ₹1000 this week",
              }
              setMessages((prev) => [
                ...prev,
                { id: prev.length + 1, sender: "user", text: quickResponses[label] },
              ])

              if (label === "Analysis") {
                // Sequential analysis messages with animation
                const analysisMessages = [
                  "🔍 Analyzing your money... Give me 2 seconds!",
                  "💸 Daily Kharch: ₹486/day\n\nWeekdays: ₹420 👍\nWeekends: ₹685 😅 (you love Saturdays!)\n\nThat's like 42 pizzas a month! 🍕",
                  "🍕 Where Money Goes:\n\n1. Food: ₹3,500 (42%)\n   - Swiggy: ₹2,100 😋\n   - Cafes: ₹900 ☕\n   - Groceries: ₹500\n\n2. Travel: ₹1,200 (14%)\n   - Uber: ₹1,200 🚗\n\n3. Fun: ₹800 (10%)\n   - Movies: ₹500 🎬\n   - Games: ₹300 🎮",
                  "💰 Savings Report:\n\nYou saved ₹2,450 this week! 🎉\nLast month: ₹9,800\n\nStreak: 14 days 🔥\nRecord: 16 days (you're SO close!)",
                  "🎯 Your Dreams:\n\n1. Goa Trip (₹1.2L)\n   Progress: 45% (₹55K saved)\n   Days left: 47 at current pace\n\n2. Dream Ring (₹45K)\n   Progress: 22% (₹10K saved)\n   Days left: 180\n\n3. Emergency Fund (₹50K)\n   Progress: 18% (₹9K saved)",
                  "💡 Quick Wins:\n\n1. Skip 1 Swiggy = ₹300 → Ring\n2. Cancel SonyLIV = ₹499 saved (unused 23 days!)\n3. Walk instead of Uber sometimes = ₹200/week\n4. Make coffee at home = ₹150/week\n\nTotal savings possible: ₹1,149/week! 🚀",
                  "🚀 SUPERPOWER PLAN:\n\nIf you save ₹550/day instead of ₹350:\n\n• Goa Trip: 42 days earlier! 🏝️\n• Dream Ring: 120 days earlier! 💍\n• Emergency Fund: Done in 90 days! 💪\n\nType 'Yes' and I'll remind you daily! 💯",
                ]

                analysisMessages.forEach((msg, index) => {
                  setTimeout(() => {
                    setMessages((prev) => [
                      ...prev,
                      { id: Date.now() + index, sender: "rio", text: msg },
                    ])
                  }, (index + 1) * 1200) // 1.2 seconds between each message
                })
              } else {
                // Single response for other buttons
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
              }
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
            <FaPaperPlane size={20} />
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
