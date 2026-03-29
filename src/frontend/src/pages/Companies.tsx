import { ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { IT_COMPANIES, TIER1_COMPANIES } from "../data/companies";

const domainColors: Record<string, string> = {
  IT: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Core: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  ECE: "bg-green-500/20 text-green-400 border-green-500/30",
  Training: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  International: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

type Filter = "All" | "IT" | "Tier1";

type Company = {
  id: string;
  name: string;
  role?: string;
  domain: string;
  salary?: string;
  type?: string;
  upcoming?: boolean;
  placed?: number;
};

export default function Companies() {
  const [filter, setFilter] = useState<Filter>("All");

  const itGiants = IT_COMPANIES;
  const tier1 = TIER1_COMPANIES;

  const CompanyCard = ({ c, tier }: { c: Company; tier?: boolean }) => (
    <div
      className={`glass-card p-5 flex flex-col gap-3 hover:border-white/20 transition-all ${
        tier ? "border-purple-500/20 hover:border-purple-500/40" : ""
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-bold text-white">{c.name}</h3>
          <p className="text-gray-400 text-xs mt-0.5">{c.role}</p>
        </div>
        {tier ? (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs">
            <Star className="w-3 h-3" />
            Tier 1
          </span>
        ) : (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs">
            IT
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`px-2 py-0.5 rounded-full border text-xs ${
            domainColors[c.domain] || domainColors.IT
          }`}
        >
          {c.domain}
        </span>
        <span className="text-gray-500 text-xs">{c.salary}</span>
        {c.type && (
          <span
            className={`px-2 py-0.5 rounded-full border text-xs ${
              c.type === "Product"
                ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30"
                : "bg-gray-500/20 text-gray-400 border-gray-500/30"
            }`}
          >
            {c.type}
          </span>
        )}
      </div>
      <Link
        to={`/prepare/${c.id}`}
        className="mt-auto flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-all"
      >
        Prepare <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  );

  const showIT = filter === "All" || filter === "IT";
  const showTier1 = filter === "All" || filter === "Tier1";

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-2">
            Off-Campus <span className="grad-text">Companies</span>
          </h1>
          <p className="text-gray-400">
            Top IT companies and Tier 1 aspirational targets — prepare and aim
            high
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(["All", "IT", "Tier1"] as Filter[]).map((f) => (
            <button
              data-ocid="companies.tab"
              type="button"
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? f === "Tier1"
                    ? "bg-purple-600 text-white"
                    : "bg-blue-600 text-white"
                  : "glass-card text-gray-400 hover:text-white"
              }`}
            >
              {f === "Tier1" ? "⭐ Tier 1" : f === "IT" ? "💻 Top IT" : f}
            </button>
          ))}
        </div>

        {/* Top IT Companies */}
        {showIT && (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-sm text-blue-400 font-medium">
                Top IT Companies
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {itGiants.map((c) => (
                <CompanyCard key={c.id} c={c} />
              ))}
            </div>
          </>
        )}

        {/* Tier 1 Section */}
        {showTier1 && (
          <>
            <div className="glass-card p-5 mb-6 bg-gradient-to-r from-purple-600/20 via-pink-600/10 to-indigo-600/20 border-purple-500/30">
              <div className="flex items-center gap-3">
                <Star className="w-6 h-6 text-purple-400 shrink-0" />
                <div>
                  <h2 className="text-white font-bold">
                    Tier 1 Companies — Aspirational Targets
                  </h2>
                  <p className="text-gray-400 text-sm mt-0.5">
                    Top-tier off-campus companies. Aim high and prepare with
                    structured roadmaps.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
              {tier1.map((c) => (
                <CompanyCard key={c.id} c={c} tier />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
