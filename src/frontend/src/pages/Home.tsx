import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  ChevronRight,
  Shield,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { COLLEGE_STATS } from "../data/companies";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#06060f]">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#06060f] via-[#0a0820] to-[#06060f]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              Smart Placement Ecosystem
            </div>
            {/* Brand title with Orbitron font */}
            <h1
              className="leading-none mb-3"
              style={{ fontFamily: "'Orbitron', monospace" }}
            >
              <span
                className="block text-4xl lg:text-5xl font-black tracking-widest uppercase"
                style={{
                  background:
                    "linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "none",
                  letterSpacing: "0.08em",
                }}
              >
                Campus2
              </span>
              <span
                className="block text-4xl lg:text-5xl font-black tracking-widest uppercase"
                style={{
                  background:
                    "linear-gradient(135deg, #a78bfa 0%, #f472b6 50%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "0.08em",
                }}
              >
                Corporate
              </span>
            </h1>
            <p
              className="text-blue-300/70 text-sm font-medium tracking-[0.25em] uppercase mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              — Smart Placement Ecosystem —
            </p>
            <p className="text-gray-400 text-lg mb-8 max-w-md leading-relaxed">
              From Interest to Industry — A smart platform that guides students,
              tracks real progress, and connects them with placement
              opportunities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/journey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl grad-btn text-base shadow-lg shadow-blue-500/25"
              >
                Start Your Journey <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/companies"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all text-base"
              >
                Explore Companies <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right - Animated Orb */}
          <div className="relative flex items-center justify-center h-[420px]">
            {/* Orbital rings */}
            <div className="absolute w-80 h-80 rounded-full border border-blue-500/20 orbit-ring" />
            <div className="absolute w-64 h-64 rounded-full border border-purple-500/20 orbit-ring-2" />
            <div className="absolute w-96 h-96 rounded-full border border-blue-400/10" />
            {/* Core orb */}
            <div className="orb-pulse w-48 h-48 rounded-full bg-gradient-to-br from-blue-600/40 to-purple-600/40 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl shadow-blue-500/30">
              <div className="text-center">
                <div className="text-3xl font-black text-white">
                  {COLLEGE_STATS.totalPlacements}
                </div>
                <div className="text-xs text-blue-300 font-medium">
                  Placements
                </div>
              </div>
            </div>
            {/* Floating stat cards */}
            <div className="absolute top-8 right-4 glass-card px-3 py-2 text-center">
              <div className="text-xl font-black text-purple-400">
                {COLLEGE_STATS.maxSalary}
              </div>
              <div className="text-xs text-gray-400">Max Salary</div>
            </div>
            <div className="absolute bottom-12 left-4 glass-card px-3 py-2 text-center">
              <div className="text-xl font-black text-blue-400">
                {COLLEGE_STATS.companies}
              </div>
              <div className="text-xs text-gray-400">Companies</div>
            </div>
            <div className="absolute top-1/2 right-0 glass-card px-3 py-2 text-center">
              <div className="text-xl font-black grad-text">2026</div>
              <div className="text-xs text-gray-400">Batch Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "300+", label: "Students Placed", color: "text-blue-400" },
            {
              value: "24+",
              label: "Hiring Companies",
              color: "text-purple-400",
            },
            {
              value: "14.56 LPA",
              label: "Max Package",
              color: "text-pink-400",
            },
            {
              value: "4944",
              label: "Counselling Code",
              color: "text-green-400",
            },
          ].map((s) => (
            <div key={s.label}>
              <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-gray-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="section-pad max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
            <Target className="w-3.5 h-3.5" /> The Problem
          </div>
          <h2 className="text-4xl font-black text-white mb-4">
            Students Lack Clarity
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            There is no single platform to track skills, opportunities, and
            guidance in one place.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🎯",
              title: "No Career Direction",
              desc: "Students don't know which domain or company to target based on their branch.",
            },
            {
              icon: "📚",
              title: "Skill Gaps Unknown",
              desc: "Required skills for each company are scattered — no structured roadmap exists.",
            },
            {
              icon: "🏢",
              title: "Company Expectations",
              desc: "Students are unaware of what specific companies look for in candidates.",
            },
          ].map((p) => (
            <div key={p.title} className="glass-card p-6">
              <div className="text-4xl mb-4">{p.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section className="section-pad bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-4">
              <Shield className="w-3.5 h-3.5" /> The Solution
            </div>
            <h2 className="text-4xl font-black text-white mb-4">
              Campus2Corporate Provides
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: "Personalized Roadmap",
                desc: "Domain & company-specific skill paths tailored to your branch and target.",
                color: "from-blue-500/20 to-blue-600/10",
              },
              {
                icon: <Building2 className="w-6 h-6" />,
                title: "Company-Specific Prep",
                desc: "Detailed preparation for each company — skills, projects, interview process.",
                color: "from-purple-500/20 to-purple-600/10",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Proof-Based Tracking",
                desc: "No proof = no progress. Upload certificates, GitHub links, and projects.",
                color: "from-pink-500/20 to-pink-600/10",
              },
              {
                icon: <Bell className="w-6 h-6" />,
                title: "Real-Time Alerts",
                desc: "Never miss a workshop, hackathon, or placement drive with instant notifications.",
                color: "from-green-500/20 to-green-600/10",
              },
            ].map((f) => (
              <div
                key={f.title}
                className={`glass-card p-6 bg-gradient-to-br ${f.color}`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 text-white">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-4">
            How It <span className="grad-text">Works</span>
          </h2>
          <p className="text-gray-400">
            4 simple steps to become placement-ready
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Select Branch & Company",
              desc: "Choose your branch, domain, and target company to get a personalized roadmap.",
            },
            {
              step: "02",
              title: "Learn & Build Skills",
              desc: "Follow the skill roadmap, complete courses, and build projects.",
            },
            {
              step: "03",
              title: "Upload Proof & Earn Points",
              desc: "Upload certificates and GitHub links to prove your skills and earn points.",
            },
            {
              step: "04",
              title: "Track Progress & Apply",
              desc: "Monitor your placement readiness, join live sessions, and apply to drives.",
            },
          ].map((h) => (
            <div key={h.step} className="glass-card p-6 relative">
              <div className="text-5xl font-black text-white/5 absolute top-4 right-4">
                {h.step}
              </div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm mb-4">
                {h.step}
              </div>
              <h3 className="font-bold text-white mb-2">{h.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES HIGHLIGHT */}
      <section className="section-pad bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Everything You Need
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Trophy className="w-5 h-5" />,
                title: "Leaderboard & Gamification",
                desc: "Earn points, maintain streaks, win badges. Compete with peers and stay motivated.",
              },
              {
                icon: <Users className="w-5 h-5" />,
                title: "Staff Guidance",
                desc: "Placement staff post tips, schedule workshops, webinars, and live sessions with Google Meet links.",
              },
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Campus Placement Hub",
                desc: "Company-wise placement data from your college. See placed count, prep roadmap, eligibility.",
              },
            ].map((f) => (
              <div key={f.title} className="glass-card p-6 flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center text-blue-400">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section-pad max-w-4xl mx-auto text-center">
        <div className="glass-card p-12 bg-gradient-to-br from-blue-600/20 to-purple-600/20">
          <h2 className="text-4xl font-black text-white mb-4">
            Ready to Start Your{" "}
            <span className="grad-text">Placement Journey?</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join students from Arunachala College preparing for placements.
          </p>
          <Link
            to="/journey"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl grad-btn text-lg shadow-xl shadow-blue-500/30"
          >
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        <p
          className="font-bold text-white mb-1"
          style={{
            fontFamily: "'Orbitron', monospace",
            letterSpacing: "0.1em",
          }}
        >
          CAMPUS2CORPORATE
        </p>
        <p>
          Arunachala College of Engineering for Women · Counselling Code: 4944
        </p>
        <p className="mt-2">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="hover:text-gray-400"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
