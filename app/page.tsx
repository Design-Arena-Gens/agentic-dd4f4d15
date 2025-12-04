'use client'

import { useState } from 'react'
import VoiceInterface from './components/VoiceInterface'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              AI Receptionist Agent
            </h1>
            <p className="text-gray-600">
              Professional appointment scheduling and client support with voice interaction
            </p>
          </header>

          <VoiceInterface />

          <footer className="mt-12 text-center text-sm text-gray-500">
            <p>Available 24/7 • Voice-enabled • Secure & Professional</p>
          </footer>
        </div>
      </div>
    </main>
  )
}
