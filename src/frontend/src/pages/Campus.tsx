import { Building2, Star, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { COLLEGE_COMPANIES, COLLEGE_STATS } from "../data/companies";

const domainColors: Record<string, string> = {
  IT: "from-blue-500/30 to-blue-600/10 border-blue-500/20",
  Core: "from-orange-500/30 to-orange-600/10 border-orange-500/20",
  ECE: "from-green-500/30 to-green-600/10 border-green-500/20",
  Training: "from-purple-500/30 to-purple-600/10 border-purple-500/20",
  International: "from-yellow-500/30 to-yellow-600/10 border-yellow-500/20",
};

const domainTextColors: Record<string, string> = {
  IT: "text-blue-400",
  Core: "text-orange-400",
  ECE: "text-green-400",
  Training: "text-purple-400",
  International: "text-yellow-400",
};

const topPlaced = [...COLLEGE_COMPANIES]
  .filter((c) => !c.upcoming && c.placed)
  .sort((a, b) => (b.placed || 0) - (a.placed || 0))
  .slice(0, 5);

export default function Campus() {
  const placed = COLLEGE_COMPANIES.filter((c) => !c.upcoming);
  const upcoming = COLLEGE_COMPANIES.filter((c) => c.upcoming);
  const totalPlaced = placed.reduce((sum, c) => sum + (c.placed || 0), 0);

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Banner */}
        <div className="relative overflow-hidden glass-card p-8 mb-10 bg-gradient-to-br from-orange-600/20 via-red-600/10 to-purple-600/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-orange-400 font-semibold text-sm">
                On-Campus Placement Hub
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-2">
              Arunachala College
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Placement 2026
              </span>
            </h1>
            <p className="text-gray-400 max-w-xl mb-6">
              Complete on-campus placement data, company profiles, and
              preparation roadmaps for every company that visited{" "}
              {COLLEGE_STATS.collegeName}.
            </p>
            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="text-3xl font-black text-white">
                  {COLLEGE_STATS.maxSalary}
                </div>
                <div className="text-gray-400 text-sm">Max Package</div>
              </div>
              <div>
                <div className="text-3xl font-black text-orange-400">
                  {COLLEGE_STATS.totalPlacements}
                </div>
                <div className="text-gray-400 text-sm">Total Placements</div>
              </div>
              <div>
                <div className="text-3xl font-black text-purple-400">
                  {totalPlaced}
                </div>
                <div className="text-gray-400 text-sm">Students Placed</div>
              </div>
              <div>
                <div className="text-3xl font-black text-green-400">
                  {COLLEGE_STATS.companies}
                </div>
                <div className="text-gray-400 text-sm">Companies Visited</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Placed Companies */}
        <div className="mb-10">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-orange-400" /> Top Placed
            Companies
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {topPlaced.map((c, i) => (
              <div
                key={c.id}
                className={`glass-card p-5 bg-gradient-to-br ${domainColors[c.domain] || domainColors.IT} text-center`}
              >
                <div
                  className={`text-4xl font-black ${i === 0 ? "text-yellow-400" : "text-white"} mb-1`}
                >
                  #{i + 1}
                </div>
                <div className="font-bold text-white mb-1">{c.name}</div>
                <div
                  className={`text-sm font-semibold ${domainTextColors[c.domain]}`}
                >
                  {c.placed} Placed
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Companies Grid */}
        <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-blue-400" /> All On-Campus
          Companies
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {placed.map((c) => (
            <div
              key={c.id}
              className={`glass-card p-5 flex flex-col gap-3 bg-gradient-to-br ${domainColors[c.domain] || domainColors.IT} hover:scale-[1.02] transition-all`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white">{c.name}</h3>
                  <p className="text-gray-400 text-xs mt-0.5">{c.role}</p>
                </div>
                {c.placed && (
                  <div className="text-right">
                    <div
                      className={`text-xl font-black ${domainTextColors[c.domain]}`}
                    >
                      {c.placed}
                    </div>
                    <div className="text-gray-500 text-xs">placed</div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full border text-xs ${domainTextColors[c.domain]} border-current/30`}
                >
                  {c.domain}
                </span>
                <span className="text-gray-500 text-xs">{c.salary}</span>
              </div>
              <Link
                to={`/prepare/${c.id}`}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 border border-white/10 text-sm text-white hover:bg-white/20 transition-all"
              >
                Prepare for {c.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Upcoming Section */}
        <div className="glass-card p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20 mb-8">
          <h2 className="text-xl font-bold text-yellow-400 mb-2 flex items-center gap-2">
            <Star className="w-5 h-5" /> Upcoming Placements
          </h2>
          <p className="text-gray-400 text-sm mb-4">
            These companies are expected to visit soon. Start preparing now!
          </p>
          <div className="flex flex-wrap gap-3">
            {upcoming.map((c) => (
              <Link
                key={c.id}
                to={`/prepare/${c.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:border-yellow-500/30 transition-all"
              >
                <span className="font-medium text-white">{c.name}</span>
                <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-400 text-xs">
                  Upcoming
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Domain breakdown */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-400" /> Placement by Domain
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {(["IT", "Core", "ECE"] as const).map((d) => {
              const count = placed
                .filter((c) => c.domain === d)
                .reduce((sum, c) => sum + (c.placed || 0), 0);
              const cos = placed.filter((c) => c.domain === d).length;
              return (
                <div
                  key={d}
                  className={`glass-card p-4 bg-gradient-to-br ${domainColors[d]} text-center`}
                >
                  <div className={`text-3xl font-black ${domainTextColors[d]}`}>
                    {count}
                  </div>
                  <div className="text-white font-medium">{d} Domain</div>
                  <div className="text-gray-400 text-sm">{cos} companies</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
