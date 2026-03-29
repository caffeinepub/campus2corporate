import { Filter, Plus, Users } from "lucide-react";
import { useState } from "react";

interface Opportunity {
  title: string;
  type: string;
  date: string;
  eligibility: string;
  description: string;
  applyLink: string;
  posterUrl: string;
}

const MOCK_STUDENTS = [
  { name: "Student A", branch: "CSE", domain: "IT / Software", points: 320 },
  {
    name: "Student B",
    branch: "ECE",
    domain: "ECE / Electronics",
    points: 180,
  },
  { name: "Student C", branch: "IT", domain: "IT / Software", points: 245 },
  { name: "Student D", branch: "EEE", domain: "Core Engineering", points: 90 },
  { name: "Student E", branch: "CSE", domain: "IT / Software", points: 410 },
  {
    name: "Student F",
    branch: "ECE",
    domain: "ECE / Electronics",
    points: 155,
  },
];

const OPP_TYPES = [
  "Placement Drive",
  "Workshop",
  "Hackathon",
  "Symposium",
  "Webinar",
  "Training",
  "Off-Campus Job",
];

const EMPTY_FORM: Opportunity = {
  title: "",
  type: "Placement Drive",
  date: "",
  eligibility: "",
  description: "",
  applyLink: "",
  posterUrl: "",
};

export default function Admin() {
  const role = localStorage.getItem("c2c_role") || "Student";
  const [tab, setTab] = useState<"post" | "filter">("post");
  const [opps, setOpps] = useState<Opportunity[]>(() =>
    JSON.parse(localStorage.getItem("c2c_opportunities") || "[]"),
  );
  const [form, setForm] = useState<Opportunity>(EMPTY_FORM);
  const [filterBranch, setFilterBranch] = useState("");
  const [filterDomain, setFilterDomain] = useState("");
  const [minPoints, setMinPoints] = useState("");
  const [success, setSuccess] = useState("");

  if (role !== "Admin") {
    return (
      <div className="min-h-screen bg-[#06060f] pt-24 flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="text-4xl mb-4">🔐</div>
          <h2 className="text-xl font-bold text-white mb-2">Admin Panel</h2>
          <p className="text-gray-400">
            Switch your role to Admin using the dropdown in the navigation bar.
          </p>
        </div>
      </div>
    );
  }

  const inputCls =
    "w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-500 text-sm";

  const handlePost = () => {
    if (!form.title || !form.date) return;
    const newOpps = [...opps, form];
    setOpps(newOpps);
    localStorage.setItem("c2c_opportunities", JSON.stringify(newOpps));
    setForm(EMPTY_FORM);
    setSuccess("Opportunity posted! Students will see it in Alerts.");
    setTimeout(() => setSuccess(""), 3000);
  };

  const filteredStudents = MOCK_STUDENTS.filter((s) => {
    const branchMatch = !filterBranch || s.branch === filterBranch;
    const domainMatch =
      !filterDomain ||
      s.domain.toLowerCase().includes(filterDomain.toLowerCase());
    const pointsMatch = !minPoints || s.points >= Number(minPoints);
    return branchMatch && domainMatch && pointsMatch;
  });

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-white mb-2">
            Admin <span className="grad-text">Panel</span>
          </h1>
          <p className="text-gray-400">
            Post opportunities and filter students
          </p>
        </div>

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-center">
            {success}
          </div>
        )}

        <div className="flex gap-2 mb-6">
          {(["post", "filter"] as const).map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl font-medium capitalize transition-all ${
                tab === t
                  ? "bg-blue-600 text-white"
                  : "glass-card text-gray-400"
              }`}
            >
              {t === "post" ? "📢 Post Opportunity" : "🔍 Filter Students"}
            </button>
          ))}
        </div>

        {tab === "post" && (
          <div className="grid gap-6">
            <div className="glass-card p-6">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Post Opportunity
              </h2>
              <div className="grid gap-3">
                <input
                  className={inputCls}
                  placeholder="Title *"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <select
                  className={`${inputCls} cursor-pointer`}
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {OPP_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-gray-900">
                      {t}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  className={inputCls}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <input
                  className={inputCls}
                  placeholder="Eligibility"
                  value={form.eligibility}
                  onChange={(e) =>
                    setForm({ ...form, eligibility: e.target.value })
                  }
                />
                <textarea
                  className={`${inputCls} h-24 resize-none`}
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
                <input
                  className={inputCls}
                  placeholder="Apply Link (optional)"
                  value={form.applyLink}
                  onChange={(e) =>
                    setForm({ ...form, applyLink: e.target.value })
                  }
                />
                <input
                  className={inputCls}
                  placeholder="Poster Image URL (optional)"
                  value={form.posterUrl}
                  onChange={(e) =>
                    setForm({ ...form, posterUrl: e.target.value })
                  }
                />
                <button
                  type="button"
                  onClick={handlePost}
                  disabled={!form.title || !form.date}
                  className="py-3 rounded-xl grad-btn disabled:opacity-40"
                >
                  Post to Alerts
                </button>
              </div>
            </div>
            {opps.length > 0 && (
              <div className="glass-card p-5">
                <h3 className="font-bold text-white mb-3">
                  Posted Opportunities ({opps.length})
                </h3>
                {opps.map((o) => (
                  <div
                    key={o.title + o.date}
                    className="p-3 rounded-lg bg-white/5 mb-2"
                  >
                    <div className="font-medium text-white">{o.title}</div>
                    <div className="text-gray-400 text-sm">
                      {o.type} · {o.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "filter" && (
          <div className="glass-card p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter Students
            </h2>
            <div className="grid gap-3 mb-6">
              <select
                className={`${inputCls} cursor-pointer`}
                value={filterBranch}
                onChange={(e) => setFilterBranch(e.target.value)}
              >
                <option value="" className="bg-gray-900">
                  All Branches
                </option>
                {["IT", "CSE", "ECE", "EEE", "AI/DS"].map((b) => (
                  <option key={b} value={b} className="bg-gray-900">
                    {b}
                  </option>
                ))}
              </select>
              <input
                className={inputCls}
                placeholder="Domain filter (e.g., IT, ECE, Core)"
                value={filterDomain}
                onChange={(e) => setFilterDomain(e.target.value)}
              />
              <input
                type="number"
                className={inputCls}
                placeholder="Minimum points"
                value={minPoints}
                onChange={(e) => setMinPoints(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-white font-medium">
                {filteredStudents.length} students match
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    {["Name", "Branch", "Domain", "Points"].map((h) => (
                      <th
                        key={h}
                        className="text-left px-3 py-2 text-gray-400 text-sm font-medium"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr
                      key={s.name}
                      className="border-b border-white/5 hover:bg-white/5"
                    >
                      <td className="px-3 py-2 text-white font-medium">
                        {s.name}
                      </td>
                      <td className="px-3 py-2 text-gray-400">{s.branch}</td>
                      <td className="px-3 py-2 text-gray-400 text-sm">
                        {s.domain}
                      </td>
                      <td className="px-3 py-2 text-yellow-400 font-bold">
                        {s.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
