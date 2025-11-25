import React from 'react'
import { Bell, User, LayoutDashboard, Settings, Upload } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-900 via-purple-800 to-purple-900 text-white">
        {/* Sidebar */}
        <aside className="w-64 p-6 bg-gradient-to-b from-blue-800 to-purple-900 hidden md:block">
        <div className="text-2xl font-bold mb-12 flex items-center gap-2">
        <span className="text-pink-400">∞</span> Visual Intelligence
        </div>
        <nav className="flex flex-col gap-6">
        <a className="flex items-center gap-3 text-white/80 hover:text-white cursor-pointer">
        <span><LayoutDashboard className="w-6 h-6 cursor-pointer hover:text-white" /></span> Dashboard
        </a>
        <a className="flex items-center gap-3 text-white/80 hover:text-white cursor-pointer">
        <span><Upload className="w-6 h-6 cursor-pointer hover:text-white" /></span> Upload
        </a>
        <a className="flex items-center gap-3 text-white/80 hover:text-white cursor-pointer">
        <span><Settings className="w-6 h-6 cursor-pointer hover:text-white" /></span> Settings
        </a>
        </nav>
        </aside>


        {/* Main Content */}
        <main className="flex-1 p-10 relative">
        {/* Top Right Icons */}
        <div className="absolute top-8 right-10 flex items-center gap-6 text-white/80">
        <Bell className="w-6 h-6 cursor-pointer hover:text-white" />
        <User className="w-6 h-6 cursor-pointer hover:text-white" />
        </div>


        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-2">AI Analyzing Intelligence</h1>
        <div className="w-32 h-1 bg-white/40 mx-auto mb-10"></div>


        {/* Upload Card */}
        <div className="bg-white/10 p-10 rounded-3xl max-w-3xl mx-auto backdrop-blur-md shadow-xl">
        <h2 className="text-center text-xl font-semibold mb-6">Upload Product Assets</h2>


        {/* Upload Area */}
        <div className="border-2 border-dashed border-white/30 rounded-2xl p-16 text-center">
        <div className="flex items-center justify-center mb-4">
          <Upload className="w-16 h-16 text-white/80 hover:text-white"/>
        </div>
        <p className="text-white/80 mb-2">Drop files here or click to browse</p>
        <p className="text-white/40 text-sm">Supports: Images (JPG, PNG), Videos (MP4), PDF</p>
        </div>


        {/* Button */}
        <button className="mt-10 w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 transition font-medium">
        Continue to Configuration
        </button>
        </div>
        </main>
    </div>
  )
}

export default Home
