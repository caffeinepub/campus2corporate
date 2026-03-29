import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Flame,
  Star,
  Target,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CORE_SKILLS, IT_SKILLS } from "../data/skills";

export default function Dashboard() {
  const _branch = localStorage.getItem("c2c_branch") || "";
  const domain = localStorage.getItem("c2c_domain") || "";
  const company = localStorage.getItem("c2c_company") || "";
  const points = Number(localStorage.getItem("c2c_points") || "0");
  const streak = Number(localStorage.getItem("c2c_streak") || "0");
  const completed: number[] = JSON.parse(
    localStorage.getItem("c2c_completed_skills") || "[]",
  );
  const dailyGoals: string[] = JSON.parse(
    localStorage.getItem("c2c_daily_goals") || "[]",
  );

  const isCore =
    domain.toLowerCase().includes("core") ||
    domain.toLowerCase().includes("ece") ||
    domain.toLowerCase().includes("elec");
  const skills = isCore ? CORE_SKILLS : IT_SKILLS;
  const totalSkills = skills.length;
  const completedCount = completed.filter((id) =>
    skills.find((s) => s.id === id),
  ).length;
  const readinessPct =
    totalSkills > 0 ? Math.round((completedCount / totalSkills) * 100) : 0;
  const level =
    readinessPct < 33
      ? "Beginner"
      : readinessPct < 66
        ? "Intermediate"
        : "Placement Ready";
  const levelColor =
    readinessPct < 33
      ? "text-yellow-400"
      : readinessPct < 66
        ? "text-blue-400"
        : "text-green-400";

  const categories = [...new Set(skills.map((s) => s.category))];
  const weakAreas = categories.filter((cat) => {
    const catSkills = skills.filter((s) => s.category === cat);
    const catCompleted = catSkills.filter((s) =>
      completed.includes(s.id),
    ).length;
    return catCompleted / catSkills.length < 0.5;
  });

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white">
            Your <span className="grad-text">Dashboard</span>
          </h1>
          <p className="text-gray-400 mt-1">
            {company
              ? `Preparing for ${company}`
              : "Set your target company to get started"}
          </p>
        </div>

        {!company && (
          <div className="glass-card p-6 mb-6 bg-blue-500/10 border-blue-500/20">
            <p className="text-blue-300 mb-3">
              You haven\'t selected a target company yet. Start your journey to
              get personalized guidance.
            </p>
            <Link
              to="/journey"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg grad-btn text-sm"
            >
              Start Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Readiness */}
          <div className="glass-card p-5 text-center">
            <div className="relative w-16 h-16 mx-auto mb-2">
              <svg
                aria-hidden="true"
                className="w-16 h-16 -rotate-90"
                viewBox="0 0 64 64"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="6"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="url(#rd)"
                  strokeWidth="6"
                  strokeDasharray={`${(2 * Math.PI * 26 * readinessPct) / 100} ${2 * Math.PI * 26}`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="rd" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-sm font-black text-white">
                {readinessPct}%
              </div>
            </div>
            <div className="text-xs text-gray-400">Readiness</div>
          </div>
          <div className="glass-card p-5 text-center">
            <div className={`text-3xl font-black ${levelColor} mb-1`}>
              {level.split(" ")[0]}
            </div>
            <div className="text-xs text-gray-400">Level</div>
          </div>
          <div className="glass-card p-5 text-center">
            <div className="text-3xl font-black text-yellow-400 flex items-center justify-center gap-1 mb-1">
              <Star className="w-5 h-5" />
              {points}
            </div>
            <div className="text-xs text-gray-400">Points</div>
          </div>
          <div className="glass-card p-5 text-center">
            <div className="text-3xl font-black text-orange-400 flex items-center justify-center gap-1 mb-1">
              <Flame className="w-5 h-5" />
              {streak}
            </div>
            <div className="text-xs text-gray-400">Day Streak</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Skills Breakdown */}
          <div className="glass-card p-6">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              Skills Progress
            </h3>
            <div className="grid gap-3">
              {categories.map((cat) => {
                const catSkills = skills.filter((s) => s.category === cat);
                const catDone = catSkills.filter((s) =>
                  completed.includes(s.id),
                ).length;
                const pct = Math.round((catDone / catSkills.length) * 100);
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{cat}</span>
                      <span className="text-gray-500">
                        {catDone}/{catSkills.length}
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Goals + Quick Links */}
          <div className="grid gap-4">
            <div className="glass-card p-6">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-green-400" />
                Today\'s Goals
              </h3>
              <div className="grid gap-2">
                {[
                  { key: "skill", label: "Complete 1 Skill" },
                  { key: "cert", label: "Upload Certificate" },
                  { key: "practice", label: "Do 1 Practice" },
                ].map((g) => (
                  <div
                    key={g.key}
                    className={`flex items-center gap-3 p-3 rounded-lg ${dailyGoals.includes(g.key) ? "bg-green-500/10 text-green-400" : "bg-white/5 text-gray-400"}`}
                  >
                    {dailyGoals.includes(g.key) ? (
                      <CheckCircle className="w-4 h-4 shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-600 shrink-0" />
                    )}
                    {g.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Areas */}
            {weakAreas.length > 0 && (
              <div className="glass-card p-5 bg-red-500/5 border-red-500/20">
                <h3 className="font-bold text-red-400 mb-3">
                  Areas to Improve
                </h3>
                <div className="flex flex-wrap gap-2">
                  {weakAreas.map((a) => (
                    <span
                      key={a}
                      className="px-2 py-1 rounded-lg bg-red-500/10 text-red-400 text-xs border border-red-500/20"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Links */}
            <div className="glass-card p-5">
              <h3 className="font-bold text-white mb-3">Quick Actions</h3>
              <div className="grid gap-2">
                {[
                  {
                    to: "/skills",
                    label: "Go to Skills",
                    icon: <BookOpen className="w-4 h-4" />,
                  },
                  {
                    to: "/leaderboard",
                    label: "View Leaderboard",
                    icon: <Trophy className="w-4 h-4" />,
                  },
                  {
                    to: "/alerts",
                    label: "Check Alerts",
                    icon: <Target className="w-4 h-4" />,
                  },
                ].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-sm transition-all"
                  >
                    {l.icon}
                    {l.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-auto" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
