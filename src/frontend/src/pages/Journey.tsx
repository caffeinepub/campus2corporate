import { ArrowLeft, CheckCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BRANCHES = ["IT", "CSE", "ECE", "EEE", "AI/DS"];

const DOMAINS: Record<string, { label: string; sub: string[] }[]> = {
  IT: [
    {
      label: "IT / Software – Product-Based",
      sub: ["TCS", "Zoho", "Haqto Technologies", "Softsuave"],
    },
    {
      label: "IT / Software – Service-Based",
      sub: [
        "Infosys",
        "Wipro",
        "Tech Mahindra",
        "UST Global",
        "Deloitte",
        "Sutherland",
        "Hexaware",
        "Corizo",
        "Spait Infotech",
      ],
    },
  ],
  CSE: [
    {
      label: "IT / Software – Product-Based",
      sub: ["TCS", "Zoho", "Haqto Technologies"],
    },
    {
      label: "IT / Software – Service-Based",
      sub: [
        "Infosys",
        "Wipro",
        "Tech Mahindra",
        "Eloiacs",
        "Mavens I Softech",
        "Azentra Global",
      ],
    },
  ],
  ECE: [
    {
      label: "ECE / Electronics – Embedded Systems",
      sub: ["Pentagon Space", "Tata Electronics", "Mitsuba"],
    },
    {
      label: "ECE / Electronics – Core Electronics",
      sub: ["Delphi TVS", "Besten", "Royal Enfield", "LGB"],
    },
  ],
  EEE: [
    {
      label: "Core Engineering – Electrical",
      sub: ["Caterpillar", "LGB", "Shri Vaari", "Omnex Systems"],
    },
    {
      label: "Core Engineering – Mechanical",
      sub: ["Royal Enfield", "Mitsuba", "Irik International"],
    },
  ],
  "AI/DS": [
    { label: "IT / Software – AI/ML", sub: ["TCS", "Zoho", "PWC", "Deloitte"] },
    {
      label: "IT / Software – Data Science",
      sub: ["Infosys", "UST Global", "Besant Technologies", "Q-Spider"],
    },
  ],
};

const COMPANY_ID_MAP: Record<string, string> = {
  TCS: "tcs",
  Infosys: "infosys",
  Zoho: "zoho",
  Wipro: "wipro",
  Deloitte: "deloitte",
  "UST Global": "ustglobal",
  "Tech Mahindra": "techmahindra",
  Hexaware: "hexaware",
  Sutherland: "sutherland",
  Corizo: "corizo",
  "Spait Infotech": "spaitinfotech",
  Softsuave: "softsuave",
  "Haqto Technologies": "haqtotech",
  Eloiacs: "eloiacs",
  "Mavens I Softech": "mavenssoftech",
  "Azentra Global": "azentraglobal",
  "Pentagon Space": "pentagonspace",
  "Tata Electronics": "tataelectronics",
  Mitsuba: "mitsuba",
  "Delphi TVS": "delphitvs",
  Besten: "besten",
  "Royal Enfield": "royalenfield",
  LGB: "lgb",
  Caterpillar: "caterpillar",
  "Shri Vaari": "shrivaari",
  "Omnex Systems": "omnexsystems",
  "Irik International": "irikinternational",
  PWC: "pwc",
  "Q-Spider": "qspider",
  "Besant Technologies": "besanttech",
  "United Techno": "unitedtechno",
};

export default function Journey() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [branch, setBranch] = useState("");
  const [domain, setDomain] = useState("");
  const [company, setCompany] = useState("");

  const domainOptions = branch ? DOMAINS[branch] || [] : [];
  const companyOptions =
    domainOptions.find((d) => d.label === domain)?.sub || [];

  const handleStart = () => {
    localStorage.setItem("c2c_branch", branch);
    localStorage.setItem("c2c_domain", domain);
    localStorage.setItem("c2c_company", company);
    const id =
      COMPANY_ID_MAP[company] || company.toLowerCase().replace(/\s/g, "");
    navigate(`/prepare/${id}`);
  };

  const SelectCard = ({
    label,
    selected,
    onSelect,
  }: { label: string; selected: boolean; onSelect: () => void }) => (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-xl border transition-all font-medium ${
        selected
          ? "border-blue-500 bg-blue-500/20 text-white"
          : "border-white/10 bg-white/5 text-gray-300 hover:border-white/30 hover:bg-white/10"
      }`}
    >
      <div className="flex items-center justify-between">
        <span>{label}</span>
        {selected && <CheckCircle className="w-5 h-5 text-blue-400" />}
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#06060f] pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-4">
            Start Your Journey
          </div>
          <h1 className="text-4xl font-black text-white mb-2">
            Let\'s Find Your Path
          </h1>
          <p className="text-gray-400">
            3 quick steps to get your personalized placement roadmap
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  s < step
                    ? "bg-green-500 text-white"
                    : s === step
                      ? "bg-blue-500 text-white"
                      : "bg-white/10 text-gray-500"
                }`}
              >
                {s < step ? "✓" : s}
              </div>
              <div
                className={`h-0.5 flex-1 ${
                  s < 3 ? (step > s ? "bg-green-500" : "bg-white/10") : "hidden"
                }`}
              />
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="glass-card p-8">
            <h2 className="text-xl font-bold text-white mb-2">
              Step 1: Select Your Branch
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Which engineering branch are you in?
            </p>
            <div className="grid gap-3">
              {BRANCHES.map((b) => (
                <SelectCard
                  key={b}
                  label={b}
                  selected={branch === b}
                  onSelect={() => setBranch(b)}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={!branch}
              onClick={() => setStep(2)}
              className="mt-6 w-full py-3 rounded-xl grad-btn disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="glass-card p-8">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h2 className="text-xl font-bold text-white mb-2">
              Step 2: Select Your Domain
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              What type of companies interest you?
            </p>
            <div className="grid gap-3">
              {domainOptions.map((d) => (
                <SelectCard
                  key={d.label}
                  label={d.label}
                  selected={domain === d.label}
                  onSelect={() => setDomain(d.label)}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={!domain}
              onClick={() => setStep(3)}
              className="mt-6 w-full py-3 rounded-xl grad-btn disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="glass-card p-8">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h2 className="text-xl font-bold text-white mb-2">
              Step 3: Select Your Target Company
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Pick the company you want to prepare for
            </p>
            <div className="grid gap-3">
              {companyOptions.map((c) => (
                <SelectCard
                  key={c}
                  label={c}
                  selected={company === c}
                  onSelect={() => setCompany(c)}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={!company}
              onClick={handleStart}
              className="mt-6 w-full py-3 rounded-xl grad-btn disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Start Preparation <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Summary */}
        {(branch || domain || company) && (
          <div className="mt-6 glass-card p-4 flex flex-wrap gap-4 text-sm">
            {branch && (
              <span className="text-gray-400">
                Branch: <span className="text-white font-medium">{branch}</span>
              </span>
            )}
            {domain && (
              <span className="text-gray-400">
                Domain: <span className="text-white font-medium">{domain}</span>
              </span>
            )}
            {company && (
              <span className="text-gray-400">
                Company:{" "}
                <span className="text-blue-400 font-medium">{company}</span>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
