"use client"

import {
    FaTrophy, FaMedal, FaCrown, FaFire, FaStar, FaGem,
    FaUserCircle, FaChartLine, FaAward, FaGift, FaCalendarAlt, FaUsers,
    FaShieldAlt, FaEye, FaEyeSlash, FaTrash, FaDownload, FaUnlink, FaClock
} from "react-icons/fa"
import {
    GiTrophy, GiDiamondTrophy, GiRibbonMedal, GiLaurels
} from "react-icons/gi"
import { RiVipCrownFill } from "react-icons/ri"
import { HiSparkles } from "react-icons/hi"
import { MdTrendingUp } from "react-icons/md"
import { useState } from "react"

interface ProfileTabProps {
    addToast: (message: string, type: "success" | "info" | "warning") => void
}

interface LeaderboardEntry {
    name: string
    saved: number
    rank: number
    isYou?: boolean
}

interface Badge {
    name: string
    icon: string
    unlocked: boolean
    description: string
}

export default function ProfileTab({ addToast }: ProfileTabProps) {
    const [incognitoMode, setIncognitoMode] = useState(false)

    const leaderboard: LeaderboardEntry[] = [
        { name: "Aryan", saved: 48500, rank: 1 },
        { name: "You", saved: 45000, rank: 2, isYou: true },
        { name: "Priya", saved: 42300, rank: 3 },
        { name: "Rahul", saved: 38900, rank: 4 },
    ]

    const activityLog = [
        { time: "Today, 2:30 PM", bank: "HDFC Bank", amount: 500, type: "spent", category: "Food" },
        { time: "Today, 11:15 AM", bank: "Zomato", amount: 499, type: "spent", category: "Food" },
        { time: "Yesterday, 9:00 PM", bank: "Uber", amount: 285, type: "spent", category: "Travel" },
        { time: "Yesterday, 4:30 PM", bank: "PhonePe", amount: 500, type: "saved", category: "Auto-Save" },
    ]

    const badges: Badge[] = [
        { name: "No Spend Day", icon: "🪙", unlocked: true, description: "Completed 1 no-spend day" },
        { name: "7-Day Streak", icon: "🥈", unlocked: true, description: "Saved for 7 days straight" },
        { name: "30-Day Challenge", icon: "🏆", unlocked: false, description: "Save for 30 consecutive days" },
        { name: "Gold Saver", icon: "⭐", unlocked: false, description: "Reach ₹50,000 in savings" },
    ]

    const stats = [
        { label: "Total Saved", value: "₹45,000", icon: FaChartLine, color: "from-green-400 to-emerald-500" },
        { label: "Current Streak", value: "14 days", icon: FaFire, color: "from-orange-400 to-red-500" },
        { label: "Smart Score", value: "89/100", icon: MdTrendingUp, color: "from-purple-400 to-pink-500" },
        { label: "Member Since", value: "Aug 2024", icon: FaCalendarAlt, color: "from-blue-400 to-cyan-500" },
    ]

    return (
        <div className="h-full flex flex-col bg-gradient-to-br from-violet-50 via-pink-50 to-purple-50">
            {/* Header */}
            <div className="px-5 pt-4 pb-3 shrink-0 border-b-2 border-violet-200 bg-gradient-to-r from-violet-50 to-pink-50">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black text-violet-900 flex items-center gap-2">
                            <FaUserCircle className="text-violet-600" /> Profile
                        </h1>
                        <p className="text-xs text-violet-700 font-bold mt-1">Your legendary savings journey! 🌟</p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-100 px-3 py-1.5 rounded-full border-2 border-amber-300">
                        <RiVipCrownFill size={16} className="text-amber-600" />
                        <span className="text-xs font-black text-amber-900">VIP</span>
                    </div>
                </div>
            </div>

            {/* Profile Content - Scrollable */}
            <div className="flex-1 overflow-y-auto px-5 space-y-3 py-4 min-h-0">
                {/* User Info */}
                <div className="bg-gradient-to-br from-violet-200 to-purple-300 rounded-2xl p-4 shadow-md border border-violet-400">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-2xl font-black text-white">
                            R
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-violet-900">Rahul Kumar</h2>
                            <p className="text-xs text-violet-700 font-medium">@rahulk</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => addToast("Profile settings opened!", "info")}
                            className="flex-1 py-2 bg-white text-violet-900 rounded-xl font-bold text-xs hover:shadow-md active:scale-95 transition"
                        >
                            Edit Profile
                        </button>
                        <button
                            onClick={() => addToast("Settings opened!", "info")}
                            className="flex-1 py-2 bg-violet-900 text-white rounded-xl font-bold text-xs hover:shadow-md active:scale-95 transition"
                        >
                            Settings
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2">
                    {stats.map((stat, idx) => {
                        const Icon = stat.icon
                        return (
                            <div
                                key={idx}
                                className={`bg-gradient-to-br ${stat.color} rounded-xl p-3 shadow-md border border-white/30`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <Icon size={14} className="text-white" />
                                    <p className="text-xs text-white font-bold">{stat.label}</p>
                                </div>
                                <p className="text-lg font-black text-white">{stat.value}</p>
                            </div>
                        )
                    })}
                </div>

                {/* Badges */}
                <div className="bg-white rounded-2xl p-4 shadow-md border border-stone-200">
                    <div className="flex items-center gap-2 mb-3">
                        <FaAward size={18} className="text-amber-600" />
                        <p className="text-sm font-black text-stone-900">Achievements</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        {badges.map((badge, idx) => (
                            <div
                                key={idx}
                                className={`p-3 rounded-xl border-2 ${badge.unlocked
                                    ? "bg-gradient-to-br from-amber-100 to-yellow-100 border-amber-300"
                                    : "bg-stone-100 border-stone-300 opacity-50"
                                    }`}
                            >
                                <div className="text-2xl mb-1">{badge.icon}</div>
                                <p className="text-xs font-bold text-stone-900">{badge.name}</p>
                                <p className="text-xs text-stone-600 mt-0.5">{badge.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leaderboard */}
                <div className="bg-gradient-to-br from-violet-200 to-purple-300 rounded-2xl p-4 shadow-md border border-violet-400">
                    <div className="flex items-center gap-2 mb-3">
                        <FaTrophy size={18} className="text-violet-900" />
                        <p className="text-sm font-black text-violet-900">Savings Leaderboard</p>
                    </div>
                    <div className="space-y-2">
                        {leaderboard.map((entry) => (
                            <div
                                key={entry.rank}
                                className={`flex items-center justify-between p-2 rounded-xl ${entry.isYou
                                    ? "bg-white border-2 border-violet-500 shadow-sm"
                                    : "bg-white/50"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${entry.rank === 1
                                            ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white"
                                            : entry.rank === 2
                                                ? "bg-gradient-to-br from-gray-300 to-gray-400 text-white"
                                                : "bg-stone-200 text-stone-700"
                                            }`}
                                    >
                                        {entry.rank}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-bold ${entry.isYou ? "text-violet-900" : "text-stone-800"}`}>
                                            {entry.name}
                                            {entry.isYou && " 👈"}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-sm font-black text-stone-900">₹{entry.saved.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-violet-900 mt-3 text-center font-medium">
                        You're ₹3,500 behind Aryan! 💪 Save more to take #1
                    </p>
                </div>

                {/* Additional Stats */}
                <div className="bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl p-4 shadow-md border border-emerald-400">
                    <p className="text-xs text-emerald-900 font-bold mb-2">Monthly Progress</p>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-emerald-900 font-medium">Goals Achieved</span>
                            <span className="text-sm font-black text-emerald-900">3/5</span>
                        </div>
                        <div className="w-full bg-emerald-100 rounded-full h-2">
                            <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-2 rounded-full" style={{ width: "60%" }}></div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-emerald-900 font-medium">Spend Reduction</span>
                            <span className="text-sm font-black text-emerald-900">-18%</span>
                        </div>
                    </div>
                </div>

                {/* Rio Journal - AI Reflections */}
                <div className="bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-4 shadow-md border border-amber-300">
                    <p className="text-sm font-black text-amber-900 mb-2 flex items-center gap-1">
                        ✨ Rio's Journal
                    </p>
                    <div className="space-y-2">
                        <div className="bg-white/60 rounded-xl p-3">
                            <p className="text-xs text-stone-600 font-medium mb-1">This Week</p>
                            <p className="text-sm text-stone-900 font-bold">
                                You saved ₹3,200 this month! 🥳 That's 22% more than last month. Keep crushing it!
                            </p>
                        </div>
                        <div className="bg-white/60 rounded-xl p-3">
                            <p className="text-xs text-stone-600 font-medium mb-1">Smart Insight</p>
                            <p className="text-sm text-stone-900 font-bold">
                                You're doing better than 92% of users this week! 🏆
                            </p>
                        </div>
                        <div className="bg-white/60 rounded-xl p-3">
                            <p className="text-xs text-stone-600 font-medium mb-1">Rio's Tip</p>
                            <p className="text-sm text-stone-900 font-bold">
                                Skip 2 Swiggy orders this week = Goa Trip 3 days closer! 🌴
                            </p>
                        </div>
                    </div>
                </div>

                {/* Account Management */}
                <div className="bg-white rounded-2xl p-4 shadow-md border border-stone-200">
                    <p className="text-sm font-black text-stone-900 mb-3">Account Settings</p>
                    <div className="space-y-2">
                        <button
                            onClick={() => addToast("UPI account connected!", "success")}
                            className="w-full py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-200 rounded-xl text-indigo-900 font-bold text-xs hover:shadow-md active:scale-95 transition flex items-center justify-between px-3"
                        >
                            <span>🔗 Connect UPI Account</span>
                            <span className="text-green-600 text-xs">●</span>
                        </button>
                        <button
                            onClick={() => addToast("Bank account linked!", "success")}
                            className="w-full py-2.5 bg-gradient-to-r from-green-50 to-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-bold text-xs hover:shadow-md active:scale-95 transition flex items-center justify-between px-3"
                        >
                            <span>🏦 Link Bank Account</span>
                            <span className="text-gray-400 text-xs">○</span>
                        </button>
                        <button
                            onClick={() => addToast("Notifications configured!", "info")}
                            className="w-full py-2.5 bg-gradient-to-r from-purple-50 to-pink-50 border border-pink-200 rounded-xl text-pink-900 font-bold text-xs hover:shadow-md active:scale-95 transition flex items-center justify-between px-3"
                        >
                            <span>🔔 Notification Settings</span>
                        </button>
                    </div>
                    <p className="text-xs text-stone-500 mt-3 text-center">
                        🔒 100% secure. Rio never stores your data.
                    </p>
                </div>

                {/* Privacy & Data Section */}
                <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-stone-200">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                            <FaShieldAlt className="text-white" size={14} />
                        </div>
                        <h3 className="text-sm font-black text-stone-800 uppercase tracking-wide">Privacy & Data</h3>
                    </div>

                    {/* Activity Log */}
                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-bold text-stone-700">Activity Log</p>
                            <FaClock className="text-stone-400" size={12} />
                        </div>
                        <div className="bg-stone-50 rounded-xl p-3 space-y-2 max-h-40 overflow-y-auto">
                            {activityLog.map((log, idx) => (
                                <div key={idx} className="flex items-start justify-between text-xs">
                                    <div className="flex-1">
                                        <p className="text-stone-500 font-medium">{log.time}</p>
                                        <p className="font-bold text-stone-900">
                                            {log.bank} - ₹{log.amount} {log.type}
                                            <span className="text-stone-500 ml-1">({log.category})</span>
                                        </p>
                                    </div>
                                    <span className={`text-xs font-bold ${log.type === 'saved' ? 'text-green-600' : 'text-orange-600'
                                        }`}>
                                        {log.type === 'saved' ? '✓' : '📱'}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-stone-500 mt-2 italic">See exactly what Rio reads - we ignore personal texts</p>
                    </div>

                    {/* Incognito Mode */}
                    <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl border border-purple-200">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                {incognitoMode ? <FaEyeSlash className="text-purple-600" size={16} /> : <FaEye className="text-purple-600" size={16} />}
                                <p className="text-sm font-black text-purple-900">Incognito Mode</p>
                            </div>
                            <button
                                onClick={() => {
                                    setIncognitoMode(!incognitoMode)
                                    addToast(
                                        incognitoMode ? "Tracking resumed! Rio is back 👁️" : "Incognito ON! Rio won't read SMS 🕶️",
                                        incognitoMode ? "success" : "warning"
                                    )
                                }}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${incognitoMode ? 'bg-purple-600' : 'bg-stone-300'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${incognitoMode ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                        <p className="text-xs text-purple-700 font-medium">
                            {incognitoMode
                                ? "📵 SMS tracking paused. Rio is sleeping until you turn this off."
                                : "👁️ Rio is actively reading bank SMS to track your spending."
                            }
                        </p>
                    </div>

                    {/* Data Controls */}
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-stone-700 mb-2">Data Controls</p>
                        <button
                            onClick={() => addToast("Exporting your data as JSON... 📥", "info")}
                            className="w-full py-2 px-3 bg-blue-50 text-blue-900 rounded-lg font-bold text-xs hover:bg-blue-100 active:scale-95 transition flex items-center justify-center gap-2 border border-blue-200"
                        >
                            <FaDownload size={12} /> Export My Data (JSON)
                        </button>
                        <button
                            onClick={() => addToast("SMS access disconnected 🔌", "warning")}
                            className="w-full py-2 px-3 bg-orange-50 text-orange-900 rounded-lg font-bold text-xs hover:bg-orange-100 active:scale-95 transition flex items-center justify-center gap-2 border border-orange-200"
                        >
                            <FaUnlink size={12} /> Disconnect SMS Access
                        </button>
                        <button
                            onClick={() => addToast("All data will be permanently deleted ⚠️", "warning")}
                            className="w-full py-2 px-3 bg-red-50 text-red-900 rounded-lg font-bold text-xs hover:bg-red-100 active:scale-95 transition flex items-center justify-center gap-2 border border-red-200"
                        >
                            <FaTrash size={12} /> Delete All Data
                        </button>
                    </div>
                </div>

                {/* Refer & Earn Section */}
                <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-2xl p-5 shadow-lg border border-violet-400 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <p className="text-lg font-black text-white flex items-center gap-2">
                                    🎁 Refer & Earn
                                </p>
                                <p className="text-xs text-violet-100 font-medium mt-1">
                                    Unlimited rewards. No limits! 🚀
                                </p>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/30">
                                <p className="text-xs text-white/80 font-medium">You've earned</p>
                                <p className="text-xl font-black text-white">₹400</p>
                            </div>
                        </div>

                        {/* How it works */}
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-3 border border-white/20">
                            <p className="text-xs font-bold text-white mb-3">How it works:</p>
                            <div className="space-y-2">
                                <div className="flex items-start gap-2">
                                    <span className="text-white/90 text-base">1️⃣</span>
                                    <p className="text-xs text-white/90 font-medium">
                                        Share your code with friends
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-white/90 text-base">2️⃣</span>
                                    <p className="text-xs text-white/90 font-medium">
                                        They get <span className="font-black text-yellow-300">₹50 bonus</span> on signup
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-white/90 text-base">3️⃣</span>
                                    <p className="text-xs text-white/90 font-medium">
                                        You get <span className="font-black text-yellow-300">₹100 cashback</span> when they complete first goal 🎯
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Referral Code */}
                        <div className="bg-white rounded-xl p-3 mb-3 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-stone-600 font-medium mb-1">Your Referral Code</p>
                                <p className="text-2xl font-black text-violet-600 tracking-wider">RAHUL100</p>
                            </div>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText("RAHUL100")
                                    addToast("Code copied! Share with friends 🎉", "success")
                                }}
                                className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:shadow-md active:scale-95 transition"
                            >
                                📋 Copy
                            </button>
                        </div>

                        {/* Referral Stats */}
                        <div className="grid grid-cols-3 gap-2 mb-3">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20 text-center">
                                <p className="text-2xl font-black text-white">4</p>
                                <p className="text-[10px] text-white/80 font-medium mt-1">Friends Joined</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20 text-center">
                                <p className="text-2xl font-black text-yellow-300">₹400</p>
                                <p className="text-[10px] text-white/80 font-medium mt-1">Total Earned</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20 text-center">
                                <p className="text-2xl font-black text-green-300">₹200</p>
                                <p className="text-[10px] text-white/80 font-medium mt-1">Pending</p>
                            </div>
                        </div>

                        {/* Share Buttons */}
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => addToast("Opening WhatsApp...", "info")}
                                className="bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg font-bold text-xs active:scale-95 transition flex items-center justify-center gap-1"
                            >
                                <span>💬</span> WhatsApp
                            </button>
                            <button
                                onClick={() => addToast("Share link copied!", "success")}
                                className="bg-white hover:bg-gray-50 text-violet-600 py-2.5 rounded-lg font-bold text-xs active:scale-95 transition flex items-center justify-center gap-1"
                            >
                                <span>🔗</span> Share Link
                            </button>
                        </div>

                        {/* Bonus Incentive */}
                        <div className="mt-3 bg-yellow-300/20 backdrop-blur-sm rounded-lg p-2 border border-yellow-300/30">
                            <p className="text-xs text-yellow-100 font-bold text-center">
                                🎊 Refer 10 friends → Get <span className="text-yellow-300">₹1,000 bonus!</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Help & Support */}
                <div className="pb-2">
                    <div className="flex gap-2">
                        <button
                            onClick={() => addToast("Help center opened!", "info")}
                            className="flex-1 py-2 bg-stone-100 text-stone-700 rounded-xl font-bold text-xs hover:bg-stone-200 active:scale-95 transition"
                        >
                            Help & Support
                        </button>
                        <button
                            onClick={() => addToast("Logging out...", "info")}
                            className="flex-1 py-2 bg-red-100 text-red-700 rounded-xl font-bold text-xs hover:bg-red-200 active:scale-95 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
