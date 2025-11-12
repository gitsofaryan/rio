import RioApp from "@/components/rio-app"

export const metadata = {
  title: "Rio - Your AI Money Coach",
  description: "India's emotionally intelligent AI for money wellness",
}

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-2">
      <div className="w-full max-w-md h-screen max-h-screen md:max-h-96">
        <RioApp />
      </div>
    </main>
  )
}
