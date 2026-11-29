"use client";

import React from "react";
import {
  Sparkles,
  ShoppingBag,
  Store,
  BarChart3,
  Bot,
  Globe2,
  Coins,
  MessageSquare
} from "lucide-react";

type NavTab = "marketplace" | "artisan" | "coop" | "agents" | "ondc";

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  craftPoints: number;
  unreadWhatsApp: number;
  openWhatsAppModal: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "marketplace", label: "Marketplace", shortLabel: "Marketplace", icon: ShoppingBag },
  { id: "artisan", label: "Artisan OS", shortLabel: "Artisan OS", icon: Store },
  { id: "agents", label: "5 Agents Studio", shortLabel: "AI Agents", icon: Bot },
  { id: "coop", label: "Co-op Observatory", shortLabel: "Co-op", icon: BarChart3 },
  { id: "ondc", label: "ONDC Gateway", shortLabel: "ONDC", icon: Globe2 }
];

export default function Navbar({
  activeTab,
  setActiveTab,
  craftPoints,
  unreadWhatsApp,
  openWhatsAppModal
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080B11]/85 backdrop-blur-xl">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => setActiveTab("marketplace")}
            className="flex items-center gap-3 text-left focus:outline-none group flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E8A33D] to-[#C86428] flex items-center justify-center shadow-lg shadow-amber-500/15 ring-1 ring-white/15 group-hover:scale-105 transition">
              <Sparkles className="w-4 h-4 text-black" />
            </div>
            <div>
              <span className="text-xl font-serif font-bold tracking-tight text-white group-hover:text-[#E8A33D] transition block leading-none">
                Spirit
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-gray-400 font-mono mt-1">
                Provenance Commerce
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#101520] p-1 rounded-xl border border-white/[0.07] flex-shrink min-w-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#E8A33D] text-black font-semibold shadow-sm"
                      : "text-gray-300 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="lg:inline xl:hidden">{item.shortLabel}</span>
                  <span className="hidden xl:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={openWhatsAppModal}
              title="Artisan WhatsApp Approval Gate"
              className="relative px-3 py-1.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/25 text-[#25D366] hover:bg-[#25D366]/15 transition flex items-center gap-1.5 text-xs font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Approval Gate</span>
              {unreadWhatsApp > 0 && (
                <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#25D366] text-black text-[10px] font-bold flex items-center justify-center">
                  {unreadWhatsApp}
                </span>
              )}
            </button>

            <div className="flex items-center gap-1.5 bg-[#101520] border border-white/[0.08] px-3 py-1.5 rounded-xl text-xs font-medium text-gray-200">
              <Coins className="w-3.5 h-3.5 text-[#E8A33D]" />
              <span className="font-mono font-semibold text-[#F5B853]">{craftPoints}</span>
              <span className="hidden md:inline text-[11px] text-gray-400">Pts</span>
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation */}
        <div className="flex lg:hidden overflow-x-auto py-2 gap-1.5 border-t border-white/[0.05] scrollbar-none">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition ${
                  isActive
                    ? "bg-[#E8A33D] text-black font-semibold"
                    : "bg-[#101520] text-gray-300 border border-white/[0.05]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
