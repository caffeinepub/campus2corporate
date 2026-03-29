import { GraduationCap, Lock, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    branch: "",
    year: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !form.name ||
      !form.rollNumber ||
      !form.branch ||
      !form.year ||
      !form.password
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password !== "ACEW@2026") {
      setError(
        "Invalid college password. Only ACEW students can access this platform.",
      );
      return;
    }

    setLoading(true);
    localStorage.setItem("c2c_student_name", form.name);
    localStorage.setItem("c2c_roll_number", form.rollNumber);
    localStorage.setItem("c2c_student_branch", form.branch);
    localStorage.setItem("c2c_year", form.year);
    localStorage.setItem("c2c_authenticated", "true");

    setTimeout(() => {
      navigate("/dashboard");
      window.location.reload();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#06060f] flex items-center justify-center px-4">
      {/* Background gradients */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4 shadow-xl shadow-blue-500/30">
            <GraduationCap className="w-9 h-9 text-white" />
          </div>
          {/* Orbitron brand title matching homepage */}
          <h1
            className="font-black tracking-widest uppercase leading-none"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            <span
              className="block text-2xl"
              style={{
                background:
                  "linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Campus2
            </span>
            <span
              className="block text-2xl"
              style={{
                background:
                  "linear-gradient(135deg, #a78bfa 0%, #f472b6 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Corporate
            </span>
          </h1>
          <p
            className="text-blue-300/60 text-xs font-medium tracking-[0.2em] uppercase mt-1.5 mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Smart Placement Ecosystem
          </p>
          <div className="mt-3 px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 inline-block">
            <p className="text-orange-400 font-semibold text-sm">
              Arunachala College of Engineering for Women
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              For Students Only — ACEW Campus Portal
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="glass-card p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white">
              Student Login & Profile
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="login-name"
                className="block text-sm text-gray-400 mb-1.5 font-medium"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  id="login-name"
                  data-ocid="login.input"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            {/* Roll Number */}
            <div>
              <label
                htmlFor="login-roll"
                className="block text-sm text-gray-400 mb-1.5 font-medium"
              >
                Roll Number
              </label>
              <input
                id="login-roll"
                data-ocid="login.input"
                type="text"
                placeholder="e.g. 22CS001"
                value={form.rollNumber}
                onChange={(e) =>
                  setForm((p) => ({ ...p, rollNumber: e.target.value }))
                }
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
              />
            </div>

            {/* Branch + Year Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="login-branch"
                  className="block text-sm text-gray-400 mb-1.5 font-medium"
                >
                  Branch
                </label>
                <select
                  id="login-branch"
                  data-ocid="login.select"
                  value={form.branch}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, branch: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500/50 transition-all cursor-pointer text-white"
                >
                  <option value="" className="bg-gray-900">
                    Select Branch
                  </option>
                  <option value="IT" className="bg-gray-900">
                    IT
                  </option>
                  <option value="CSE" className="bg-gray-900">
                    CSE
                  </option>
                  <option value="ECE" className="bg-gray-900">
                    ECE
                  </option>
                  <option value="EEE" className="bg-gray-900">
                    EEE
                  </option>
                  <option value="AI&DS" className="bg-gray-900">
                    AI&DS
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="login-year"
                  className="block text-sm text-gray-400 mb-1.5 font-medium"
                >
                  Year
                </label>
                <select
                  id="login-year"
                  data-ocid="login.select"
                  value={form.year}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, year: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500/50 transition-all cursor-pointer text-white"
                >
                  <option value="" className="bg-gray-900">
                    Select Year
                  </option>
                  <option value="1st Year" className="bg-gray-900">
                    1st Year
                  </option>
                  <option value="2nd Year" className="bg-gray-900">
                    2nd Year
                  </option>
                  <option value="3rd Year" className="bg-gray-900">
                    3rd Year
                  </option>
                  <option value="4th Year" className="bg-gray-900">
                    4th Year
                  </option>
                </select>
              </div>
            </div>

            {/* College Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm text-gray-400 mb-1.5 font-medium"
              >
                College Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  id="login-password"
                  data-ocid="login.input"
                  type="password"
                  placeholder="Enter college password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Issued by your placement department
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                data-ocid="login.error_state"
                className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              data-ocid="login.submit_button"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl grad-btn font-semibold text-sm mt-2 disabled:opacity-50 transition-all"
            >
              {loading ? "Logging in..." : "Access Campus Portal"}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="text-gray-500 hover:text-gray-400"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
