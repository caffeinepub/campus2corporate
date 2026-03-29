import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCompanyById } from "../data/companies";
import {
  CERTIFICATIONS,
  CORE_SKILLS,
  HR_QUESTIONS,
  IT_SKILLS,
  PROJECTS,
  TECHNICAL_QUESTIONS,
} from "../data/skills";

const MCQ_QUESTIONS = [
  {
    q: "What does OOP stand for?",
    opts: [
      "Object Oriented Programming",
      "Open Office Program",
      "Ordered Object Processing",
      "None",
    ],
    ans: 0,
  },
  {
    q: "Which data structure uses LIFO?",
    opts: ["Queue", "Stack", "Tree", "Graph"],
    ans: 1,
  },
  {
    q: "What is the time complexity of binary search?",
    opts: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    ans: 1,
  },
  {
    q: "SQL stands for?",
    opts: [
      "Structured Query Language",
      "Simple Query Logic",
      "Standard Query List",
      "None",
    ],
    ans: 0,
  },
  {
    q: "Which is NOT a programming paradigm?",
    opts: ["OOP", "Functional", "Binary", "Procedural"],
    ans: 2,
  },
];

const PREP_PLAN = [
  {
    week: "Week 1",
    focus: "Learn Basics + Aptitude",
    tasks: [
      "Study core programming concepts",
      "Practice 20 aptitude questions daily",
      "Complete 1 beginner certification",
    ],
  },
  {
    week: "Week 2",
    focus: "Practice Coding",
    tasks: [
      "Solve 10 DSA problems daily",
      "Study DBMS and OS fundamentals",
      "Attempt mock aptitude test",
    ],
  },
  {
    week: "Week 3",
    focus: "Build a Project",
    tasks: [
      "Complete one intermediate project",
      "Push to GitHub with README",
      "Study interview patterns",
    ],
  },
  {
    week: "Week 4",
    focus: "Mock Interviews",
    tasks: [
      "Attempt 25 HR questions",
      "Do 3 mock technical interviews",
      "Review weak areas",
    ],
  },
];

const TABS = [
  "Overview",
  "Skills Required",
  "Certifications & Projects",
  "Interview Process",
  "Practice",
  "Staff Tips",
];

const DEMO_TIPS = [
  {
    name: "Placement Trainer",
    tip: "Focus on DSA and DBMS fundamentals before attending interviews.",
  },
  {
    name: "Sr. Faculty",
    tip: "Practice 20 aptitude questions daily for at least 3 weeks before the drive.",
  },
  {
    name: "Industry Mentor",
    tip: "Build one real project and push it to GitHub. Interviewers always ask about your projects.",
  },
];

