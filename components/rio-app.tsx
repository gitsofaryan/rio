"use client"

import { useState, useRef } from "react"
import SaveTab from "./tabs/save-tab"
import ChatTab from "./tabs/chat-tab"
import InvestTab from "./tabs/invest-tab"
import SpendTab from "./tabs/spend-tab"
import { Home, MessageCircle, TrendingUp, PieChart } from "lucide-react"
import { Toast } from "./ui/toast"
import { AppTour } from "./ui/app-tour"

export default function RioApp() {
  const [activeTab, setActiveTab] = useState<"save" | "chat" | "invest" | "spend">("save")
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: "success" | "info" | "warning" }>>([])
  const [showTour, setShowTour] = useState(true)
  const toastIdRef = useRef(1)

  const addToast = (message: string, type: "success" | "info" | "warning" = "info") => {
    const id = toastIdRef.current++
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  const tabs = [
    { id: "save" as const, icon: Home, label: "Goals" },
    { id: "chat" as const, icon: MessageCircle, label: "Chat" },
    { id: "invest" as const, icon: TrendingUp, label: "Invest" },
    { id: "spend" as const, icon: PieChart, label: "Spend" },
  ]

  return (
    <div className="w-full max-w-md mx-auto bg-gradient-to-b from-stone-50 to-amber-50 h-screen flex flex-col relative font-sans overflow-hidden">
      {/* Tab Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === "save" && <SaveTab addToast={addToast} />}
        {activeTab === "chat" && <ChatTab addToast={addToast} />}
        {activeTab === "invest" && <InvestTab addToast={addToast} />}
        {activeTab === "spend" && <SpendTab addToast={addToast} />}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-t border-stone-200 flex justify-around items-center px-1 py-2 shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all duration-200 font-bold text-xs flex-1 ${
                activeTab === tab.id ? "bg-violet-100 shadow-md" : "hover:bg-stone-100"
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
      <div className="fixed bottom-16 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none max-w-xs w-full px-4">
        {toasts.map((toast) => (
          <Toast key={toast.id} message={toast.message} type={toast.type} />
        ))}
      </div>

      {/* App Tour Modal */}
      {showTour && <AppTour onClose={() => setShowTour(false)} addToast={addToast} />}
    </div>
  )
}
