"use client";

import LayoutWrapper from "@/components/LayoutWrapper";

export default function AboutPage() {
  return (
    <LayoutWrapper>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">

        {/* HERO */}
        <div className="bg-gradient-to-r from-[#151520] to-[#1f1f2b] rounded-3xl p-8 md:p-12 mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Black Box Live Streaming Network
          </h1>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            A next-generation OTT and real-time communication platform delivering
            live broadcasting, on-demand video, music streaming, and creator-driven content.
          </p>
        </div>

        {/* ABOUT */}
        <section className="bg-[#111111] rounded-2xl border border-white/10 p-8 md:p-10 mb-8">
          <h2 className="text-3xl font-bold mb-5">
            About the Platform
          </h2>

          <p className="text-gray-300 leading-8">
            The Black Box Live Streaming Network combines modern streaming,
            communication, and content creation tools into a unified entertainment ecosystem.
            Designed for scalability and engagement, it supports audiences and creators worldwide.
          </p>
        </section>

        {/* FEATURES */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">
            Streaming Platform Overview
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="bg-[#141414] p-6 rounded-2xl border border-white/10">
              🔴 Live broadcasting with real-time interaction
            </div>

            <div className="bg-[#141414] p-6 rounded-2xl border border-white/10">
              🎬 On-demand movies and video streaming
            </div>

            <div className="bg-[#141414] p-6 rounded-2xl border border-white/10">
              🎵 Music streaming and curated playlists
            </div>

            <div className="bg-[#141414] p-6 rounded-2xl border border-white/10">
              📹 Personal content creation and creator channels
            </div>

          </div>
        </section>

        {/* TYPES */}
        <section>
          <h2 className="text-3xl font-bold mb-6">
            Types of Streaming
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-gradient-to-br from-[#171717] to-[#0f0f0f] p-8 rounded-2xl border border-red-500/20">
              <h3 className="text-2xl font-semibold mb-4">
                🔴 Live Streaming
              </h3>

              <p className="text-gray-400 leading-7">
                Broadcast events in real time with audience engagement,
                chat interaction, and instant communication features.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#171717] to-[#0f0f0f] p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">
                🎬 On-Demand Streaming
              </h3>

              <p className="text-gray-400 leading-7">
                Access movies, videos, and music whenever you want,
                creating a flexible and personalized viewing experience.
              </p>
            </div>

          </div>
        </section>

      </div>
    </LayoutWrapper>
  );
}