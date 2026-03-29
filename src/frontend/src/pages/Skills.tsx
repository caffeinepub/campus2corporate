import { CheckCircle, Flame, Star, Trophy, Upload, X } from "lucide-react";
import { useState } from "react";
import { CORE_SKILLS, IT_SKILLS } from "../data/skills";

type ProofType = "certificate" | "course" | "github" | "screenshot";

const POINT_MAP = { certificate: 20, course: 10, github: 25, screenshot: 10 };

export default function Skills() {
  const savedCompany = localStorage.getItem("c2c_company") || "";
  const savedDomain = localStorage.getItem("c2c_domain") || "";
  const isCore =
    savedDomain.toLowerCase().includes("core") ||
    savedDomain.toLowerCase().includes("ece") ||
    savedDomain.toLowerCase().includes("elec") ||
    savedDomain.toLowerCase().includes("mech");
  const skills = isCore ? CORE_SKILLS : IT_SKILLS;

  const [completed, setCompleted] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem("c2c_completed_skills") || "[]"),
  );
  const [points, setPoints] = useState(() =>
    Number(localStorage.getItem("c2c_points") || "0"),
  );
  const [streak, setStreak] = useState(() =>
    Number(localStorage.getItem("c2c_streak") || "0"),
  );
  const [dailyGoals, setDailyGoals] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("c2c_daily_goals") || "[]"),
  );
  const [proofModal, setProofModal] = useState<{
    skillId: number;
    skillName: string;
  } | null>(null);
  const [proofType, setProofType] = useState<ProofType>("certificate");
  const [proofValue, setProofValue] = useState("");

  const totalSkills = skills.length;
  const completedCount = completed.filter((id) =>
    skills.find((s) => s.id === id),
  ).length;
  const progressPct =
    totalSkills > 0 ? Math.round((completedCount / totalSkills) * 100) : 0;
  const level =
    progressPct < 33
      ? "Beginner"
      : progressPct < 66
        ? "Intermediate"
        : "Placement Ready";
  const levelColor =
    progressPct < 33
      ? "text-yellow-400"
      : progressPct < 66
        ? "text-blue-400"
        : "text-green-400";

  const handleProofSubmit = () => {
    if (!proofValue.trim() || !proofModal) return;
    const pts = POINT_MAP[proofType];
    const newCompleted = [...completed, proofModal.skillId];
    const newPoints = points + pts + 10;
    setCompleted(newCompleted);
    setPoints(newPoints);
    localStorage.setItem("c2c_completed_skills", JSON.stringify(newCompleted));
    localStorage.setItem("c2c_points", String(newPoints));
    if (!dailyGoals.includes("skill")) {
      const newGoals = [...dailyGoals, "skill"];
      setDailyGoals(newGoals);
      localStorage.setItem("c2c_daily_goals", JSON.stringify(newGoals));
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem("c2c_streak", String(newStreak));
    }
    setProofModal(null);
    setProofValue("");
  };

  const handleDailyGoal = (goal: string, pts: number) => {
    if (dailyGoals.includes(goal)) return;
    const newGoals = [...dailyGoals, goal];
    const newPoints = points + pts;
    setDailyGoals(newGoals);
    setPoints(newPoints);
    localStorage.setItem("c2c_daily_goals", JSON.stringify(newGoals));
    localStorage.setItem("c2c_points", String(newPoints));
  };

  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-2">
            Your <span className="grad-text">Skills</span>
          </h1>
          <p className="text-gray-400">
            {savedCompany
              ? `Preparing for ${savedCompany}`
              : "Track and prove your skills"}
          </p>
        </div>

        {/* Progress Card */}
        <div className="glass-card p-6 mb-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <svg
                aria-hidden="true"
                className="w-20 h-20 -rotate-90"
                viewBox="0 0 80 80"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="url(#prog)"
                  strokeWidth="8"
                  strokeDasharray={`${(2 * Math.PI * 34 * progressPct) / 100} ${2 * Math.PI * 34}`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="prog" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-black text-white">
                  {progressPct}%
                </span>
              </div>
            </div>
            <div className="text-xs text-gray-400">Progress</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-black ${levelColor} mb-1`}>
              {level}
            </div>
            <div className="text-xs text-gray-400">Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-yellow-400 flex items-center justify-center gap-1 mb-1">
              <Star className="w-5 h-5" />
              {points}
            </div>
            <div className="text-xs text-gray-400">Points</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-orange-400 flex items-center justify-center gap-1 mb-1">
              <Flame className="w-5 h-5" />
              {streak}
            </div>
            <div className="text-xs text-gray-400">Day Streak</div>
          </div>
        </div>

        {/* Daily Goal */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" /> Daily Goal
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { key: "skill", label: "1 Skill Completed", pts: 5 },
              { key: "cert", label: "1 Certificate Upload", pts: 5 },
              { key: "practice", label: "1 Practice Done", pts: 5 },
            ].map((g) => (
              <button
                type="button"
                key={g.key}
                onClick={() => handleDailyGoal(g.key, g.pts)}
                className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                  dailyGoals.includes(g.key)
                    ? "border-green-500/50 bg-green-500/20 text-green-400"
                    : "border-white/10 bg-white/5 text-gray-300 hover:border-white/30"
                }`}
              >
                {dailyGoals.includes(g.key) ? (
                  <CheckCircle className="w-4 h-4 mx-auto mb-1" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-gray-500 mx-auto mb-1" />
                )}
                {g.label}
                <div className="text-xs opacity-70">+{g.pts} pts</div>
              </button>
            ))}
          </div>
        </div>

        {/* Proof System Info */}
        <div className="glass-card p-4 mb-6 border-l-4 border-orange-500/50 bg-orange-500/5">
          <div className="font-bold text-orange-400 mb-1">
            📎 No Proof = No Progress
          </div>
          <div className="text-gray-400 text-sm">
            To mark a skill complete, upload: Certificate · Course Link · GitHub
            Link · Project Screenshot
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs">
            <span className="text-green-400">Skill +10pts</span>
            <span className="text-blue-400">Certificate +20pts</span>
            <span className="text-purple-400">Project/GitHub +25pts</span>
            <span className="text-yellow-400">Practice +5pts</span>
          </div>
        </div>

        {/* Skills by Category */}
        {categories.map((cat) => (
          <div key={cat} className="glass-card p-6 mb-4">
            <h3 className="font-bold text-white mb-4">{cat}</h3>
            <div className="grid gap-2">
              {skills
                .filter((s) => s.category === cat)
                .map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      {completed.includes(skill.id) ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-600" />
                      )}
                      <span
                        className={`font-medium ${completed.includes(skill.id) ? "text-green-400 line-through opacity-60" : "text-white"}`}
                      >
                        {skill.name}
                      </span>
                    </div>
                    {!completed.includes(skill.id) && (
                      <button
                        type="button"
                        onClick={() => {
                          setProofModal({
                            skillId: skill.id,
                            skillName: skill.name,
                          });
                          setProofType("certificate");
                          setProofValue("");
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs hover:bg-blue-500/30 transition-all"
                      >
                        <Upload className="w-3.5 h-3.5" /> Upload Proof
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Proof Modal */}
      {proofModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="glass-card p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white">
                Upload Proof: {proofModal.skillName}
              </h3>
              <button
                type="button"
                onClick={() => setProofModal(null)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {(
                ["certificate", "course", "github", "screenshot"] as ProofType[]
              ).map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setProofType(t)}
                  className={`p-2 rounded-lg border text-sm capitalize ${
                    proofType === t
                      ? "border-blue-500 bg-blue-500/20 text-blue-400"
                      : "border-white/10 text-gray-400 hover:border-white/30"
                  }`}
                >
                  {t === "certificate"
                    ? "📜 Certificate"
                    : t === "course"
                      ? "🎓 Course Link"
                      : t === "github"
                        ? "💻 GitHub"
                        : "📸 Screenshot"}
                  <div className="text-xs opacity-60">+{POINT_MAP[t]}pts</div>
                </button>
              ))}
            </div>
            <input
              type="text"
              value={proofValue}
              onChange={(e) => setProofValue(e.target.value)}
              placeholder={
                proofType === "certificate"
                  ? "Paste certificate URL..."
                  : proofType === "github"
                    ? "https://github.com/..."
                    : "Paste link or description..."
              }
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-500 text-sm mb-4"
            />
            <button
              type="button"
              onClick={handleProofSubmit}
              disabled={!proofValue.trim()}
              className="w-full py-2.5 rounded-lg grad-btn disabled:opacity-40"
            >
              Submit Proof & Earn Points
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
