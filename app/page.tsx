import RioApp from "@/components/rio-app"

export const metadata = {
  title: "Rio - Your AI Money Coach",
  description: "Money that talks back. Save smart, spend wiser, feel richer. India's emotionally intelligent AI for money wellness.",
}

export default function Home() {
  return (
    <main className="w-full h-screen md:h-auto md:min-h-screen md:flex md:items-center md:justify-center md:bg-gray-100 md:p-2">
      <div className="w-full h-full md:max-w-md md:h-96">
        <RioApp />
      </div>
    </main>
  )
}
