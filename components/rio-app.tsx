"use client"

import { useState, useRef, useEffect } from "react"
import SaveTab from "./tabs/save-tab"
import ChatTab from "./tabs/chat-tab"
import InvestTab from "./tabs/invest-tab"
import SpendTab from "./tabs/spend-tab"
import ProfileTab from "./tabs/profile-tab"
import RioLanding from "./rio-landing"
import PrivacyShield from "./ui/privacy-shield"
import { FaChartLine, FaComments, FaDollarSign, FaChartPie, FaUserCircle } from "react-icons/fa"
import { Toast } from "./ui/toast"
import { AppTour } from "./ui/app-tour"

export default function RioApp() {
  const [showLanding, setShowLanding] = useState(true)
  const [showPrivacyShield, setShowPrivacyShield] = useState(false)
  const [activeTab, setActiveTab] = useState<"save" | "chat" | "invest" | "spend" | "profile">("save")
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: "success" | "info" | "warning" }>>([])
  const [showTour, setShowTour] = useState(true)
  const toastIdRef = useRef(1)

  const aiNotifications = [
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

  useEffect(() => {
    if (!showLanding && !showTour) {
      // Show random AI notification every 15-25 seconds
      const showRandomNotification = () => {
        const randomMsg = aiNotifications[Math.floor(Math.random() * aiNotifications.length)]
        addToast(randomMsg, "info")
      }

      const intervalId = setInterval(showRandomNotification, Math.random() * 10000 + 15000)

      // Show first notification after 5 seconds
      const timeoutId = setTimeout(showRandomNotification, 5000)

      return () => {
        clearInterval(intervalId)
        clearTimeout(timeoutId)
      }
    }
  }, [showLanding, showTour])

  const addToast = (message: string, type: "success" | "info" | "warning" = "info") => {
    const id = toastIdRef.current++
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  const tabs = [
    { id: "save" as const, icon: FaChartLine, label: "Save" },
    { id: "chat" as const, icon: FaComments, label: "Ask Rio" },
    { id: "invest" as const, icon: FaDollarSign, label: "Invest" },
    { id: "spend" as const, icon: FaChartPie, label: "Spend" },
    { id: "profile" as const, icon: FaUserCircle, label: "Profile" },
  ]

  // Handle SMS Permission Request
  const handleSMSPermission = () => {
    addToast("📱 SMS permissions granted! Rio is now tracking your spending.", "success")
    setShowPrivacyShield(false)
  }

  // Handle Account Aggregator Selection
  const handleAccountAggregator = () => {
    addToast("🏦 Redirecting to RBI-approved Account Aggregator...", "info")
    setTimeout(() => {
      addToast("✅ Account connected via Sahamati! Most secure method.", "success")
      setShowPrivacyShield(false)
    }, 2000)
  }

  // Handle Skip Privacy Shield
  const handleSkipPrivacyShield = () => {
    addToast("⏭️ You can connect SMS later from Profile settings", "info")
    setShowPrivacyShield(false)
  }

  // Show landing page first
  if (showLanding) {
    return <RioLanding onEnter={() => {
      setShowLanding(false)
      setShowPrivacyShield(true)
    }} />
  }

  // Show Privacy Shield screen after landing
  if (showPrivacyShield) {
    return (
      <PrivacyShield
        onContinue={handleSMSPermission}
        onAccountAggregator={handleAccountAggregator}
        onSkip={handleSkipPrivacyShield}
      />
    )
  }

  return (
    <div className="w-full h-full max-h-screen md:max-h-96 mx-auto bg-gradient-to-b from-stone-50 to-amber-50 flex flex-col relative font-sans overflow-hidden">
      {/* Tab Content */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0 pb-16 md:pb-0">
        {activeTab === "save" && <SaveTab addToast={addToast} />}
        {activeTab === "chat" && <ChatTab addToast={addToast} />}
        {activeTab === "invest" && <InvestTab addToast={addToast} />}
        {activeTab === "spend" && <SpendTab addToast={addToast} />}
        {activeTab === "profile" && <ProfileTab addToast={addToast} />}
      </div>

      {/* Bottom Navigation - Fixed on mobile, relative on desktop */}
      <nav className="fixed md:relative bottom-0 left-0 right-0 md:left-auto md:right-auto bg-white/95 backdrop-blur-md border-t border-stone-200 flex justify-around items-center px-1 py-2 shadow-2xl flex-shrink-0 z-40">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all duration-200 font-bold text-xs flex-1 ${activeTab === tab.id ? "bg-violet-100 shadow-md" : "hover:bg-stone-100"
                }`}
            >
              <Icon size={20} className={activeTab === tab.id ? "text-violet-700" : "text-stone-600"} />
              <span className={activeTab === tab.id ? "text-violet-700 text-xs" : "text-stone-600 text-xs"}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </nav>

      {/* Toast Container */}
      <div
        className={`fixed z-50 flex flex-col gap-2 pointer-events-none max-w-xs w-full px-4 ${activeTab === "chat"
          ? "top-16 right-2 md:right-4 left-auto transform-none"
          : "bottom-20 md:bottom-16 left-1/2 transform -translate-x-1/2"
          }`}
      >
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            position={activeTab === "chat" ? "top-right" : "bottom"}
          />
        ))}
      </div>

      {/* App Tour Modal */}
      {showTour && <AppTour onClose={() => setShowTour(false)} addToast={addToast} onTabChange={setActiveTab} />}
    </div>
  )
}
