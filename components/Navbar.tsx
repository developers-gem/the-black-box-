"use client";

import { Search, Bell, Menu, Mic } from "lucide-react";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full z-50 bg-[#0B0B0F] border-b border-white/10 px-4 md:px-7 py-4 flex items-center justify-between relative">

      {/* LEFT */}
      <div className="flex items-center gap-4 z-10">
        <Menu size={22} className="cursor-pointer" />

        <div className="hidden md:flex items-center flex-1 max-w-[600px] ml-20">
          {/* INPUT */}
          <div className="flex items-center flex-1 bg-[#121212] border border-white/10 rounded-l-full px-4 py-2">
            <input
              placeholder="Search"
              className="bg-transparent outline-none w-full text-sm text-white placeholder-gray-400"
            />
          </div>

          {/* SEARCH BUTTON */}
          <button className="bg-[#222] border border-white/10 border-l-0 px-4 py-2 rounded-r-full hover:bg-[#2a2a2a]">
            <Search size={18} />
          </button>

          {/* MIC */}
          <button className="ml-3 bg-[#181818] p-2 rounded-full hover:bg-[#2a2a2a]">
            <Mic size={18} />
          </button>

        </div>
      </div>

      {/* CENTERED TITLE */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden xl:flex items-center gap-2 whitespace-nowrap pointer-events-none">
        <span className="font-bold text-[30px] text-red-600">
          The Black Box
        </span>

        <span className="italic text-red-600 text-[20px]">
          Live Streaming Network
        </span>
      </div>

      {/* SEARCH */}


      {/* RIGHT */}
      <div className="flex items-center gap-5 z-10">

        <div className="hidden md:flex items-center gap-2 cursor-pointer hover:bg-[#1a1a1a] px-3 py-1.5 rounded-full transition">
          <span className="text-xl">＋</span>
          <span className="text-sm">Create</span>
        </div>

        <Bell
          size={20}
          className="cursor-pointer hover:text-white text-gray-300"
        />

        <div className="w-8 h-8 bg-gray-500 rounded-full cursor-pointer" />

      </div>
    </div>
  );
}