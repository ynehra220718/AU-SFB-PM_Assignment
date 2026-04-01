import { useState, useEffect } from "react";
import { Search, Filter, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, X, Check, AlertTriangle, Clock, Shield, Users, FileText, BarChart3, Settings, Plus, Upload, Eye, Bell, LogOut, Menu } from "lucide-react";

const COLORS = {
  bg: "#F6F5F0",
  surface: "#FFFFFF",
  purple: "#5B2C6F",
  purpleMid: "#7D3C98",
  purpleLight: "#AF7AC5",
  purplePale: "#F4ECF7",
  orange: "#E67E22",
  orangeLight: "#FDF2E9",
  green: "#27AE60",
  greenLight: "#EAFAF1",
  red: "#E74C3C",
  redLight: "#FDEDEC",
  blue: "#2E86C1",
  blueLight: "#EBF5FB",
  gray900: "#1A1A2E",
  gray700: "#2C3E50",
  gray500: "#5D6D7E",
  gray300: "#D5D8DC",
  gray100: "#F8F9FA",
};

const mockCandidates = [
  { id: 1, name: "Rahul Sharma", position: "Associate - Credit", aadhaar: "Verified", pan: "Verified", uan: "Failed", status: "Flagged", date: "28 Mar 2026", recruiter: "Priya M." },
  { id: 2, name: "Priya Patel", position: "Sr. Analyst", aadhaar: "Verified", pan: "Verified", uan: "Verified", status: "Approved", date: "27 Mar 2026", recruiter: "Amit K." },
  { id: 3, name: "Amit Kumar", position: "Manager - Ops", aadhaar: "Verified", pan: "Pending", uan: "Pending", status: "In Progress", date: "27 Mar 2026", recruiter: "Priya M." },
  { id: 4, name: "Sneha Reddy", position: "Officer - CS", aadhaar: "Verified", pan: "Verified", uan: "Verified", status: "Approved", date: "26 Mar 2026", recruiter: "Rahul S." },
  { id: 5, name: "Vikram Singh", position: "VP - Risk", aadhaar: "Failed", pan: "Verified", uan: "Verified", status: "Flagged", date: "26 Mar 2026", recruiter: "Amit K." },
  { id: 6, name: "Ananya Joshi", position: "Analyst - IT", aadhaar: "Verified", pan: "Verified", uan: "Verified", status: "Approved", date: "25 Mar 2026", recruiter: "Priya M." },
  { id: 7, name: "Karan Mehta", position: "Associate - Fin", aadhaar: "Pending", pan: "Pending", uan: "Pending", status: "In Progress", date: "25 Mar 2026", recruiter: "Rahul S." },
  { id: 8, name: "Deepa Nair", position: "Lead - HR", aadhaar: "Verified", pan: "Verified", uan: "Verified", status: "Approved", date: "24 Mar 2026", recruiter: "Amit K." },
  { id: 9, name: "Ravi Tiwari", position: "Exec - Sales", aadhaar: "Verified", pan: "Verified", uan: "Failed", status: "Flagged", date: "24 Mar 2026", recruiter: "Priya M." },
  { id: 10, name: "Meera Gupta", position: "Officer - Comp", aadhaar: "Verified", pan: "Verified", uan: "Verified", status: "Approved", date: "23 Mar 2026", recruiter: "Rahul S." },
];

const StatusBadge = ({ status, size = "sm" }) => {
  const config = {
    Verified: { bg: COLORS.greenLight, color: COLORS.green, icon: <Check size={size === "sm" ? 10 : 12} /> },
    Failed: { bg: COLORS.redLight, color: COLORS.red, icon: <X size={size === "sm" ? 10 : 12} /> },
    Pending: { bg: COLORS.orangeLight, color: COLORS.orange, icon: <Clock size={size === "sm" ? 10 : 12} /> },
    Approved: { bg: COLORS.greenLight, color: COLORS.green, icon: <Check size={size === "sm" ? 10 : 12} /> },
    Flagged: { bg: COLORS.redLight, color: COLORS.red, icon: <AlertTriangle size={size === "sm" ? 10 : 12} /> },
    "In Progress": { bg: COLORS.blueLight, color: COLORS.blue, icon: <Clock size={size === "sm" ? 10 : 12} /> },
    "Not Verified": { bg: COLORS.redLight, color: COLORS.red, icon: <X size={size === "sm" ? 10 : 12} /> },
  }[status] || { bg: COLORS.gray100, color: COLORS.gray500, icon: null };

  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: size === "sm" ? "2px 8px" : "4px 12px",
      borderRadius: 20, fontSize: size === "sm" ? 11 : 12,
      fontWeight: 600, background: config.bg, color: config.color,
      letterSpacing: "0.02em",
    }}>
      {config.icon} {status}
    </span>
  );
};

