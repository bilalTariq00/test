import ChromeWindow from "./components/chrome-window"
import React from "react"
import "./App.css" // Import global CSS

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <ChromeWindow />
    </main>
  )
}
