import { Check, AlertCircle, Info } from "lucide-react"

interface ToastProps {
  message: string
  type: "success" | "info" | "warning"
  position?: "bottom" | "top-right"
}

export function Toast({ message, type, position = "bottom" }: ToastProps) {
  const bgColors = {
    success: "bg-green-100 border-green-300",
    info: "bg-blue-100 border-blue-300",
    warning: "bg-yellow-100 border-yellow-300",
  }

  const textColors = {
    success: "text-green-900",
    info: "text-blue-900",
    warning: "text-yellow-900",
  }

  const icons = {
    success: <Check size={16} />,
    info: <Info size={16} />,
    warning: <AlertCircle size={16} />,
  }

  const animationClass = position === "top-right"
    ? "animate-in slide-in-from-right-2 fade-in duration-300"
    : "animate-in slide-in-from-bottom-2 fade-in duration-300"

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${bgColors[type]} shadow-lg pointer-events-auto ${animationClass} text-sm`}
    >
      <div className={textColors[type]}>{icons[type]}</div>
      <p className={`font-bold ${textColors[type]}`}>{message}</p>
    </div>
  )
}
