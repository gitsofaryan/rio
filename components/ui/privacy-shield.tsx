"use client"

import { FaShieldAlt, FaMobileAlt, FaLock, FaCheckCircle } from "react-icons/fa"
import { MdSecurity } from "react-icons/md"

interface PrivacyShieldProps {
    onContinue: () => void
    onAccountAggregator?: () => void
    onSkip?: () => void
}

export default function PrivacyShield({ onContinue, onAccountAggregator, onSkip }: PrivacyShieldProps) {
    return (
        <div className="h-full w-full bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-500 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-32 right-16 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-150"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center max-w-md w-full">
                {/* Shield Icon - Smaller */}
                <div className="mb-3 relative">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                        <FaShieldAlt className="text-emerald-600" size={32} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full p-1.5 shadow-lg">
                        <FaMobileAlt className="text-white" size={12} />
                    </div>
                </div>

                {/* Headline - Smaller */}
                <h1 className="text-xl font-black text-white mb-1 text-center">
                    Your Data Stays on Your Phone
                </h1>
                <p className="text-white/90 text-xs font-medium mb-4 text-center">
                    Privacy is not negotiable 🛡️
                </p>

                {/* Privacy Points - Compact */}
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-xl mb-3 w-full">
                    <div className="space-y-2">
                        {/* Point 1 */}
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shrink-0">
                                <FaMobileAlt className="text-white" size={12} />
                            </div>
                            <p className="text-xs text-stone-900 font-bold">Local Processing <span className="text-stone-600 font-medium">• SMS scanned on device</span></p>
                        </div>

                        {/* Point 2 */}
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shrink-0">
                                <FaCheckCircle className="text-white" size={12} />
                            </div>
                            <p className="text-xs text-stone-900 font-bold">Bank Alerts Only <span className="text-stone-600 font-medium">• Ignores personal texts</span></p>
                        </div>

                        {/* Point 3 */}
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center shrink-0">
                                <FaLock className="text-white" size={12} />
                            </div>
                            <p className="text-xs text-stone-900 font-bold">256-bit Encryption <span className="text-stone-600 font-medium">• Bank-grade security</span></p>
                        </div>

                        {/* Point 4 */}
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shrink-0">
                                <MdSecurity className="text-white" size={14} />
                            </div>
                            <p className="text-xs text-stone-900 font-bold">Full Control <span className="text-stone-600 font-medium">• Delete data anytime</span></p>
                        </div>
                    </div>
                </div>

                {/* Connection Options - Compact */}
                <div className="w-full space-y-2 mb-3">
                    {/* Option A: SMS (Primary) */}
                    <button
                        onClick={onContinue}
                        className="w-full py-3 px-4 bg-white text-emerald-900 rounded-xl font-black text-xs hover:shadow-xl active:scale-95 transition border-2 border-emerald-300"
                    >
                        <div className="flex items-center justify-between">
                            <div className="text-left">
                                <p className="text-sm font-black">Auto-Track via SMS</p>
                                <p className="text-xs font-medium text-stone-600">Fastest • Ready in 5s</p>
                            </div>
                            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 text-white text-xs font-black px-2 py-1 rounded-full">
                                POPULAR
                            </div>
                        </div>
                    </button>

                    {/* Option B: Account Aggregator (Alternative) */}
                    <button
                        onClick={onAccountAggregator || onContinue}
                        className="w-full py-3 px-4 bg-white/80 text-stone-700 rounded-xl font-bold text-xs hover:bg-white hover:shadow-lg active:scale-95 transition border-2 border-stone-300"
                    >
                        <div className="flex items-center justify-between">
                            <div className="text-left">
                                <p className="text-xs font-black text-stone-900">Account Aggregator</p>
                                <p className="text-xs font-medium text-stone-600">RBI Regulated</p>
                            </div>
                            <div className="flex items-center gap-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-900 text-xs font-black px-2 py-1 rounded-full border border-blue-300">
                                <FaShieldAlt size={8} />
                                <span>RBI</span>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Skip Button */}
                {onSkip && (
                    <button
                        onClick={onSkip}
                        className="w-full py-2.5 px-4 bg-white/20 backdrop-blur-sm text-white rounded-xl font-bold text-xs hover:bg-white/30 active:scale-95 transition border border-white/40 mb-3"
                    >
                        Skip for Now →
                    </button>
                )}

                {/* Footer Note - Smaller */}
                <p className="text-xs text-white/70 text-center font-medium">
                    By continuing, you agree to Rio's{" "}
                    <span className="underline font-bold cursor-pointer">Privacy Policy</span>
                </p>
            </div>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .delay-150 {
          animation-delay: 0.15s;
        }
      `}</style>
        </div>
    )
}