const Sidebar = ({ active, onNavigate, collapsed, onToggle }) => {
  const items = [
    { id: "dashboard", label: "Dashboard", icon: <BarChart3 size={18} /> },
    { id: "new", label: "New Verification", icon: <Plus size={18} /> },
    { id: "candidates", label: "Candidates", icon: <Users size={18} /> },
    { id: "reports", label: "Reports", icon: <FileText size={18} /> },
    { id: "settings", label: "Settings", icon: <Settings size={18} /> },
  ];

  return (
    <div style={{
      width: collapsed ? 56 : 200, minHeight: "100vh",
      background: `linear-gradient(180deg, ${COLORS.gray900} 0%, ${COLORS.purple} 100%)`,
      display: "flex", flexDirection: "column",
      transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
      position: "relative", zIndex: 10,
      borderRight: `1px solid rgba(255,255,255,0.06)`,
    }}>
      <div style={{
        padding: collapsed ? "20px 12px" : "20px 16px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: COLORS.orange, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 13, color: "#fff",
          flexShrink: 0,
        }}>AU</div>
        {!collapsed && (
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", lineHeight: 1.2 }}>
            <div>CandidateVerify</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.45)", fontWeight: 400, marginTop: 1 }}>AU Small Finance Bank</div>
          </div>
        )}
      </div>

      <div style={{ padding: "12px 8px", flex: 1 }}>
        {items.map(item => (
          <div key={item.id} onClick={() => onNavigate(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: collapsed ? "10px 12px" : "10px 14px",
              borderRadius: 8, marginBottom: 2, cursor: "pointer",
              background: active === item.id ? "rgba(255,255,255,0.12)" : "transparent",
              color: active === item.id ? "#fff" : "rgba(255,255,255,0.55)",
              fontSize: 13, fontWeight: active === item.id ? 600 : 400,
              transition: "all 0.15s ease",
              justifyContent: collapsed ? "center" : "flex-start",
            }}
            onMouseEnter={e => { if (active !== item.id) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
            onMouseLeave={e => { if (active !== item.id) e.currentTarget.style.background = "transparent"; }}
          >
            {item.icon}
            {!collapsed && item.label}
          </div>
        ))}
      </div>

      <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div onClick={onToggle} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 14px", borderRadius: 8, cursor: "pointer",
          color: "rgba(255,255,255,0.4)", fontSize: 12,
          justifyContent: collapsed ? "center" : "flex-start",
        }}>
          <Menu size={16} />
          {!collapsed && (collapsed ? "Expand" : "Collapse")}
        </div>
      </div>
    </div>
  );
};

const TopBar = ({ title, subtitle }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 28px", background: COLORS.surface,
    borderBottom: `1px solid ${COLORS.gray300}`,
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  }}>
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, color: COLORS.gray900, margin: 0, letterSpacing: "-0.02em" }}>{title}</h1>
      {subtitle && <p style={{ fontSize: 12, color: COLORS.gray500, margin: "2px 0 0", letterSpacing: "0.01em" }}>{subtitle}</p>}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: COLORS.gray100, display: "flex",
        alignItems: "center", justifyContent: "center",
        cursor: "pointer", position: "relative",
      }}>
        <Bell size={16} color={COLORS.gray500} />
        <div style={{
          position: "absolute", top: 6, right: 6,
          width: 7, height: 7, borderRadius: "50%",
          background: COLORS.red, border: "2px solid #fff",
        }} />
      </div>
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "6px 12px", borderRadius: 10,
        background: COLORS.gray100, cursor: "pointer",
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: COLORS.purpleMid, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 700,
        }}>HR</div>
        <span style={{ fontSize: 12, fontWeight: 500, color: COLORS.gray700 }}>HR Recruiter</span>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════