export default function CompanyPrep() {
  const { companyId } = useParams<{ companyId: string }>();
  const company = getCompanyById(companyId || "");
  const [activeTab, setActiveTab] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);
  const [tipText, setTipText] = useState("");
  const [staffName, setStaffName] = useState("");
  const [tips, setTips] = useState<{ name: string; tip: string }[]>(() =>
    JSON.parse(localStorage.getItem(`c2c_tips_${companyId}`) || "[]"),
  );

  const role = localStorage.getItem("c2c_role") || "Student";
  const isCore = company?.domain === "Core" || company?.domain === "ECE";
  const skills = isCore ? CORE_SKILLS : IT_SKILLS;

  const mcqScore = MCQ_QUESTIONS.filter(
    (q, i) => mcqAnswers[i] === q.ans,
  ).length;

  const addTip = () => {
    if (!tipText.trim()) return;
    const newTips = [
      ...tips,
      { name: staffName || "Placement Staff", tip: tipText },
    ];
    setTips(newTips);
    localStorage.setItem(`c2c_tips_${companyId}`, JSON.stringify(newTips));
    setTipText("");
    setStaffName("");
  };

  if (!company) {
    return (
      <div className="min-h-screen bg-[#06060f] pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Company not found
          </h2>
          <Link to="/companies" className="text-blue-400 hover:underline">
            ← Back to Companies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/companies"
          className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Companies
        </Link>
        <div className="glass-card p-6 mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-white">{company.name}</h1>
            <p className="text-gray-400 mt-1">
              {company.role} · {company.salary}
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm">
              {company.domain}
            </span>
            {company.placed && (
              <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-sm">
                {company.placed} Placed
              </span>
            )}
            {company.upcoming && (
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-sm">
                Upcoming
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto mb-6 pb-1">
          {TABS.map((tab, i) => (
            <button
              type="button"
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === i
                  ? "bg-blue-600 text-white"
                  : "glass-card text-gray-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: "Role", value: company.role || "Graduate Engineer" },
              { label: "Package", value: company.salary || "3-6 LPA" },
              {
                label: "Hiring Type",
                value: company.type || "On-Campus + Off-Campus",
              },
              { label: "Domain", value: company.domain },
              {
                label: "Eligibility",
                value: "60% in 10th, 12th, Degree | No active arrears",
              },
              { label: "Interview Rounds", value: "Aptitude → Technical → HR" },
            ].map((r) => (
              <div key={r.label} className="glass-card p-4">
                <div className="text-xs text-gray-500 mb-1">{r.label}</div>
                <div className="font-semibold text-white">{r.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 1 && (
          <div className="grid gap-4">
            {[...new Set(skills.map((s) => s.category))].map((cat) => (
              <div key={cat} className="glass-card p-5">
                <h3 className="font-bold text-white mb-3">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((s) => (
                      <span
                        key={s.id}
                        className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-sm border border-white/10"
                      >
                        {s.name}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="grid gap-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">
                📜 Certifications
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.level} className="glass-card p-4">
                    <div className="font-semibold text-blue-400 mb-2">
                      {c.level}
                    </div>
                    <ul className="text-gray-400 text-sm space-y-1">
                      {c.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-4">🛠️ Projects</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {PROJECTS.map((p) => (
                  <div key={p.level} className="glass-card p-4">
                    <div className="font-semibold text-purple-400 mb-2">
                      {p.level}
                    </div>
                    <ul className="text-gray-400 text-sm space-y-1">
                      {p.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-purple-400 mt-0.5">›</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="grid gap-6">
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  round: "Round 1",
                  title: "Aptitude Test",
                  color: "text-blue-400",
                  topics: [
                    "Quantitative Aptitude",
                    "Logical Reasoning",
                    "Verbal Ability",
                    "Puzzles",
                  ],
                },
                {
                  round: "Round 2",
                  title: "Technical Interview",
                  color: "text-purple-400",
                  topics: [
                    "Coding & DSA",
                    "Core Subject Questions",
                    "Project Explanation",
                    "Problem Solving",
                  ],
                },
                {
                  round: "Round 3",
                  title: "HR Interview",
                  color: "text-green-400",
                  topics: [
                    "Tell me about yourself",
                    "Strengths & Weaknesses",
                    "Career Goals",
                    "Company Knowledge",
                  ],
                },
              ].map((r) => (
                <div key={r.round} className="glass-card p-5">
                  <div className="text-xs text-gray-500 mb-1">{r.round}</div>
                  <div className={`font-bold ${r.color} mb-3`}>{r.title}</div>
                  <ul className="space-y-1">
                    {r.topics.map((t) => (
                      <li
                        key={t}
                        className="text-gray-400 text-sm flex items-start gap-2"
                      >
                        <span className="text-blue-400 mt-0.5">›</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-4">
                📅 4-Week Prep Plan
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {PREP_PLAN.map((w) => (
                  <div key={w.week} className="glass-card p-4">
                    <div className="font-bold text-white mb-0.5">{w.week}</div>
                    <div className="text-blue-400 text-sm mb-3">{w.focus}</div>
                    <ul className="space-y-1">
                      {w.tasks.map((t) => (
                        <li
                          key={t}
                          className="text-gray-400 text-sm flex items-start gap-2"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 4 && (
          <div className="grid gap-6">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                🎓 Quick MCQ Quiz
              </h2>
              {MCQ_QUESTIONS.map((q, i) => (
                <div key={q.q} className="mb-4">
                  <p className="text-white font-medium mb-2">
                    {i + 1}. {q.q}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {q.opts.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() =>
                          !mcqSubmitted &&
                          setMcqAnswers((prev) => ({
                            ...prev,
                            [i]: q.opts.indexOf(opt),
                          }))
                        }
                        className={`p-2 rounded-lg border text-sm text-left transition-all ${
                          mcqSubmitted
                            ? q.opts.indexOf(opt) === q.ans
                              ? "border-green-500 bg-green-500/20 text-green-400"
                              : mcqAnswers[i] === q.opts.indexOf(opt)
                                ? "border-red-500 bg-red-500/20 text-red-400"
                                : "border-white/10 text-gray-500"
                            : mcqAnswers[i] === q.opts.indexOf(opt)
                              ? "border-blue-500 bg-blue-500/20 text-white"
                              : "border-white/10 text-gray-400 hover:border-white/30"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {!mcqSubmitted ? (
                <button
                  type="button"
                  onClick={() => setMcqSubmitted(true)}
                  className="w-full py-2.5 rounded-xl grad-btn"
                >
                  Submit Quiz
                </button>
              ) : (
                <div className="text-center py-2">
                  <span className="text-2xl font-black text-white">
                    {mcqScore}/{MCQ_QUESTIONS.length}
                  </span>
                  <span className="text-gray-400 ml-2">Score</span>
                </div>
              )}
            </div>
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                🗣️ HR Questions Bank
              </h2>
              <div className="grid gap-2">
                {HR_QUESTIONS.map((q, i) => (
                  <div
                    key={q}
                    className="p-3 rounded-lg bg-white/5 text-gray-300 text-sm"
                  >
                    {i + 1}. {q}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                💻 Technical Questions
              </h2>
              <div className="grid gap-2">
                {TECHNICAL_QUESTIONS.map((q, i) => (
                  <div
                    key={q}
                    className="p-3 rounded-lg bg-white/5 text-gray-300 text-sm"
                  >
                    {i + 1}. {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 5 && (
          <div className="grid gap-4">
            {(role === "Staff" || role === "Admin") && (
              <div className="glass-card p-5">
                <h3 className="font-bold text-white mb-4">Add Training Tip</h3>
                <input
                  type="text"
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  placeholder="Your name (e.g., Placement Trainer)"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-500 text-sm mb-3"
                />
                <textarea
                  value={tipText}
                  onChange={(e) => setTipText(e.target.value)}
                  placeholder={`Add a tip for ${company.name} preparation...`}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-500 text-sm mb-3 h-24 resize-none"
                />
                <button
                  type="button"
                  onClick={addTip}
                  disabled={!tipText.trim()}
                  className="w-full py-2 rounded-lg grad-btn disabled:opacity-40"
                >
                  Post Tip
                </button>
              </div>
            )}
            <div>
              <h3 className="font-bold text-white mb-4">
                Faculty Recommendations
              </h3>
              {tips.length > 0 ? (
                tips.map((t) => (
                  <div key={t.tip} className="glass-card p-4 mb-3">
                    <div className="font-medium text-blue-400 text-sm mb-1">
                      {t.name}
                    </div>
                    <p className="text-gray-300">{t.tip}</p>
                  </div>
                ))
              ) : (
                <>
                  <div className="glass-card p-4 mb-2 text-center text-gray-500 text-sm">
                    No custom tips yet. Showing default guidance:
                  </div>
                  {DEMO_TIPS.map((t) => (
                    <div
                      key={t.name}
                      className="glass-card p-4 mb-3 border-l-4 border-blue-500/40"
                    >
                      <div className="font-medium text-blue-400 text-sm mb-1">
                        {t.name}
                      </div>
                      <p className="text-gray-300">{t.tip}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
