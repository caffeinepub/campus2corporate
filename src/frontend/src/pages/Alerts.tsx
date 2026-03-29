import { Bell, Calendar, Filter, Link as LinkIcon, MapPin } from "lucide-react";
import { useState } from "react";

const DEMO_SESSIONS = [
  {
    title: "Resume Building Workshop",
    type: "Workshop",
    date: "2026-04-05",
    time: "10:00 AM",
    venue: "Seminar Hall",
    description:
      "Learn to build a professional resume with ATS-friendly formatting. Bring your laptop.",
    meetLink: "",
    posterUrl: "",
  },
  {
    title: "TCS Drive Preparation Session",
    type: "Live Guidance",
    date: "2026-04-08",
    time: "3:00 PM",
    venue: "Online",
    description:
      "Live Q&A session for TCS NQT preparation. Interview tips and last-minute guidance.",
    meetLink: "https://meet.google.com/demo-link",
    posterUrl: "",
  },
  {
    title: "National Hackathon – AI Challenge",
    type: "Hackathon",
    date: "2026-04-12",
    time: "9:00 AM",
    venue: "Main Block",
    description:
      "Build innovative AI solutions. Team size: 3-5. Prizes worth ₹50,000.",
    meetLink: "",
    posterUrl: "",
  },
  {
    title: "Delphi TVS Campus Drive",
    type: "Placement Drive",
    date: "2026-04-15",
    time: "8:30 AM",
    venue: "Placement Cell",
    description:
      "On-campus recruitment drive for Delphi TVS. Eligibility: ECE/EEE with 60%. Bring all certificates.",
    meetLink: "",
    posterUrl: "",
  },
  {
    title: "Aptitude Training – Advanced",
    type: "Training",
    date: "2026-04-18",
    time: "2:00 PM",
    venue: "Lab 3",
    description:
      "Advanced aptitude workshop covering time-speed-distance, seating arrangement, and syllogisms.",
    meetLink: "",
    posterUrl: "",
  },
  {
    title: "National Level Symposium – TechNext",
    type: "Symposium",
    date: "2026-04-22",
    time: "9:00 AM",
    venue: "Main Auditorium",
    description:
      "Technical paper presentations, project expo, and guest lectures from industry experts.",
    meetLink: "",
    posterUrl: "",
  },
  {
    title: "Mock Interview Day",
    type: "Mock Interview",
    date: "2026-04-25",
    time: "10:00 AM",
    venue: "Conference Room",
    description:
      "One-on-one mock interviews with placement coordinators. Register by April 22.",
    meetLink: "https://meet.google.com/mock-interview",
    posterUrl: "",
  },
  {
    title: "Tech Mahindra Webinar",
    type: "Webinar",
    date: "2026-04-28",
    time: "5:00 PM",
    venue: "Online",
    description:
      "Direct interaction with Tech Mahindra HR team. Company overview, roles, and Q&A.",
    meetLink: "https://meet.google.com/techmahindra",
    posterUrl: "",
  },
];

const TYPE_FILTERS = [
  "All",
  "Workshop",
  "Hackathon",
  "Placement Drive",
  "Webinar",
  "Training",
  "Symposium",
  "Live Guidance",
  "Mock Interview",
];

const typeColors: Record<string, string> = {
  Workshop: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Hackathon: "bg-green-500/20 text-green-400 border-green-500/30",
  "Placement Drive": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Webinar: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Training: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  Symposium: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  "Live Guidance": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "Mock Interview": "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function Alerts() {
  const [filter, setFilter] = useState("All");
  const staffSessions = JSON.parse(
    localStorage.getItem("c2c_sessions") || "[]",
  );
  const staffOpps = JSON.parse(
    localStorage.getItem("c2c_opportunities") || "[]",
  );
  const allEvents = [
    ...DEMO_SESSIONS,
    ...staffSessions,
    ...staffOpps.map((o: Record<string, string>) => ({
      ...o,
      type: o.opportunityType || o.type || "Placement Drive",
      meetLink: o.applyLink || "",
      venue: o.venue || "TBA",
    })),
  ];

  const filtered =
    filter === "All" ? allEvents : allEvents.filter((e) => e.type === filter);

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-4">
            <Bell className="w-3.5 h-3.5" /> {allEvents.length} Active Alerts
          </div>
          <h1 className="text-4xl font-black text-white mb-2">
            Alerts & <span className="grad-text">Notifications</span>
          </h1>
          <p className="text-gray-400">
            All workshops, hackathons, placement drives, and live sessions in
            one place
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Filter className="w-4 h-4 text-gray-400 self-center" />
          {TYPE_FILTERS.map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "glass-card text-gray-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.length === 0 && (
            <div className="col-span-2 glass-card p-12 text-center">
              <Bell className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">
                No events for this filter. Staff can add sessions from the Staff
                Panel.
              </p>
            </div>
          )}
          {filtered.map((event, i) => (
            <div
              key={`ev-${event.title.slice(0, 4)}-${i}`}
              className="glass-card p-5 hover:border-white/20 transition-all flex flex-col gap-3"
            >
              {event.posterUrl && (
                <img
                  src={event.posterUrl}
                  alt={event.title}
                  className="w-full h-40 object-cover rounded-lg"
                />
              )}
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-white leading-tight">
                  {event.title}
                </h3>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full border text-xs font-medium ${typeColors[event.type] || typeColors.Workshop}`}
                >
                  {event.type}
                </span>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {event.date}
                </span>
                {event.time && (
                  <span className="flex items-center gap-1">
                    <span>⏰</span>
                    {event.time}
                  </span>
                )}
                {event.venue && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {event.venue}
                  </span>
                )}
              </div>
              {event.description && (
                <p className="text-gray-400 text-sm line-clamp-2">
                  {event.description}
                </p>
              )}
              {event.meetLink && (
                <a
                  href={event.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-500/30 transition-all w-fit"
                >
                  <LinkIcon className="w-3.5 h-3.5" /> Join Session
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
