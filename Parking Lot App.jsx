import { useState, useEffect, useCallback } from "react";

// ── Seed Data ─────────────────────────────────────────────────────────────────
const USERS = [
  { username: "admin", password: "1234", name: "Admin User" },
  { username: "emp1",  password: "pass1", name: "Alice Smith" },
];

const BUILDINGS = ["A", "B", "C"];
const FLOORS    = [
  { value: "G", label: "Ground" },
  { value: "1", label: "Floor 1" },
  { value: "2", label: "Floor 2" },
];

function seedSlots() {
  const slots = {};
  BUILDINGS.forEach(b =>
    FLOORS.forEach(({ value: f }) => {
      const key = `${b}-${f}`;
      slots[key] = Array.from({ length: 10 }, (_, i) => ({
        id: `${b}${f}${i + 1}`,
        slotNo: i + 1,
        occupied: false,
        vehicle: "",
      }));
    })
  );
  return slots;
}

// ── Inline Styles / Design Tokens ─────────────────────────────────────────────
const dark   = "#0b0f1a";
const mid    = "#111827";
const accent = "#f59e0b";     // amber
const red    = "#ef4444";
const green  = "#10b981";
const text   = "#f1f5f9";
const muted  = "#64748b";
const card   = "rgba(255,255,255,0.05)";
const border = "rgba(255,255,255,0.08)";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Syne', sans-serif;
    background: ${dark};
    color: ${text};
    min-height: 100vh;
  }

  input, button { font-family: 'Syne', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes popIn {
    0%   { opacity: 0; transform: scale(0.88); }
    60%  { transform: scale(1.04); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.4); }
    50%       { box-shadow: 0 0 0 8px rgba(245,158,11,0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes overlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes modalIn {
    from { opacity: 0; transform: translateY(30px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

// ── Components ─────────────────────────────────────────────────────────────────

function Btn({ children, variant = "primary", style = {}, ...props }) {
  const base = {
    border: "none", borderRadius: 10, fontFamily: "'Syne', sans-serif",
    fontWeight: 700, cursor: "pointer", transition: "all 0.18s ease",
    padding: "12px 24px", fontSize: 15,
  };
  const variants = {
    primary:  { background: accent, color: dark },
    outline:  { background: "transparent", color: text, border: `1.5px solid ${border}` },
    danger:   { background: red,   color: "#fff" },
    ghost:    { background: "transparent", color: muted, padding: "8px 14px" },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} {...props}>
      {children}
    </button>
  );
}

// ── Page 1: Login ──────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState(false);
  const [shake, setShake]       = useState(false);

  const handleSubmit = () => {
    const user = USERS.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px",
    background: "rgba(255,255,255,0.04)",
    border: `1.5px solid ${border}`,
    borderRadius: 10, color: text,
    fontSize: 15, outline: "none",
    marginBottom: 16, transition: "border-color 0.2s",
    fontFamily: "'JetBrains Mono', monospace",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: `radial-gradient(ellipse at 30% 20%, rgba(245,158,11,0.08) 0%, transparent 60%),
                   radial-gradient(ellipse at 80% 80%, rgba(239,68,68,0.06) 0%, transparent 50%),
                   ${dark}`,
    }}>
      <div style={{
        width: 400, animation: "fadeUp 0.5s ease both",
        transform: shake ? "translateX(0)" : undefined,
      }}>
        {/* Brand */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 64, height: 64, borderRadius: 18,
            background: `linear-gradient(135deg, ${accent}, #d97706)`,
            fontSize: 30, marginBottom: 16, boxShadow: `0 8px 32px rgba(245,158,11,0.35)`,
          }}>🅿️</div>
          <h1 style={{ fontSize: "2em", fontWeight: 800, letterSpacing: "-0.5px" }}>
            ParkManager
          </h1>
          <p style={{ color: muted, marginTop: 4, fontSize: 14 }}>Employee Portal</p>
        </div>

        {/* Card */}
        <div style={{
          background: card, border: `1px solid ${border}`, borderRadius: 20,
          padding: "36px 40px", backdropFilter: "blur(12px)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
          animation: shake ? "none" : undefined,
        }}>
          {error && (
            <div style={{
              background: "rgba(239,68,68,0.12)", border: `1px solid rgba(239,68,68,0.3)`,
              borderRadius: 10, padding: "11px 14px", marginBottom: 20,
              color: "#fca5a5", fontSize: 14, animation: "fadeUp 0.2s ease",
            }}>
              ❌ Invalid username or password
            </div>
          )}

          <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
            Username
          </label>
          <input
            style={inputStyle}
            value={username}
            onChange={e => { setUsername(e.target.value); setError(false); }}
            placeholder="Enter username"
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            autoFocus
          />

          <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
            Password
          </label>
          <input
            style={inputStyle}
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(false); }}
            placeholder="Enter password"
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
          />

          <Btn
            variant="primary"
            onClick={handleSubmit}
            style={{ width: "100%", padding: "14px", fontSize: 16, marginTop: 4,
                     boxShadow: `0 4px 20px rgba(245,158,11,0.35)`,
                     animation: "pulse 2s infinite" }}
          >
            Login →
          </Btn>

          <p style={{ marginTop: 20, textAlign: "center", fontSize: 12, color: muted }}>
            Demo: <span style={{ color: accent, fontFamily: "'JetBrains Mono', monospace" }}>admin / 1234</span>
            {" "}or{" "}
            <span style={{ color: accent, fontFamily: "'JetBrains Mono', monospace" }}>emp1 / pass1</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────────
function Navbar({ user, onLogout, onChangeFloor, showChangeFloor }) {
  return (
    <nav style={{
      background: "rgba(11,15,26,0.85)", backdropFilter: "blur(16px)",
      borderBottom: `1px solid ${border}`,
      padding: "14px 32px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22 }}>🅿️</span>
        <span style={{ fontWeight: 800, fontSize: "1.1em", letterSpacing: "-0.3px" }}>ParkManager</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ color: muted, fontSize: 14 }}>
          👤 <span style={{ color: text }}>{user.name}</span>
        </span>
        {showChangeFloor && (
          <Btn variant="outline" onClick={onChangeFloor} style={{ padding: "7px 16px", fontSize: 13 }}>
            Change Floor
          </Btn>
        )}
        <Btn variant="ghost" onClick={onLogout} style={{ color: red, fontSize: 13 }}>
          Logout
        </Btn>
      </div>
    </nav>
  );
}

// ── Page 2: Select Floor ───────────────────────────────────────────────────────
function SelectFloorPage({ user, onSelect, onLogout }) {
  const [building, setBuilding] = useState(null);
  const [floor,    setFloor]    = useState(null);
  const [error,    setError]    = useState(false);

  const handleSubmit = () => {
    if (!building || !floor) { setError(true); return; }
    onSelect(building, floor);
  };

  const chipStyle = (selected) => ({
    flex: 1, padding: "16px 10px", borderRadius: 12,
    border: `2px solid ${selected ? accent : border}`,
    background: selected ? `rgba(245,158,11,0.12)` : "rgba(255,255,255,0.03)",
    color: selected ? accent : text,
    fontWeight: 700, cursor: "pointer", textAlign: "center",
    transition: "all 0.18s ease", fontSize: 14,
  });

  return (
    <>
      <Navbar user={user} onLogout={onLogout} showChangeFloor={false} />
      <div style={{
        minHeight: "calc(100vh - 57px)", display: "flex",
        alignItems: "center", justifyContent: "center", padding: 24,
        background: `radial-gradient(ellipse at 70% 30%, rgba(245,158,11,0.06) 0%, transparent 55%), ${dark}`,
      }}>
        <div style={{ width: 520, animation: "fadeUp 0.4s ease both" }}>
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: "1.8em", fontWeight: 800, letterSpacing: "-0.5px" }}>
              Select Location
            </h2>
            <p style={{ color: muted, marginTop: 6, fontSize: 14 }}>
              Choose a building and floor to view parking slots
            </p>
          </div>

          {error && (
            <div style={{
              background: "rgba(239,68,68,0.1)", border: `1px solid rgba(239,68,68,0.25)`,
              borderRadius: 10, padding: "11px 14px", marginBottom: 20,
              color: "#fca5a5", fontSize: 14,
            }}>
              ⚠️ Please select both a building and a floor.
            </div>
          )}

          <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 20, padding: 32 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
              🏢 Building
            </p>
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              {BUILDINGS.map(b => (
                <div key={b} style={chipStyle(building === b)}
                  onClick={() => { setBuilding(b); setError(false); }}>
                  Building {b}
                </div>
              ))}
            </div>

            <p style={{ fontSize: 12, fontWeight: 700, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
              🏗️ Floor
            </p>
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              {FLOORS.map(({ value, label }) => (
                <div key={value} style={chipStyle(floor === value)}
                  onClick={() => { setFloor(value); setError(false); }}>
                  {label}
                </div>
              ))}
            </div>

            <Btn
              variant="primary"
              onClick={handleSubmit}
              style={{ width: "100%", padding: "14px", fontSize: 15,
                       boxShadow: `0 4px 20px rgba(245,158,11,0.3)` }}
            >
              View Parking Slots →
            </Btn>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────────
function Modal({ show, title, children, onClose }) {
  if (!show) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.7)", display: "flex",
        alignItems: "center", justifyContent: "center",
        animation: "overlayIn 0.15s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: mid, border: `1px solid ${border}`,
          borderRadius: 20, padding: "32px 36px", width: 360,
          animation: "modalIn 0.2s ease",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
        }}
      >
        <h3 style={{ fontSize: "1.2em", fontWeight: 800, marginBottom: 20 }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

// ── Page 3: Parking UI ─────────────────────────────────────────────────────────
function ParkingPage({ user, building, floor, slots, onToggle, onChangeFloor, onLogout }) {
  const [modal, setModal]       = useState(null); // { slot }
  const [vehicle, setVehicle]   = useState("");

  const floorLabel = floor === "G" ? "Ground Floor" : `Floor ${floor}`;
  const key        = `${building}-${floor}`;
  const slotList   = slots[key] || [];
  const freeCount  = slotList.filter(s => !s.occupied).length;
  const takenCount = slotList.filter(s =>  s.occupied).length;

  const handleSlotClick = (slot) => {
    setVehicle("");
    setModal(slot);
  };

  const handleConfirm = () => {
    if (!modal) return;
    onToggle(building, floor, modal.id, modal.occupied ? "" : vehicle);
    setModal(null);
  };

  const slotStyle = (slot, idx) => ({
    aspectRatio: "1",
    borderRadius: 14,
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    cursor: "pointer",
    fontWeight: 700, fontSize: 13,
    position: "relative",
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
    animation: `popIn 0.3s ease ${idx * 0.04}s both`,
    userSelect: "none",
    border: `2px solid ${slot.occupied ? "rgba(239,68,68,0.4)" : "rgba(16,185,129,0.3)"}`,
    background: slot.occupied
      ? "rgba(239,68,68,0.15)"
      : "rgba(16,185,129,0.08)",
  });

  return (
    <>
      <Navbar user={user} onLogout={onLogout} onChangeFloor={onChangeFloor} showChangeFloor={true} />

      <div style={{
        minHeight: "calc(100vh - 57px)", padding: "28px 24px",
        background: `radial-gradient(ellipse at 20% 10%, rgba(16,185,129,0.05) 0%, transparent 50%),
                     radial-gradient(ellipse at 85% 85%, rgba(239,68,68,0.05) 0%, transparent 50%), ${dark}`,
      }}>
        {/* Top bar */}
        <div style={{
          maxWidth: 860, margin: "0 auto 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12, animation: "fadeUp 0.3s ease both",
        }}>
          <div>
            <h2 style={{ fontSize: "1.5em", fontWeight: 800, letterSpacing: "-0.3px" }}>
              Building {building} · {floorLabel}
            </h2>
            <p style={{ color: muted, fontSize: 13, marginTop: 2 }}>
              Click a slot to park or free a vehicle
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { label: "Available", count: freeCount,  color: green },
              { label: "Occupied",  count: takenCount, color: red   },
            ].map(({ label, count, color }) => (
              <div key={label} style={{
                background: card, border: `1px solid ${border}`,
                borderRadius: 12, padding: "10px 20px", textAlign: "center",
              }}>
                <div style={{ fontSize: "1.6em", fontWeight: 800, color }}>{count}</div>
                <div style={{ fontSize: 11, color: muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid card */}
        <div style={{
          maxWidth: 860, margin: "0 auto",
          background: card, border: `1px solid ${border}`,
          borderRadius: 20, padding: "28px 24px",
          backdropFilter: "blur(8px)",
          boxShadow: "0 12px 48px rgba(0,0,0,0.25)",
        }}>
          {/* Top row: slots 1–5 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
            {slotList.slice(0, 5).map((slot, idx) => (
              <div
                key={slot.id}
                style={slotStyle(slot, idx)}
                onClick={() => handleSlotClick(slot)}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.07)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.boxShadow = "none"; }}
              >
                <span style={{ fontSize: "1.6em" }}>{slot.occupied ? "🚗" : "✅"}</span>
                <span style={{ marginTop: 4, color: slot.occupied ? "#fca5a5" : "#6ee7b7" }}>
                  P{slot.slotNo}
                </span>
                {slot.occupied && slot.vehicle && (
                  <span style={{
                    fontSize: 10, color: muted, marginTop: 2,
                    maxWidth: "80%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>
                    {slot.vehicle}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Road divider */}
          <div style={{
            margin: "16px 0", height: 38, borderRadius: 8,
            background: "repeating-linear-gradient(90deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 20px, transparent 20px, transparent 40px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: muted, fontSize: 12, letterSpacing: "0.3em", fontWeight: 700,
          }}>
            ▶ &nbsp; DRIVE LANE &nbsp; ▶
          </div>

          {/* Bottom row: slots 6–10 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
            {slotList.slice(5, 10).map((slot, idx) => (
              <div
                key={slot.id}
                style={slotStyle(slot, idx + 5)}
                onClick={() => handleSlotClick(slot)}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.07)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.boxShadow = "none"; }}
              >
                <span style={{ fontSize: "1.6em" }}>{slot.occupied ? "🚗" : "✅"}</span>
                <span style={{ marginTop: 4, color: slot.occupied ? "#fca5a5" : "#6ee7b7" }}>
                  P{slot.slotNo}
                </span>
                {slot.occupied && slot.vehicle && (
                  <span style={{
                    fontSize: 10, color: muted, marginTop: 2,
                    maxWidth: "80%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>
                    {slot.vehicle}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{
          maxWidth: 860, margin: "16px auto 0",
          display: "flex", gap: 20, color: muted, fontSize: 13, animation: "fadeUp 0.4s 0.2s ease both",
        }}>
          {[
            { color: green, label: "Available" },
            { color: red,   label: "Occupied" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <div style={{ width: 12, height: 12, borderRadius: 4, background: color, opacity: 0.8 }} />
              {label}
            </div>
          ))}
          <div style={{ color: muted }}>🖱️ Click any slot to park / free</div>
        </div>
      </div>

      {/* ── Occupy Modal ── */}
      <Modal
        show={!!modal && modal && !modal.occupied}
        title="🚗 Park Vehicle"
        onClose={() => setModal(null)}
      >
        <p style={{ color: muted, fontSize: 14, marginBottom: 16 }}>
          Slot <span style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>P{modal?.slotNo}</span> is available — enter vehicle number:
        </p>
        <input
          value={vehicle}
          onChange={e => setVehicle(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleConfirm()}
          placeholder="Vehicle number (optional)"
          autoFocus
          style={{
            width: "100%", padding: "11px 14px",
            background: "rgba(255,255,255,0.05)", border: `1.5px solid ${border}`,
            borderRadius: 10, color: text, fontSize: 14, outline: "none",
            marginBottom: 20, fontFamily: "'JetBrains Mono', monospace",
          }}
        />
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="outline" onClick={() => setModal(null)} style={{ flex: 1 }}>Cancel</Btn>
          <Btn variant="primary" onClick={handleConfirm} style={{ flex: 1, boxShadow: `0 4px 16px rgba(245,158,11,0.3)` }}>
            Park Here
          </Btn>
        </div>
      </Modal>

      {/* ── Free Modal ── */}
      <Modal
        show={!!modal && modal && modal.occupied}
        title="✅ Free Slot"
        onClose={() => setModal(null)}
      >
        <p style={{ color: muted, fontSize: 14, marginBottom: 24 }}>
          Free slot <span style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>P{modal?.slotNo}</span>
          {modal?.vehicle ? (
            <> · vehicle <span style={{ color: text, fontFamily: "'JetBrains Mono',monospace" }}>{modal.vehicle}</span></>
          ) : ""}?
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="outline" onClick={() => setModal(null)} style={{ flex: 1 }}>Cancel</Btn>
          <Btn variant="danger" onClick={handleConfirm} style={{ flex: 1 }}>Free Slot</Btn>
        </div>
      </Modal>
    </>
  );
}

// ── App Shell ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page,     setPage]    = useState("login");     // login | select | parking
  const [user,     setUser]    = useState(null);
  const [building, setBuilding]= useState(null);
  const [floor,    setFloor]   = useState(null);
  const [slots,    setSlots]   = useState(seedSlots);

  const handleLogin = useCallback((u) => {
    setUser(u);
    setPage("select");
  }, []);

  const handleSelect = useCallback((b, f) => {
    setBuilding(b);
    setFloor(f);
    setPage("parking");
  }, []);

  const handleToggle = useCallback((b, f, slotId, vehicleNo) => {
    setSlots(prev => {
      const key  = `${b}-${f}`;
      const list = prev[key].map(s =>
        s.id === slotId
          ? { ...s, occupied: !s.occupied, vehicle: s.occupied ? "" : vehicleNo }
          : s
      );
      return { ...prev, [key]: list };
    });
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setBuilding(null);
    setFloor(null);
    setPage("login");
  }, []);

  return (
    <>
      <style>{globalStyles}</style>
      {page === "login" && (
        <LoginPage onLogin={handleLogin} />
      )}
      {page === "select" && (
        <SelectFloorPage user={user} onSelect={handleSelect} onLogout={handleLogout} />
      )}
      {page === "parking" && (
        <ParkingPage
          user={user}
          building={building}
          floor={floor}
          slots={slots}
          onToggle={handleToggle}
          onChangeFloor={() => setPage("select")}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}
