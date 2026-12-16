"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  Bell,
  Menu,
  Mic,
  X,
  Upload,
  Radio,
  Podcast,
  CalendarDays,
  Clapperboard,
  LayoutDashboard,
  BarChart3,
  DollarSign,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const createRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        createRef.current &&
        !createRef.current.contains(target)
      ) {
        setShowCreateMenu(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(target)
      ) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);


  const createItems = [
    { label: "Upload Video", icon: Upload },
    { label: "Start Live Stream", icon: Radio },
    { label: "Create Podcast", icon: Podcast },
    { label: "Schedule Event", icon: CalendarDays },
    { label: "Upload Shorts", icon: Clapperboard },
  ];

  const profileItems = [
    { label: "My Channel", icon: LayoutDashboard },
    { label: "Creator Studio", icon: LayoutDashboard },
    { label: "Analytics", icon: BarChart3 },
    { label: "Earnings", icon: DollarSign },
    { label: "Subscription Plans", icon: CreditCard },
    { label: "Settings", icon: Settings },
    { label: "Logout", icon: LogOut },
  ];

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 w-full z-50 bg-[#0B0B0F] border-b border-white/10 px-4 md:px-7 py-4 flex items-center justify-between relative">

        {/* LEFT */}
        <div className="flex items-center gap-4 z-10">
          <Menu
            size={22}
            className="cursor-pointer"
            onClick={() => setSidebarOpen(true)}
          />

          <div className="hidden md:flex items-center flex-1 max-w-[600px] ml-20">
            <div className="flex items-center flex-1 bg-[#121212] border border-white/10 rounded-l-full px-4 py-2">
              <input
                placeholder="Search"
                className="bg-transparent outline-none w-full text-sm text-white placeholder-gray-400"
              />
            </div>

            <button className="bg-[#222] border border-white/10 border-l-0 px-4 py-2 rounded-r-full hover:bg-[#2a2a2a]">
              <Search size={18} />
            </button>

            <button className="ml-3 bg-[#181818] p-2 rounded-full hover:bg-[#2a2a2a]">
              <Mic size={18} />
            </button>
          </div>
        </div>

        {/* CENTER TITLE */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 md:gap-2 whitespace-nowrap">
          <span className="font-bold text-red-600 text-base sm:text-lg md:text-2xl lg:text-3xl">
            The Black Box
          </span>

          <span className="flex italic text-red-600 text-sm lg:text-xl">
            Live Streaming Network
          </span>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 z-10">

          {/* CREATE BUTTON */}
          <div ref={createRef} className="relative hidden md:block">    <button
            onClick={() => {
              setShowCreateMenu(!showCreateMenu);
              setShowProfileMenu(false);
            }}
            className="flex items-center gap-2 bg-[#1f1f1f] hover:bg-[#2a2a2a] px-4 py-2 rounded-full transition"
          >
            <span className="text-2xl leading-none">＋</span>
            <span className="text-sm font-medium">Create</span>
          </button>

            {showCreateMenu && (
              <div className="absolute right-0 top-14 w-72 bg-[#232323] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
                {createItems.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-4 px-5 py-4 hover:bg-[#333] transition"
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* BELL */}
          <Bell
            size={20}
            className="cursor-pointer hover:text-white text-gray-300"
          />

          {/* PROFILE */}
          <div ref={profileRef} className="relative">
            <div
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowCreateMenu(false);
              }}
              className="w-9 h-9 bg-gray-500 rounded-full cursor-pointer overflow-hidden"
            >
              <img
                src="/images/movie-5.jpg"
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>

            {showProfileMenu && (
              <div className="absolute right-0 top-14 w-[340px] bg-[#232323] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">

                {/* PROFILE HEADER */}
                <div className="p-5 flex gap-4 border-b border-white/10">
                  <img
                    src="/images/movie-5.jpg"
                    alt=""
                    className="w-14 h-14 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-lg">
                      John Doe
                    </h3>

                    <p className="text-sm text-gray-400">
                      @johndoe
                    </p>

                    <button className="text-blue-400 text-sm mt-2 hover:text-blue-300">
                      View My Channel
                    </button>
                  </div>
                </div>

                {/* MENU */}
                <div className="py-2">

                  {profileItems.map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      className="w-full flex items-center gap-4 px-5 py-4 hover:bg-[#333] transition"
                    >
                      <Icon size={20} />
                      <span>{label}</span>
                    </button>
                  ))}

                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[60]"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[85vw] max-w-[380px] bg-[#111] border-r border-white/10 z-[70] transform transition-transform duration-300 overflow-y-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="text-xl font-semibold">Contact Us</h2>

          <X
            size={22}
            className="cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          />
        </div>

        {/* Contact Info */}
        <div className="p-5 space-y-4">
          <div>
            <p className="text-gray-400 text-sm">Email</p>
            <p>blackboxstreamingnetwork@gmail.com</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">Phone</p>
            <p>+1 (555) 123-4567</p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">Address</p>
            <p>New York, USA</p>
          </div>

          {/* Contact Form */}
          <form className="mt-8 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 outline-none"
            />

            <textarea
              rows={5}
              placeholder="Message"
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 outline-none resize-none"
            />

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-medium transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
