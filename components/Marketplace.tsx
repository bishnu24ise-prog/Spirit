"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Sparkles,
  QrCode,
  ShieldCheck,
  Award,
  Layers,
  MapPin,
  TrendingDown,
  Coins,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  CheckCircle,
  X,
  Volume2,
  Clock,
  Compass
} from "lucide-react";
import { PRODUCTS, ARTISANS, CraftProduct, Artisan } from "@/data/seedData";
import { callBulkDealAgent, callBuyerConcierge } from "@/lib/agentClient";
import type { BulkDealOutput, ConciergeMatch } from "@/lib/agents";

interface MarketplaceProps {
  products?: CraftProduct[];
  onEarnPoints: (points: number) => void;
  onTriggerWhatsApp: (title: string, text: string, dealDetails?: any) => void;
}

export default function Marketplace({ products = PRODUCTS, onEarnPoints, onTriggerWhatsApp }: MarketplaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modals state
  const [activeProduct, setActiveProduct] = useState<CraftProduct | null>(null);
  const [showProvenanceModal, setShowProvenanceModal] = useState<boolean>(false);
  const [showUpiModal, setShowUpiModal] = useState<boolean>(false);
  const [showBulkModal, setShowBulkModal] = useState<boolean>(false);

  // UPI Simulation state
  const [isProcessingUpi, setIsProcessingUpi] = useState<boolean>(false);
  const [upiSuccess, setUpiSuccess] = useState<boolean>(false);

  // Bulk RFQ state (Bulk-Deal Agent)
  const [bulkQty, setBulkQty] = useState<number>(30);
  const [bulkBuyerType, setBulkBuyerType] = useState<"boutique" | "corporate" | "export" | "wedding">("boutique");
  const [bulkDeadline, setBulkDeadline] = useState<string>("2026-12-20");
  const [bulkQuoteResult, setBulkQuoteResult] = useState<BulkDealOutput | null>(null);
  const [isCalculatingBulk, setIsCalculatingBulk] = useState<boolean>(false);

  // Buyer Concierge AI state
  const [conciergeQuery, setConciergeQuery] = useState<string>("");
  const [conciergeResults, setConciergeResults] = useState<ConciergeMatch[] | null>(null);
  const [isSearchingConcierge, setIsSearchingConcierge] = useState<boolean>(false);

  // Filter products by craft, region, maker, and story
  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === "all" || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.artisanName.toLowerCase().includes(q) ||
      p.cluster.toLowerCase().includes(q) ||
      p.craftTechnique.toLowerCase().includes(q) ||
      p.storySnippet.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  // Handle Instant UPI Checkout
  const handleSimulateUpi = () => {
    if (!activeProduct) return;
    setIsProcessingUpi(true);
    setUpiSuccess(false);

    setTimeout(() => {
      setIsProcessingUpi(false);
      setUpiSuccess(true);
      onEarnPoints(activeProduct.craftPointsAwarded);

      // Play Soundbox Audio notification simulation
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.15); // A5
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } catch (e) {
        // Fallback silently if audio context restricted
      }
    }, 1500);
  };

  // Run Bulk Deal Agent
  const handleCalculateBulkQuote = async () => {
    if (!activeProduct) return;
    setIsCalculatingBulk(true);
    try {
      const result = await callBulkDealAgent({
        productTitle: activeProduct.title,
        requestedQuantity: bulkQty,
        buyerType: bulkBuyerType,
        targetDate: bulkDeadline,
        maxMonthlyCapacity: activeProduct.maxMonthlyCapacity,
        singleUnitRetailPrice: activeProduct.price,
        singleUnitWholesaleFloor: activeProduct.minWholesalePrice,
        daysPerUnit: activeProduct.productionDays
      });
      setBulkQuoteResult(result);
    } finally {
      setIsCalculatingBulk(false);
    }
  };

  // Submit Bulk Quote to Artisan WhatsApp
  const handleSubmitBulkToArtisan = () => {
    if (!activeProduct || !bulkQuoteResult) return;
    onTriggerWhatsApp(
      `BULK ORDER INQUIRY: ${bulkQty} UNITS`,
      bulkQuoteResult.whatsappApprovalDraft,
      {
        buyer: `${bulkBuyerType.toUpperCase()} Buyer`,
        product: activeProduct.title,
        quantity: bulkQty,
        offeredTotal: bulkQuoteResult.totalQuoteAmount,
        advancePayment: Math.round(bulkQuoteResult.totalQuoteAmount * 0.5),
        deadlineDays: bulkQuoteResult.realisticLeadDays
      }
    );
    setShowBulkModal(false);
    alert("Bulk request sent directly to the Artisan's WhatsApp! Check the top WhatsApp Gate to see the approval prompt.");
  };

  // Run Buyer Concierge AI Query
  const handleConciergeSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conciergeQuery.trim()) return;
    setIsSearchingConcierge(true);
    try {
      const results = await callBuyerConcierge({ query: conciergeQuery });
      setConciergeResults(results);
    } finally {
      setIsSearchingConcierge(false);
    }
  };

  return (
    <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-8 space-y-10">
      {/* Editorial Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-white/[0.08] bg-[#101520] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8A33D]/[0.07] via-transparent to-[#385185]/[0.12] pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 xl:col-span-8 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#E8A33D]/10 border border-[#E8A33D]/25 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#F5B853]">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Direct-to-Maker Commerce • Verified GI Provenance</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15]">
              Every craft with its maker, its story and a{" "}
              <span className="text-gold-gradient">fair price</span>.
            </h1>

            <p className="text-xs sm:text-sm lg:text-base text-gray-300 leading-relaxed max-w-2xl">
              Discover authentic Indian handlooms, pottery, bell-metal, and folk art directly from master craftspeople—with transparent cost breakdowns and zero middleman markups.
            </p>

            {/* Concierge Search Bar (Agent 5) */}
            <form onSubmit={handleConciergeSearch} className="pt-1 flex flex-col sm:flex-row gap-2 sm:gap-2.5 w-full max-w-xl">
              <div className="relative flex-1 min-w-0">
                <Sparkles className="w-4 h-4 text-[#E8A33D] absolute left-3.5 top-1/2 -translate-y-1/2 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Ask AI Concierge: e.g. 'Handmade gifts under ₹2,000'"
                  value={conciergeQuery}
                  onChange={(e) => setConciergeQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-[#080B11] border border-white/[0.1] rounded-xl text-xs sm:text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8A33D]/70 transition"
                />
              </div>
              <button
                type="submit"
                disabled={isSearchingConcierge}
                className="bg-[#E8A33D] hover:bg-[#F5B853] text-black font-semibold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-xl transition shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSearchingConcierge ? "Matching..." : "Ask Concierge"}</span>
              </button>
            </form>
          </div>

          {/* Right Impact Summary Card */}
          <div className="lg:col-span-5 xl:col-span-4 bg-[#080B11]/80 border border-white/[0.07] rounded-2xl p-4 sm:p-5 space-y-3 sm:space-y-4 w-full min-w-0">
            <div className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
              Platform Guarantees
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-2.5">
                <span className="text-xs text-gray-300">Share Kept by Maker</span>
                <span className="text-lg font-mono font-bold text-emerald-400">85%+</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-2.5">
                <span className="text-xs text-gray-300">Artisan Approval Gate</span>
                <span className="text-sm font-mono font-semibold text-white">100% Opt-In</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-gray-300">Active Craft Clusters</span>
                <span className="text-sm font-mono font-semibold text-[#E8A33D]">5 GI Regions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concierge Results Overlay (if active) */}
      {conciergeResults && (
        <div className="bg-[#141923] border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E8A33D]" />
              <h3 className="text-base font-bold text-white">Agent 5: Buyer Concierge Recommendations</h3>
            </div>
            <button
              onClick={() => setConciergeResults(null)}
              className="text-xs text-gray-400 hover:text-white"
            >
              Clear Results
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {conciergeResults.slice(0, 3).map((match) => (
              <div key={match.productId} className="bg-[#0B0F17] p-4 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-emerald-400">
                    {match.matchScore}% Aesthetic Match
                  </span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    ₹{match.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <h4 className="font-bold text-white text-sm line-clamp-1">{match.productTitle}</h4>
                <p className="text-xs text-[#E8A33D]">{match.artisanName} • {match.cluster}</p>
                <p className="text-xs text-gray-300 italic">{match.matchReason}</p>
                <button
                  onClick={() => {
                    const prod = PRODUCTS.find((p) => p.id === match.productId);
                    if (prod) {
                      setActiveProduct(prod);
                      setShowProvenanceModal(true);
                    }
                  }}
                  className="w-full mt-2 bg-white/10 hover:bg-white/20 text-white text-xs py-2 rounded-lg transition font-medium"
                >
                  Inspect Provenance Card
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Pills & Live Craft/Region/Story Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Crafts" },
            { id: "weaving", label: "Handloom Weaving" },
            { id: "pottery", label: "Pottery & Ceramics" },
            { id: "metal", label: "Metal & Bell-Metal" },
            { id: "wood", label: "Woodcraft & Marquetry" },
            { id: "painting", label: "Folk & Sacred Painting" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[#E8A33D] text-black font-semibold shadow-sm"
                  : "bg-[#101520] text-gray-300 hover:text-white border border-white/[0.07]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by craft, region, or story..."
              className="w-full pl-8 pr-3 py-1.5 bg-[#101520] border border-white/[0.08] rounded-xl text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8A33D]/70"
            />
          </div>
          <span className="text-xs text-gray-400 font-mono whitespace-nowrap">
            {filteredProducts.length} pieces
          </span>
        </div>
      </div>

      {/* Craft Product Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 xl:gap-6 w-full max-w-full">
        {filteredProducts.map((prod) => {
          const artisan = ARTISANS.find((a) => a.id === prod.artisanId);
          const buyerSavings = prod.traderMarketPrice - prod.price;

          return (
            <div
              key={prod.id}
              className="bg-[#101520] border border-white/[0.07] rounded-2xl overflow-hidden shadow-xl hover:border-[#E8A33D]/35 hover:-translate-y-0.5 transition-all duration-200 group flex flex-col justify-between w-full max-w-full min-w-0"
            >
              <div className="w-full min-w-0">
                {/* Image & Badges */}
                <div className="relative aspect-[4/3] overflow-hidden bg-black/40 w-full">
                  <img
                    src={prod.images[0] || `/crafts/${prod.id}.jpg`}
                    alt={prod.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `/crafts/${prod.id}.jpg`;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {prod.verifiedGi && (
                    <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md border border-amber-500/40 text-[#E8A33D] text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#E8A33D] flex-shrink-0" />
                      <span>GI Certified</span>
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-[#E8A33D]/90 backdrop-blur-md text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Coins className="w-3 h-3 flex-shrink-0" />
                    <span>+{prod.craftPointsAwarded} pts</span>
                  </span>
                </div>

                {/* Details */}
                <div className="p-4 sm:p-5 space-y-3 w-full min-w-0">
                  <div className="flex items-center justify-between text-xs text-gray-400 gap-2">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#E8A33D] flex-shrink-0" />
                      <span className="truncate">{prod.cluster}</span>
                    </span>
                    <span className="capitalize text-amber-300 font-mono text-[11px] flex-shrink-0">
                      {prod.category}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-white text-base leading-snug line-clamp-2">
                    {prod.title}
                  </h3>

                  <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Maker Badge */}
                  <div className="flex items-center gap-2.5 pt-1 min-w-0">
                    <img
                      src={artisan?.avatar || `/avatars/${artisan?.id || "art-001"}.jpg`}
                      alt={prod.artisanName}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `/avatars/${artisan?.id || "art-001"}.jpg`;
                      }}
                      className="w-7 h-7 rounded-full object-cover border border-[#E8A33D] flex-shrink-0"
                    />
                    <div className="text-xs min-w-0">
                      <span className="text-white font-medium block truncate">{prod.artisanName}</span>
                      <span className="text-gray-400 text-[10px] truncate block">{artisan?.generation || "Generational Master"}</span>
                    </div>
                  </div>

                  {/* Price & Exploitation Comparison */}
                  <div className="bg-[#0B0F17] p-3 rounded-xl border border-white/5 space-y-1.5 min-w-0 w-full">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <div className="min-w-0">
                        <span className="text-[10px] text-gray-400 uppercase font-mono block">Direct Price</span>
                        <span className="text-lg sm:text-xl font-bold font-mono text-emerald-400">
                          ₹{prod.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="text-right min-w-0">
                        <span className="text-[10px] text-gray-400 line-through block font-mono">
                          Trader: ₹{prod.traderMarketPrice.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-400 block truncate">
                          You save ₹{buyerSavings.toLocaleString("en-IN")} (55%)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-4 sm:p-5 pt-0 space-y-2 w-full min-w-0">
                <div className="grid grid-cols-2 gap-2 w-full">
                  <button
                    onClick={() => {
                      setActiveProduct(prod);
                      setShowProvenanceModal(true);
                    }}
                    className="flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold py-2.5 px-2 rounded-xl border border-white/10 transition min-w-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E8A33D] flex-shrink-0" />
                    <span className="truncate">Provenance</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveProduct(prod);
                      setShowBulkModal(true);
                      setBulkQty(30);
                      setBulkQuoteResult(null);
                    }}
                    className="flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 text-amber-300 text-xs font-semibold py-2.5 px-2 rounded-xl border border-amber-500/20 transition min-w-0"
                  >
                    <Layers className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">Bulk Quote</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    setActiveProduct(prod);
                    setShowUpiModal(true);
                    setUpiSuccess(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#E8A33D] hover:bg-[#F5B853] text-black text-xs font-bold py-2.5 px-3 rounded-xl transition shadow truncate"
                >
                  <QrCode className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">Direct UPI Checkout</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* CRAFT TRAILS DISCOVERY SECTION */}
      <div className="bg-[#141923] border border-white/10 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E8A33D] uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Heritage Craft Tourism</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mt-1">
              Explore India&apos;s Living Craft Trails
            </h3>
            <p className="text-xs text-gray-300 mt-1">
              Visit generational craft villages, learn from master artisans, and earn Craft Points on your passport.
            </p>
          </div>

          <button
            onClick={() => {
              onEarnPoints(50);
              alert("Checked in to Kutch Craft Trail! +50 Craft Points earned.");
            }}
            className="flex items-center gap-2 bg-[#E8A33D]/20 text-[#E8A33D] border border-[#E8A33D]/30 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#E8A33D]/30 transition self-start sm:self-auto"
          >
            <Coins className="w-4 h-4" />
            <span>Virtual Trail Check-in (+50 pts)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              trail: "The Rann Loom Trail",
              cluster: "Bhujodi, Kutch",
              craft: "Kala Cotton & Indigo Dyeing",
              badge: "GI Protected"
            },
            {
              trail: "Persian Glaze Trail",
              cluster: "Kot Jewar, Jaipur",
              craft: "Quartz Faience Ceramics",
              badge: "Royal Heritage"
            },
            {
              trail: "Lost-Wax Forest Trail",
              cluster: "Kondagaon, Bastar",
              craft: "Dhokra Bell-Metal Casting",
              badge: "4000-Yr Ancestry"
            },
            {
              trail: "Toy Town Lathe Trail",
              cluster: "Ramanagara, Karnataka",
              craft: "Vegetal Lac Wood Turning",
              badge: "Child-Safe Living"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-[#0B0F17] p-4 rounded-xl border border-white/5 space-y-2">
              <span className="text-[10px] text-amber-400 font-semibold uppercase">{item.badge}</span>
              <h4 className="font-bold text-white text-sm">{item.trail}</h4>
              <p className="text-xs text-gray-400">{item.cluster}</p>
              <p className="text-xs text-gray-300 italic">{item.craft}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MODAL 1: PROVENANCE PASSPORT CARD
         ───────────────────────────────────────────────────────────── */}
      {showProvenanceModal && activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-2xl bg-[#141923] border border-amber-500/30 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl space-y-5 sm:space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="min-w-0 pr-2">
                <span className="text-xs uppercase tracking-widest text-[#E8A33D] font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Verifiable Provenance Passport</span>
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white mt-1 break-words">
                  {activeProduct.title}
                </h3>
              </div>
              <button
                onClick={() => setShowProvenanceModal(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-gray-300">
              {/* Provenance Hash & GI */}
              <div className="bg-[#0B0F17] p-3.5 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between gap-2 font-mono text-[11px]">
                <div className="min-w-0">
                  <span className="text-gray-400 block text-[10px]">PROVENANCE LEDGER ID:</span>
                  <span className="text-[#E8A33D] font-bold break-all">{activeProduct.provenanceHash}</span>
                </div>
                <div className="min-w-0 flex-shrink-0">
                  <span className="text-gray-400 block text-[10px]">GEOGRAPHICAL INDICATION:</span>
                  <span className="text-emerald-400 font-bold">Govt. Certified GI</span>
                </div>
              </div>

              {/* Maker Story & Quote */}
              <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-3.5 sm:p-4 rounded-xl border-l-4 border-[#E8A33D] space-y-1">
                <p className="text-white font-serif italic text-xs sm:text-sm">
                  &quot;{activeProduct.storySnippet}&quot;
                </p>
                <span className="text-gray-400 text-[11px] block">
                  — {activeProduct.artisanName}, {activeProduct.cluster}
                </span>
              </div>

              {/* Materials & Technique */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#0B0F17] p-3 rounded-xl border border-white/5 space-y-1 min-w-0">
                  <span className="text-gray-400 text-[10px] uppercase block">Craft Technique</span>
                  <strong className="text-white block break-words">{activeProduct.craftTechnique}</strong>
                </div>
                <div className="bg-[#0B0F17] p-3 rounded-xl border border-white/5 space-y-1 min-w-0">
                  <span className="text-gray-400 text-[10px] uppercase block">Natural Materials</span>
                  <strong className="text-white block break-words">{activeProduct.materials.join(", ")}</strong>
                </div>
              </div>

              {/* Cost Transparency Breakdown */}
              <div className="bg-[#0B0F17] p-3.5 sm:p-4 rounded-xl border border-white/5 space-y-2 min-w-0">
                <h4 className="text-white font-semibold text-xs border-b border-white/5 pb-1.5 flex justify-between gap-2">
                  <span>Fair Living Wage Transparency Breakdown</span>
                  <span className="text-emerald-400 font-mono flex-shrink-0">100% Direct</span>
                </h4>
                <div className="space-y-1 text-gray-300">
                  <div className="flex justify-between gap-2">
                    <span>Verified Raw Materials:</span>
                    <span className="font-mono text-white flex-shrink-0">₹{activeProduct.costBreakdown.rawMaterials}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="truncate">Dedicated Craft Labor ({activeProduct.costBreakdown.laborHours} hrs @ ₹{activeProduct.costBreakdown.hourlyWage}/hr):</span>
                    <span className="font-mono text-emerald-400 flex-shrink-0">
                      ₹{activeProduct.costBreakdown.laborHours * activeProduct.costBreakdown.hourlyWage}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Cultural Heritage Mastery Margin:</span>
                    <span className="font-mono text-[#E8A33D] flex-shrink-0">₹{activeProduct.costBreakdown.culturalHeritageMargin}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-1.5 font-bold text-white gap-2">
                    <span>Fair Payout to Artisan:</span>
                    <span className="font-mono text-emerald-400 flex-shrink-0">₹{activeProduct.price}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowProvenanceModal(false);
                setShowUpiModal(true);
              }}
              className="w-full bg-[#E8A33D] hover:bg-[#F5B853] text-black font-semibold text-xs py-3 rounded-xl transition shadow flex items-center justify-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 flex-shrink-0" />
              <span>Proceed to Direct UPI Payment</span>
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL 2: DIRECT UPI INSTANT CHECKOUT (SIMULATION)
         ───────────────────────────────────────────────────────────── */}
      {showUpiModal && activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-md bg-[#141923] border border-emerald-500/30 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 text-center">
            <button
              onClick={() => setShowUpiModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {!upiSuccess ? (
              <>
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <QrCode className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                    Direct-to-Maker UPI Checkout
                  </h3>
                  <p className="text-xs text-gray-300 mt-0.5">
                    100% of payment credited directly to {activeProduct.artisanName}&apos;s verified bank account
                  </p>
                </div>

                {/* Simulated QR Code Box */}
                <div className="bg-white p-3 sm:p-4 rounded-2xl w-40 h-40 sm:w-48 sm:h-48 mx-auto flex flex-col items-center justify-center shadow-lg border-2 border-emerald-500/40">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=upi://pay?pa=spirit.artisan@upi&pn=SpiritArtisanDirect&am=3450&cu=INR"
                    alt="UPI QR Code"
                    className="w-32 h-32 sm:w-40 sm:h-40"
                  />
                </div>

                <div className="bg-[#0B0F17] p-3 rounded-xl border border-white/5 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-400 gap-2">
                    <span>Payee VPA:</span>
                    <span className="font-mono text-emerald-400 truncate">{activeProduct.artisanName.toLowerCase().replace(/ /g, "")}@upi</span>
                  </div>
                  <div className="flex justify-between text-gray-400 gap-2">
                    <span>Total Amount:</span>
                    <span className="font-mono font-bold text-white text-sm">₹{activeProduct.price.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  onClick={handleSimulateUpi}
                  disabled={isProcessingUpi}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs py-3 rounded-xl transition shadow flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{isProcessingUpi ? "Verifying UPI Transfer..." : "Simulate Instant UPI Payout"}</span>
                </button>
              </>
            ) : (
              <div className="space-y-4 py-4 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Payment Received!</h3>
                  <p className="text-xs text-emerald-400 font-mono mt-1">
                    UPI Ref: 43920199482 • Settled to Artisan Account
                  </p>
                </div>

                <div className="bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/30 p-4 rounded-xl text-xs space-y-1">
                  <p className="text-white font-semibold">
                    🎉 You earned +{activeProduct.craftPointsAwarded} Craft Points!
                  </p>
                  <p className="text-gray-300 text-[11px]">
                    Points can be redeemed on your next artisan purchase or used for Craft Trail experiences.
                  </p>
                </div>

                <div className="text-[11px] text-gray-400 italic">
                  A receipt and dispatch SMS has been sent to the artisan on Celine OS.
                </div>

                <button
                  onClick={() => setShowUpiModal(false)}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs py-2.5 rounded-xl transition cursor-pointer"
                >
                  Close Receipt
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL 3: BULK-DEAL AGENT RFQ (B2B QUOTE)
         ───────────────────────────────────────────────────────────── */}
      {showBulkModal && activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-xl bg-[#141923] border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div className="min-w-0 pr-2">
                <span className="text-xs uppercase tracking-widest text-[#E8A33D] font-mono flex items-center gap-1.5">
                  <Layers className="w-4 h-4 flex-shrink-0" />
                  <span>Agent 4: Bulk-Deal Negotiation Engine</span>
                </span>
                <h3 className="text-base sm:text-lg font-serif font-bold text-white mt-1 break-words">
                  Request B2B Quote for {activeProduct.title}
                </h3>
              </div>
              <button
                onClick={() => setShowBulkModal(false)}
                className="text-gray-400 hover:text-white flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-gray-300">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 block mb-1">Quantity Requested:</label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    value={bulkQty}
                    onChange={(e) => setBulkQty(Number(e.target.value))}
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-[#E8A33D]"
                  />
                </div>
                <div>
                  <label className="text-gray-300 block mb-1">Buyer Category:</label>
                  <select
                    value={bulkBuyerType}
                    onChange={(e: any) => setBulkBuyerType(e.target.value)}
                    className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E8A33D]"
                  >
                    <option value="boutique">Luxury Retail Boutique</option>
                    <option value="corporate">Corporate Festival Gifting</option>
                    <option value="wedding">Curated Wedding Favors</option>
                    <option value="export">Overseas Fair-Trade Export</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-300 block mb-1">Target Delivery Date:</label>
                <input
                  type="date"
                  value={bulkDeadline}
                  onChange={(e) => setBulkDeadline(e.target.value)}
                  className="w-full bg-[#0B0F17] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-[#E8A33D]"
                />
              </div>

              <button
                onClick={handleCalculateBulkQuote}
                disabled={isCalculatingBulk}
                className="w-full bg-[#E8A33D] hover:bg-[#F5B853] text-black font-semibold text-xs py-2.5 rounded-xl transition shadow flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isCalculatingBulk ? "Calculating Capacity & Lead Time..." : "Calculate Realistic Lead Time & Quote"}</span>
              </button>

              {/* Bulk Quote Assessment Output */}
              {bulkQuoteResult && (
                <div className="bg-[#0B0F17] p-4 rounded-xl border border-white/10 space-y-3 animate-in fade-in">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-bold text-white">Bulk-Deal Agent Assessment:</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      bulkQuoteResult.canFulfill ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                    }`}>
                      {bulkQuoteResult.canFulfill ? "Feasible within artisan capacity" : "Capacity warning — extended buffer needed"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px] block">Calculated Lead Time:</span>
                      <strong className="text-amber-300 font-mono text-sm">
                        {bulkQuoteResult.realisticLeadDays} days (by {bulkQuoteResult.completionDate})
                      </strong>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] block">Unit Rate (Tier Discount):</span>
                      <strong className="text-emerald-400 font-mono text-sm">
                        ₹{bulkQuoteResult.quotedUnitPrice} (-{bulkQuoteResult.discountPercentage}%)
                      </strong>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-2 flex justify-between font-bold text-sm text-white">
                    <span>Total Deal Volume:</span>
                    <span className="font-mono text-emerald-400">
                      ₹{bulkQuoteResult.totalQuoteAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Milestones */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] uppercase font-mono text-gray-400">Artisan Escrow Milestones:</span>
                    {bulkQuoteResult.milestones.map((m, idx) => (
                      <div key={idx} className="bg-white/[0.02] p-2 rounded-lg text-[11px] flex justify-between">
                        <span>{m.phase}</span>
                        <strong className="text-amber-400 font-mono">₹{m.amount.toLocaleString("en-IN")} ({m.percentage}%)</strong>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleSubmitBulkToArtisan}
                    className="w-full mt-3 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs py-2.5 rounded-xl transition shadow flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Dispatch to Artisan WhatsApp for 1-Tap Approval</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
