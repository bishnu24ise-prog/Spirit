"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ArtisanPortal from "@/components/ArtisanPortal";
import Marketplace from "@/components/Marketplace";
import CoopDashboard from "@/components/CoopDashboard";
import AgentsStudio from "@/components/AgentsStudio";
import OndcViewer from "@/components/OndcViewer";
import WhatsAppModal, { WhatsAppMessage } from "@/components/WhatsAppModal";
import { PRODUCTS, CraftProduct } from "@/data/seedData";
import { Sparkles, Heart, GitBranch, Award, CheckCircle2 } from "lucide-react";

const PRODUCTS_STORAGE_KEY = "spirit_marketplace_products_v5";

export default function Home() {
  const [activeTab, setActiveTab] = useState<
    "marketplace" | "artisan" | "coop" | "agents" | "ondc"
  >("marketplace");

  // Live Marketplace Products (initialized from canonical seedData)
  const [products, setProducts] = useState<CraftProduct[]>(PRODUCTS);
  const [publishBanner, setPublishBanner] = useState<string | null>(null);

  useEffect(() => {
    // Purge previous stale storage caches
    ["spirit_marketplace_products_v1", "spirit_marketplace_products_v2", "spirit_marketplace_products_v3", "spirit_marketplace_products_v4"].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // Ignore storage errors
      }
    });

    // Enforce initial canonical state
    setProducts(PRODUCTS);

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.products) && data.products.length > 0) {
          const sanitized = data.products
            .filter((p: CraftProduct) => p.title !== "Hand-Loomed Indigenous Cotton Textile with Natural Plant Dyes")
            .map((p: CraftProduct) => {
              const seed = PRODUCTS.find((sp) => sp.id === p.id);
              return seed ? { ...p, images: seed.images, title: seed.title, description: seed.description } : p;
            });

          const merged = [
            ...PRODUCTS,
            ...sanitized.filter((p: CraftProduct) => !PRODUCTS.some((sp) => sp.id === p.id))
          ];
          setProducts(merged);
          try {
            localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // Ignore storage write errors
          }
        }
      })
      .catch(() => undefined);
  }, []);

  // Global Craft Points Wallet
  const [craftPoints, setCraftPoints] = useState<number>(450);

  // WhatsApp Approval Gate State
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState<boolean>(false);
  const [whatsAppMessages, setWhatsAppMessages] = useState<WhatsAppMessage[]>([
    {
      id: "wa-101",
      type: "bulk_deal",
      title: "B2B Bulk Quote Request: 50 Bhujodi Shawls",
      sender: "FabIndia Handloom Procurement",
      timestamp: "10:42 AM",
      text: "Namaste Devji Kaka!\nFabIndia has requested a bulk production run of 50 Hand-Spun Kala Cotton Bhujodi Stoles.\n\nThe Bulk-Deal Agent has calculated a realistic lead time of 28 days with natural indigo dyeing.",
      dealDetails: {
        buyer: "FabIndia Luxury Craft Division",
        product: "Hand-Spun Kala Cotton Bhujodi Stole",
        quantity: 50,
        offeredTotal: 130000,
        advancePayment: 65000,
        deadlineDays: 28
      },
      status: "pending"
    },
    {
      id: "wa-102",
      type: "price_approval",
      title: "Pricing Agent Floor Guardrail Alert",
      sender: "Spirit Pricing Sentinel",
      timestamp: "Yesterday",
      text: "A commercial trader in Ahmedabad attempted to bid ₹1,100 for your 12-inch Blue Pottery Vase.\n\n🛡️ *BID BLOCKED AUTOMATICALLY*: Pricing Agent detected this is ₹200 below your verified ₹1,300 living-wage floor price. No compromise permitted.",
      status: "approved"
    }
  ]);

  // Handle earning points
  const handleEarnPoints = (points: number) => {
    setCraftPoints((prev) => prev + points);
  };

  // Trigger new WhatsApp notification from child components
  const handleTriggerWhatsApp = (
    title: string,
    text: string,
    dealDetails?: any,
    draftProduct?: CraftProduct
  ) => {
    const newMsg: WhatsAppMessage = {
      id: `wa-${Date.now()}`,
      type: draftProduct ? "new_listing" : dealDetails?.quantity > 1 ? "bulk_deal" : "new_listing",
      title,
      sender: "Spirit Autonomous Notification Gate",
      timestamp: "Just now",
      text,
      dealDetails,
      draftProduct,
      status: "pending"
    };

    setWhatsAppMessages([newMsg, ...whatsAppMessages]);
    setIsWhatsAppOpen(true);

    // Dispatch real WhatsApp alert via Twilio when configured
    fetch("/api/whatsapp/approval", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "send",
        title,
        messageText: text
      })
    }).catch(() => undefined);
  };

  // Handle Artisan decision on WhatsApp
  const handleWhatsAppAction = (
    id: string,
    action: "approve" | "counter" | "decline",
    counterVal?: number
  ) => {
    const targetMsg = whatsAppMessages.find((m) => m.id === id);

    setWhatsAppMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === id) {
          return {
            ...msg,
            status: action === "approve" ? "approved" : action === "counter" ? "countered" : "declined",
            counterValue: counterVal
          };
        }
        return msg;
      })
    );

    fetch("/api/whatsapp/approval", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "decision",
        dealId: id,
        action,
        counterPrice: counterVal
      })
    }).catch(() => undefined);

    // End-to-end flow: approving a draft listing publishes it live to the Buyer Marketplace
    if (action === "approve" && targetMsg?.draftProduct) {
      const published: CraftProduct = {
        ...targetMsg.draftProduct,
        approvalStatus: "approved"
      };
      setProducts((prev) => {
        const next = [published, ...prev.filter((p) => p.id !== published.id)];
        try {
          localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage write errors
        }
        return next;
      });
      setPublishBanner(`"${published.title}" approved & published live to Buyer Marketplace!`);
      setTimeout(() => setPublishBanner(null), 6000);

      fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(published)
      }).catch(() => undefined);
    }
  };

  const unreadCount = whatsAppMessages.filter((m) => m.status === "pending").length;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#F3F4F6]">
      {/* Global Header & Role Switcher */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        craftPoints={craftPoints}
        unreadWhatsApp={unreadCount}
        openWhatsAppModal={() => setIsWhatsAppOpen(true)}
      />

      {/* Live Publish Confirmation Banner */}
      {publishBanner && (
        <div className="bg-emerald-500/15 border-b border-emerald-500/30 px-4 py-2.5 text-center text-xs text-emerald-300 flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{publishBanner}</span>
          <button
            onClick={() => setActiveTab("marketplace")}
            className="ml-2 underline font-semibold text-white hover:text-[#E8A33D]"
          >
            View in Marketplace
          </button>
        </div>
      )}

      {/* Main Active Tab Content */}
      <main className="flex-1 pb-16">
        {activeTab === "marketplace" && (
          <Marketplace
            products={products}
            onEarnPoints={handleEarnPoints}
            onTriggerWhatsApp={handleTriggerWhatsApp}
          />
        )}

        {activeTab === "artisan" && (
          <ArtisanPortal onTriggerWhatsApp={handleTriggerWhatsApp} />
        )}

        {activeTab === "coop" && <CoopDashboard />}

        {activeTab === "agents" && (
          <AgentsStudio onTriggerWhatsApp={handleTriggerWhatsApp} />
        )}

        {activeTab === "ondc" && <OndcViewer />}
      </main>

      {/* WhatsApp Approval Modal Simulator */}
      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        messages={whatsAppMessages}
        onAction={handleWhatsAppAction}
      />

      {/* Global Footer */}
      <footer className="border-t border-white/[0.07] bg-[#06080D] py-8 text-xs text-gray-400">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="font-serif font-bold text-white text-base tracking-tight">Spirit</span>
            <span className="text-white/20">|</span>
            <span>Agentic AI Marketplace for India&apos;s Artisans</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-gray-400">
              Team <strong className="text-gray-200">Dreamers</strong> • Ansika Singh &amp; Bishnu Kumar Sardar
            </span>
            <a
              href="https://github.com/bishnu24ise-prog/Spirit"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#E8A33D] hover:text-[#F5B853] transition font-medium"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