// SCREEN 1: DASHBOARD
// ══════════════════════════════════════════════
const DashboardScreen = ({ onNavigate }) => {
  const stats = [
    { label: "Total Candidates", value: "247", color: COLORS.purple, icon: <Users size={20} /> },
    { label: "Verified", value: "198", color: COLORS.green, icon: <Check size={20} /> },
    { label: "Pending", value: "31", color: COLORS.orange, icon: <Clock size={20} /> },
    { label: "Failed / Flagged", value: "18", color: COLORS.red, icon: <AlertTriangle size={20} /> },
  ];

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: COLORS.surface, borderRadius: 12,
            padding: "20px 20px", position: "relative", overflow: "hidden",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            borderLeft: `4px solid ${s.color}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 11, color: COLORS.gray500, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
                <div style={{ fontSize: 32, fontWeight: 800, color: s.color, marginTop: 4, letterSpacing: "-0.03em" }}>{s.value}</div>
              </div>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${s.color}12`, display: "flex",
                alignItems: "center", justifyContent: "center",
                color: s.color,
              }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10, marginBottom: 16,
        padding: "10px 16px", background: COLORS.surface, borderRadius: 10,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 6, flex: 1,
          padding: "6px 12px", borderRadius: 8, background: COLORS.gray100,
          border: `1px solid ${COLORS.gray300}`,
        }}>
          <Search size={14} color={COLORS.gray500} />
          <span style={{ fontSize: 12, color: COLORS.gray500 }}>Search by candidate name...</span>
        </div>
        {["Status: All", "Date: Last 30 days", "Recruiter: All"].map((f, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 4,
            padding: "6px 12px", borderRadius: 8, background: COLORS.gray100,
            border: `1px solid ${COLORS.gray300}`, fontSize: 12,
            color: COLORS.gray700, cursor: "pointer", whiteSpace: "nowrap",
          }}>
            {f} <ChevronDown size={12} />
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{
        background: COLORS.surface, borderRadius: 12, overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: COLORS.gray900 }}>
              {["Candidate", "Position", "Aadhaar", "PAN", "UAN", "Status", "Date", "Action"].map(h => (
                <th key={h} style={{
                  padding: "12px 14px", textAlign: "left", color: "#fff",
                  fontWeight: 600, fontSize: 11, letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockCandidates.map((c, i) => (
              <tr key={c.id} style={{
                background: i % 2 === 0 ? "#fff" : COLORS.gray100,
                borderBottom: `1px solid ${COLORS.gray300}22`,
                transition: "background 0.1s",
                cursor: "pointer",
              }}
                onMouseEnter={e => e.currentTarget.style.background = COLORS.purplePale}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#fff" : COLORS.gray100}
              >
                <td style={{ padding: "10px 14px", fontWeight: 600, color: COLORS.gray900 }}>{c.name}</td>
                <td style={{ padding: "10px 14px", color: COLORS.gray500 }}>{c.position}</td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={c.aadhaar} /></td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={c.pan} /></td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={c.uan} /></td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={c.status} /></td>
                <td style={{ padding: "10px 14px", color: COLORS.gray500, fontSize: 11 }}>{c.date}</td>
                <td style={{ padding: "10px 14px" }}>
                  <button onClick={() => onNavigate("results")} style={{
                    padding: "5px 14px", borderRadius: 6, border: "none",
                    background: COLORS.blue, color: "#fff", fontSize: 11,
                    fontWeight: 600, cursor: "pointer", display: "flex",
                    alignItems: "center", gap: 4,
                  }}>
                    <Eye size={12} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 16px", borderTop: `1px solid ${COLORS.gray300}`,
          fontSize: 12, color: COLORS.gray500,
        }}>
          <span>Showing 1-10 of 247 candidates</span>
          <div style={{ display: "flex", gap: 4 }}>
            <button style={{
              width: 28, height: 28, borderRadius: 6, border: `1px solid ${COLORS.gray300}`,
              background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}><ChevronLeft size={14} /></button>
            {[1, 2, 3, 4, 5].map(p => (
              <button key={p} style={{
                width: 28, height: 28, borderRadius: 6, border: "none",
                background: p === 1 ? COLORS.purple : "transparent",
                color: p === 1 ? "#fff" : COLORS.gray500,
                fontWeight: 600, fontSize: 12, cursor: "pointer",
              }}>{p}</button>
            ))}
            <button style={{
              width: 28, height: 28, borderRadius: 6, border: `1px solid ${COLORS.gray300}`,
              background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════
// SCREEN 2: NEW VERIFICATION FORM
// ══════════════════════════════════════════════
const NewVerificationScreen = ({ onVerify }) => {
  const [form, setForm] = useState({ name: "", position: "", aadhaar: "", pan: "", uan: "" });
  const [verifying, setVerifying] = useState(false);
  const [done, setDone] = useState(false);

  const handleVerify = () => {
    if (!form.name || !form.aadhaar || !form.pan || !form.uan) return;
    setVerifying(true);
    setTimeout(() => { setVerifying(false); setDone(true); }, 2000);
  };

  const handleReset = () => {
    setForm({ name: "", position: "", aadhaar: "", pan: "", uan: "" });
    setDone(false);
    setVerifying(false);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 8,
    border: `1px solid ${COLORS.gray300}`, fontSize: 13,
    color: COLORS.gray900, outline: "none", boxSizing: "border-box",
    transition: "border-color 0.15s, box-shadow 0.15s",
    background: COLORS.gray100,
  };

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "grid", gridTemplateColumns: done ? "1fr 1fr" : "1fr", gap: 24, maxWidth: done ? "100%" : 560 }}>
        {/* Form */}
        <div style={{
          background: COLORS.surface, borderRadius: 14,
          padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.gray900, margin: "0 0 4px", letterSpacing: "-0.01em" }}>Add New Candidate</h2>
          <p style={{ fontSize: 12, color: COLORS.gray500, margin: "0 0 20px" }}>Enter identity details to initiate verification</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { key: "name", label: "Candidate Name", placeholder: "e.g. Rahul Sharma" },
              { key: "position", label: "Position Applied For", placeholder: "e.g. Associate - Credit" },
              { key: "aadhaar", label: "Aadhaar Number", placeholder: "XXXX XXXX XXXX (12 digits)" },
              { key: "pan", label: "PAN Number", placeholder: "ABCDE1234F" },
              { key: "uan", label: "UAN Number", placeholder: "12-digit UAN" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.gray700, marginBottom: 5, letterSpacing: "0.02em" }}>{f.label}</label>
                <input
                  type="text" placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={inputStyle}
                  disabled={verifying || done}
                  onFocus={e => { e.target.style.borderColor = COLORS.purple; e.target.style.boxShadow = `0 0 0 3px ${COLORS.purple}18`; e.target.style.background = "#fff"; }}
                  onBlur={e => { e.target.style.borderColor = COLORS.gray300; e.target.style.boxShadow = "none"; e.target.style.background = COLORS.gray100; }}
                />
              </div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button onClick={handleVerify} disabled={verifying || done} style={{
                padding: "11px 28px", borderRadius: 8, border: "none",
                background: verifying ? COLORS.orange : done ? COLORS.gray300 : COLORS.green,
                color: "#fff", fontSize: 13, fontWeight: 700, cursor: verifying || done ? "default" : "pointer",
                display: "flex", alignItems: "center", gap: 6,
                boxShadow: verifying || done ? "none" : `0 2px 8px ${COLORS.green}40`,
                transition: "all 0.2s",
              }}>
                {verifying ? <><RotateCcw size={14} className="spin" /> Verifying...</> : done ? <><Check size={14} /> Verified</> : <><Shield size={14} /> Verify All</>}
              </button>
              <button onClick={handleReset} style={{
                padding: "11px 20px", borderRadius: 8,
                border: `1px solid ${COLORS.gray300}`, background: "#fff",
                color: COLORS.gray700, fontSize: 13, fontWeight: 600,
                cursor: "pointer",
              }}>Reset</button>
              <button style={{
                padding: "11px 20px", borderRadius: 8,
                border: `1px solid ${COLORS.gray300}`, background: "#fff",
                color: COLORS.gray700, fontSize: 13, fontWeight: 600,
                cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
              }}><Upload size={13} /> Bulk CSV</button>
            </div>
          </div>
        </div>

        {/* Results panel */}
        {done && (
          <div style={{
            background: COLORS.surface, borderRadius: 14,
            padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            animation: "slideIn 0.3s ease",
          }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.gray900, margin: "0 0 4px" }}>Verification Results</h2>
            <p style={{ fontSize: 12, color: COLORS.gray500, margin: "0 0 20px" }}>{form.name || "Candidate"} — Identity Check</p>

            {[
              { doc: "Aadhaar", status: "Verified", detail: `Name: ${form.name || "Rahul Sharma"} | Address: Jaipur, Rajasthan`, icon: "🪪" },
              { doc: "PAN", status: "Verified", detail: `Name: ${(form.name || "RAHUL SHARMA").toUpperCase()} | Status: Active`, icon: "💳" },
              { doc: "UAN", status: "Not Verified", detail: "UAN not found in EPFO database. May be inactive or incorrect.", icon: "🏢" },
            ].map((v, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 14,
                padding: 16, borderRadius: 10, marginBottom: 10,
                background: v.status === "Verified" ? COLORS.greenLight : COLORS.redLight,
                border: `1px solid ${v.status === "Verified" ? COLORS.green : COLORS.red}20`,
              }}>
                <div style={{ fontSize: 24, lineHeight: 1 }}>{v.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 13, color: COLORS.gray900 }}>{v.doc}</span>
                    <StatusBadge status={v.status} size="md" />
                  </div>
                  <p style={{ fontSize: 11, color: COLORS.gray500, margin: "6px 0 0", lineHeight: 1.5 }}>{v.detail}</p>
                </div>
              </div>
            ))}

            {/* Cross-field alert */}
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 14px", borderRadius: 8, marginTop: 8, marginBottom: 16,
              background: "#FEF9E7", border: "1px solid #F1C40F30",
            }}>
              <AlertTriangle size={16} color="#D4AC0D" />
              <span style={{ fontSize: 11, color: COLORS.gray700 }}>
                <strong>Name Mismatch Check:</strong> Names match across Aadhaar and PAN. UAN could not be verified.
              </span>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                { label: "Approve", color: COLORS.green, bg: COLORS.green },
                { label: "Reject", color: COLORS.red, bg: COLORS.red },
                { label: "Retry UAN", color: COLORS.orange, bg: COLORS.orange },
                { label: "Escalate to Lead", color: COLORS.blue, bg: COLORS.blue },
              ].map((a, i) => (
                <button key={i} style={{
                  padding: "8px 18px", borderRadius: 7, border: "none",
                  background: a.bg, color: "#fff", fontSize: 12,
                  fontWeight: 600, cursor: "pointer",
                  boxShadow: `0 2px 6px ${a.bg}30`,
                  transition: "transform 0.1s, box-shadow 0.1s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 4px 12px ${a.bg}40`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 2px 6px ${a.bg}30`; }}
                >{a.label}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const screenMap = {
    dashboard: { title: "Verification Dashboard", subtitle: "Overview of all candidate verifications" },
    new: { title: "New Verification", subtitle: "Enter candidate details to initiate identity check" },
    results: { title: "Verification Results", subtitle: "Review individual candidate verification status" },
    candidates: { title: "All Candidates", subtitle: "Browse and manage candidate records" },
    reports: { title: "Reports & Analytics", subtitle: "Verification trends and compliance metrics" },
    settings: { title: "Settings", subtitle: "API configuration, user management, and preferences" },
  };

  const handleNavigate = (id) => {
    if (id === "results") setScreen("new");
    else setScreen(id);
  };

  return (
    <div style={{
      display: "flex", minHeight: "100vh",
      background: COLORS.bg,
      fontFamily: "'DM Sans', 'Nunito', system-ui, sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.gray300}; border-radius: 3px; }
      `}</style>

      <Sidebar active={screen === "new" || screen === "results" ? "new" : screen} onNavigate={handleNavigate} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar title={screenMap[screen]?.title || "Dashboard"} subtitle={screenMap[screen]?.subtitle} />

        <div style={{ flex: 1, overflow: "auto" }}>
          {screen === "dashboard" && <DashboardScreen onNavigate={handleNavigate} />}
          {(screen === "new" || screen === "results") && <NewVerificationScreen onVerify={() => setScreen("results")} />}
          {screen === "candidates" && <DashboardScreen onNavigate={handleNavigate} />}
          {(screen === "reports" || screen === "settings") && (
            <div style={{
              padding: 28, display: "flex", alignItems: "center",
              justifyContent: "center", minHeight: 400,
            }}>
              <div style={{
                textAlign: "center", padding: 40, background: COLORS.surface,
                borderRadius: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{screen === "reports" ? "📊" : "⚙️"}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.gray900, margin: "0 0 6px" }}>
                  {screen === "reports" ? "Reports & Analytics" : "Settings"}
                </h3>
                <p style={{ fontSize: 13, color: COLORS.gray500, margin: 0 }}>
                  {screen === "reports" ? "Verification trends, TAT analytics, and compliance reports — coming in Phase 2" : "API keys, RBAC, data retention policies — coming in Phase 2"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
