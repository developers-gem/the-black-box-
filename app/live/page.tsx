"use client";

import LayoutWrapper from "@/components/LayoutWrapper";

export default function LivePage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <LayoutWrapper>
    <div className="pt-0 px-1">
  
        {/* Banner */}
        <div className="w-full bg-gradient-to-r from-[#151520] to-[#1f1f2b] rounded-xl p-6 mb-6 flex items-center justify-between">
          
          {/* Left Side - Moniker / Banner Name */}
          <div>
            <p className="text-sm uppercase tracking-[4px] text-gray-400">
              Live Network
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">
              LIVE STREAMING
            </h1>
          </div>

          {/* Right Side - WORLD-WIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              WORLD-WIDE
            </h2>
          </div>
        </div>

        <div className="flex">
          {/* LEFT - VIDEO */}
          <div className="flex-1 p-6 pt-0">
            <div className="w-full h-[60vh] bg-black rounded-lg flex items-center justify-center">
              <p className="text-gray-400">🎥 Live Stream Video</p>
            </div>

            <h1 className="text-xl font-semibold mt-4">
              Live Concert Night
            </h1>

            <p className="text-gray-400 text-sm">
              Music Live • 12K watching
            </p>
          </div>

          {/* RIGHT - CHAT */}
          <div className="w-[350px] border-l border-white/10 flex flex-col">
            <div className="p-4 border-b border-white/10 font-semibold">
              Live Chat
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              <p>
                <span className="text-blue-400">User1:</span> This is amazing 🔥
              </p>
              <p>
                <span className="text-green-400">User2:</span> Love this stream
              </p>
              <p>
                <span className="text-yellow-400">User3:</span> Wow 🔴
              </p>
            </div>

            <div className="p-3 border-t border-white/10">
              <input
                placeholder="Send a message..."
                className="w-full bg-[#1a1a1a] px-3 py-2 rounded-md outline-none text-sm"
              />
            </div>
          </div>
        </div>
</div>
      </LayoutWrapper>
      
    </div>
  );
}