import { Flame, Star, Trophy } from "lucide-react";

const DEMO_STUDENTS = [
  {
    rank: 1,
    name: "Priya Sharma",
    branch: "CSE",
    company: "TCS",
    points: 485,
    level: "Placement Ready",
    streak: 21,
  },
  {
    rank: 2,
    name: "Kavitha R",
    branch: "IT",
    company: "Infosys",
    points: 420,
    level: "Placement Ready",
    streak: 18,
  },
  {
    rank: 3,
    name: "Sneha M",
    branch: "ECE",
    company: "Tata Electronics",
    points: 395,
    level: "Intermediate",
    streak: 15,
  },
  {
    rank: 4,
    name: "Deepika S",
    branch: "CSE",
    company: "Zoho",
    points: 340,
    level: "Intermediate",
    streak: 12,
  },
  {
    rank: 5,
    name: "Anitha K",
    branch: "IT",
    company: "Tech Mahindra",
    points: 295,
    level: "Intermediate",
    streak: 9,
  },
  {
    rank: 6,
    name: "Ranjitha P",
    branch: "EEE",
    company: "Caterpillar",
    points: 250,
    level: "Intermediate",
    streak: 7,
  },
  {
    rank: 7,
    name: "Meena T",
    branch: "AI/DS",
    company: "Deloitte",
    points: 215,
    level: "Beginner",
    streak: 5,
  },
  {
    rank: 8,
    name: "Lavanya G",
    branch: "ECE",
    company: "Pentagon Space",
    points: 180,
    level: "Beginner",
    streak: 3,
  },
];

const rankColors = ["text-yellow-400", "text-gray-300", "text-orange-400"];
const rankBg = [
  "bg-yellow-500/20 border-yellow-500/30",
  "bg-gray-500/20 border-gray-500/30",
  "bg-orange-500/20 border-orange-500/30",
];

export default function Leaderboard() {
  const myPoints = Number(localStorage.getItem("c2c_points") || "0");
  const _myStreak = Number(localStorage.getItem("c2c_streak") || "0");
  const myBranch = localStorage.getItem("c2c_branch") || "IT";
  const myCompany = localStorage.getItem("c2c_company") || "TCS";

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm mb-4">
            <Trophy className="w-3.5 h-3.5" /> Top Performers
          </div>
          <h1 className="text-4xl font-black text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">
            Compete with peers. Earn points. Climb the ranks.
          </p>
        </div>

        {/* Top 3 podium */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {DEMO_STUDENTS.slice(0, 3).map((s, i) => (
            <div
              key={s.rank}
              className={`glass-card p-5 text-center border ${rankBg[i]} ${i === 0 ? "order-2" : i === 1 ? "order-1" : "order-3"}`}
            >
              <div className={`text-3xl font-black ${rankColors[i]} mb-1`}>
                #{s.rank}
              </div>
              <Trophy className={`w-6 h-6 mx-auto mb-2 ${rankColors[i]}`} />
              <div className="font-bold text-white text-sm">{s.name}</div>
              <div className="text-gray-400 text-xs mb-2">
                {s.branch} · {s.company}
              </div>
              <div className={`text-2xl font-black ${rankColors[i]}`}>
                {s.points}
              </div>
              <div className="text-xs text-gray-500">points</div>
              <div className="flex items-center justify-center gap-1 mt-2 text-orange-400 text-xs">
                <Flame className="w-3.5 h-3.5" />
                {s.streak} day streak
              </div>
            </div>
          ))}
        </div>

        {/* Full leaderboard */}
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <h2 className="font-bold text-white">Full Rankings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium">
                    Rank
                  </th>
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium">
                    Student
                  </th>
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium hidden sm:table-cell">
                    Branch
                  </th>
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium hidden md:table-cell">
                    Target
                  </th>
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium">
                    Points
                  </th>
                  <th className="text-left px-4 py-3 text-gray-400 text-sm font-medium hidden sm:table-cell">
                    Level
                  </th>
                </tr>
              </thead>
              <tbody>
                {DEMO_STUDENTS.map((s, i) => (
                  <tr
                    key={s.rank}
                    className="border-b border-white/5 hover:bg-white/5 transition-all"
                  >
                    <td className="px-4 py-3">
                      <span
                        className={`font-bold ${i < 3 ? rankColors[i] : "text-gray-400"}`}
                      >
                        #{s.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-white">
                      {s.name}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-sm hidden sm:table-cell">
                      {s.branch}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-sm hidden md:table-cell">
                      {s.company}
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-yellow-400 font-bold">
                        <Star className="w-3.5 h-3.5" />
                        {s.points}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${
                          s.level === "Placement Ready"
                            ? "bg-green-500/20 text-green-400"
                            : s.level === "Intermediate"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-gray-500/20 text-gray-400"
                        }`}
                      >
                        {s.level}
                      </span>
                    </td>
                  </tr>
                ))}
                {/* User row */}
                {myPoints > 0 && (
                  <tr className="bg-blue-500/10 border-t-2 border-blue-500/30">
                    <td className="px-4 py-3 font-bold text-blue-400">You</td>
                    <td className="px-4 py-3 font-medium text-white">You</td>
                    <td className="px-4 py-3 text-gray-400 text-sm hidden sm:table-cell">
                      {myBranch}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-sm hidden md:table-cell">
                      {myCompany}
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-yellow-400 font-bold">
                        <Star className="w-3.5 h-3.5" />
                        {myPoints}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="px-2 py-0.5 rounded-full text-xs bg-blue-500/20 text-blue-400">
                        {myPoints < 100
                          ? "Beginner"
                          : myPoints < 250
                            ? "Intermediate"
                            : "Placement Ready"}
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Point Guide */}
        <div className="mt-6 glass-card p-6">
          <h3 className="font-bold text-white mb-4">How to Earn Points</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Complete a Skill", pts: "+10", color: "text-blue-400" },
              {
                label: "Upload Certificate",
                pts: "+20",
                color: "text-purple-400",
              },
              {
                label: "GitHub / Project",
                pts: "+25",
                color: "text-green-400",
              },
              { label: "Daily Practice", pts: "+5", color: "text-yellow-400" },
            ].map((p) => (
              <div
                key={p.label}
                className="text-center p-3 rounded-xl bg-white/5"
              >
                <div className={`text-2xl font-black ${p.color}`}>{p.pts}</div>
                <div className="text-gray-400 text-xs mt-1">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
