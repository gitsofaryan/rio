"use client"

import { useState, useEffect } from "react"
import { Sparkles, TrendingUp, Target, Zap } from "lucide-react"

interface RioLandingProps {
    onEnter: () => void
}

export default function RioLanding({ onEnter }: RioLandingProps) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    return (
        <div className="h-full w-full bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-32 right-16 w-40 h-40 bg-yellow-300/20 rounded-full blur-3xl animate-float-delayed"></div>
                <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-300/20 rounded-full blur-2xl animate-float-slow"></div>
            </div>

            {/* Content */}
            <div
                className={`relative z-10 flex flex-col items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
            >
                {/* Logo/Icon */}
                <div className="mb-6 relative">
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform">
                        <span className="text-5xl">💰</span>
                    </div>
                    <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-2 shadow-lg animate-bounce">
                        <Sparkles size={16} className="text-white" />
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-5xl font-black text-white mb-2 text-center tracking-tight">
                    Rio
                </h1>
                <p className="text-sm text-white/80 font-medium mb-3 text-center">
                    by Jar
                </p>
                <p className="text-xl text-white/95 font-bold mb-2 text-center max-w-xs">
                    Your AI Money Coach
                </p>
                <p className="text-base text-white/90 font-medium mb-8 text-center max-w-xs">
                    Save smarter. Spend wiser. Feel richer.
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2 justify-center mb-10 max-w-sm">
                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 flex items-center gap-2">
                        <Target size={14} className="text-white" />
                        <span className="text-sm font-bold text-white">Smart Goals</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 flex items-center gap-2">
                        <TrendingUp size={14} className="text-white" />
                        <span className="text-sm font-bold text-white">Auto-Save</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 flex items-center gap-2">
                        <Zap size={14} className="text-white" />
                        <span className="text-sm font-bold text-white">AI Insights</span>
                    </div>
                </div>

                {/* CTA Button */}
                <button
                    onClick={onEnter}
                    className="bg-white text-violet-600 px-10 py-4 rounded-2xl font-black text-lg shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group"
                >
                    <span>Start Saving</span>
                    <div className="transform group-hover:translate-x-1 transition-transform">
                        →
                    </div>
                </button>

                {/* Stats Preview */}
                <div className="mt-10 flex gap-6">
                    <div className="text-center">
                        <p className="text-3xl font-black text-white mb-1">14</p>
                        <p className="text-xs text-white/80 font-semibold uppercase tracking-wide">Day Streak</p>
                    </div>
                    <div className="w-px bg-white/30"></div>
                    <div className="text-center">
                        <p className="text-3xl font-black text-white mb-1">₹45K</p>
                        <p className="text-xs text-white/80 font-semibold uppercase tracking-wide">Saved</p>
                    </div>
                    <div className="w-px bg-white/30"></div>
                    <div className="text-center">
                        <p className="text-3xl font-black text-white mb-1">89</p>
                        <p className="text-xs text-white/80 font-semibold uppercase tracking-wide">Smart Score</p>
                    </div>
                </div>
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="text-sm text-white/70 font-medium">
                    Money that talks back. Save smart, spend wiser.
                </p>
            </div>

            <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }
        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(-15px);
          }
        }
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-15px) translateX(20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
      `}</style>
        </div>
    )
}
