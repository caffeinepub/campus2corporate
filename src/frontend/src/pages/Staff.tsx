import { Calendar, Clock, Link as LinkIcon, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { ALL_COMPANIES } from "../data/companies";

const SESSION_TYPES = [
  "Workshop",
  "Hackathon",
  "Webinar",
  "Live Guidance",
  "Placement Drive",
  "Symposium",
  "Training",
  "Mock Interview",
];

interface Session {
  title: string;
  type: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  meetLink: string;
  posterUrl: string;
}

const EMPTY_SESSION: Session = {
  title: "",
  type: "Workshop",
  date: "",
  time: "",
  venue: "",
  description: "",
  meetLink: "",
  posterUrl: "",
};

export default function Staff() {
  const role = localStorage.getItem("c2c_role") || "Student";
  const [sessions, setSessions] = useState<Session[]>(() =>
    JSON.parse(localStorage.getItem("c2c_sessions") || "[]"),
  );
  const [form, setForm] = useState<Session>(EMPTY_SESSION);
  const [tipForm, setTipForm] = useState({ company: "", tip: "", name: "" });
  const [tab, setTab] = useState<"sessions" | "tips">("sessions");
  const [success, setSuccess] = useState("");

  const handleSessionSubmit = () => {
    if (!form.title || !form.date) return;
    const newSessions = [...sessions, form];
    setSessions(newSessions);
    localStorage.setItem("c2c_sessions", JSON.stringify(newSessions));
    setForm(EMPTY_SESSION);
    setSuccess("Session scheduled! Students will see it in Alerts.");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleTipSubmit = () => {
    if (!tipForm.tip || !tipForm.company) return;
    const key = `c2c_tips_${tipForm.company.toLowerCase().replace(/\s/g, "")}`;
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    localStorage.setItem(
      key,
      JSON.stringify([
        ...existing,
        { name: tipForm.name || "Staff", tip: tipForm.tip },
      ]),
    );
    setTipForm({ company: "", tip: "", name: "" });
    setSuccess("Tip added to company preparation page!");
    setTimeout(() => setSuccess(""), 3000);
  };

  if (role === "Student") {
    return (
      <div className="min-h-screen bg-[#06060f] pt-24 flex items-center justify-center px-4">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="text-4xl mb-4">🔒</div>
          <h2 className="text-xl font-bold text-white mb-2">Staff Panel</h2>
          <p className="text-gray-400">
            Switch your role to Staff or Admin using the dropdown in the
            navigation bar to access this panel.
          </p>
        </div>
      </div>
    );
  }

  const inputCls =
    "w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-500 text-sm";

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-white mb-2">
            Staff <span className="grad-text">Panel</span>
          </h1>
          <p className="text-gray-400">
            Add training tips and schedule sessions for students
          </p>
        </div>

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 font-medium text-center">
            {success}
          </div>
        )}

        <div className="flex gap-2 mb-6">
          {(["sessions", "tips"] as const).map((t) => (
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
              {t === "sessions" ? "📅 Schedule Session" : "💡 Add Training Tip"}
            </button>
          ))}
        </div>

        {tab === "sessions" && (
          <div className="grid gap-6">
            <div className="glass-card p-6">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Schedule a Session
              </h2>
              <div className="grid gap-3">
                <input
                  className={inputCls}
                  placeholder="Session Title *"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <select
                  className={`${inputCls} cursor-pointer`}
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {SESSION_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-gray-900">
                      {t}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                    <input
                      type="date"
                      className={`${inputCls} pl-9`}
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                    <input
                      type="time"
                      className={`${inputCls} pl-9`}
                      value={form.time}
                      onChange={(e) =>
                        setForm({ ...form, time: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                  <input
                    className={`${inputCls} pl-9`}
                    placeholder="Venue / Online"
                    value={form.venue}
                    onChange={(e) =>
                      setForm({ ...form, venue: e.target.value })
                    }
                  />
                </div>
                <textarea
                  className={`${inputCls} h-24 resize-none`}
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                  <input
                    className={`${inputCls} pl-9`}
                    placeholder="Google Meet Link (optional)"
                    value={form.meetLink}
                    onChange={(e) =>
                      setForm({ ...form, meetLink: e.target.value })
                    }
                  />
                </div>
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
                  onClick={handleSessionSubmit}
                  disabled={!form.title || !form.date}
                  className="py-3 rounded-xl grad-btn disabled:opacity-40"
                >
                  Schedule Session
                </button>
              </div>
            </div>

            {sessions.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="font-bold text-white mb-4">
                  Scheduled Sessions ({sessions.length})
                </h3>
                <div className="grid gap-3">
                  {sessions.map((s) => (
                    <div
                      key={s.title + s.date}
                      className="p-4 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-white">
                            {s.title}
                          </div>
                          <div className="text-gray-400 text-sm mt-0.5">
                            {s.date}
                            {s.time && ` · ${s.time}`}
                            {s.venue && ` · ${s.venue}`}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-xs border border-blue-500/30">
                          {s.type}
                        </span>
                      </div>
                      {s.meetLink && (
                        <a
                          href={s.meetLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs text-green-400 hover:underline"
                        >
                          <LinkIcon className="w-3 h-3" />
                          Join Meeting
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "tips" && (
          <div className="glass-card p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Training Tip
            </h2>
            <div className="grid gap-3">
              <input
                className={inputCls}
                placeholder="Your Name"
                value={tipForm.name}
                onChange={(e) =>
                  setTipForm({ ...tipForm, name: e.target.value })
                }
              />
              <select
                className={`${inputCls} cursor-pointer`}
                value={tipForm.company}
                onChange={(e) =>
                  setTipForm({ ...tipForm, company: e.target.value })
                }
              >
                <option value="" className="bg-gray-900">
                  Select Company *
                </option>
                {ALL_COMPANIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-gray-900">
                    {c.name}
                  </option>
                ))}
              </select>
              <textarea
                className={`${inputCls} h-28 resize-none`}
                placeholder="Enter your tip or guidance..."
                value={tipForm.tip}
                onChange={(e) =>
                  setTipForm({ ...tipForm, tip: e.target.value })
                }
              />
              <button
                type="button"
                onClick={handleTipSubmit}
                disabled={!tipForm.tip || !tipForm.company}
                className="py-3 rounded-xl grad-btn disabled:opacity-40"
              >
                Post Tip
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
