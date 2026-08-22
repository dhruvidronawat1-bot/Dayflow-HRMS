import { useEffect, useRef, useState } from "react";
import "./App.css";

/* ============================================================
   LANDING PAGE DATA (unchanged from your original)
   ============================================================ */
const initialBlobs = [
  { id: 1, x: 17, y: 46, size: 15 },
  { id: 2, x: 31, y: 58, size: 11 },
  { id: 3, x: 43, y: 42, size: 8 },
  { id: 4, x: 67, y: 22, size: 12 },
  { id: 5, x: 82, y: 63, size: 8 },
  { id: 6, x: 72, y: 78, size: 6 },
];
const modules = [
  {
    id: "attendance",
    number: "01",
    title: "ATTENDANCE",
    description: "Know where your day stands.",
    topLabel: "TODAY",
    mainValue: "09:02",
    mainLabel: "CHECKED IN",
    bottomValue: "07h 42m",
    bottomLabel: "WORKED TODAY",
  },
  {
    id: "leave",
    number: "02",
    title: "LEAVE",
    description: "Time off without the paperwork.",
    topLabel: "LEAVE BALANCE",
    mainValue: "12",
    mainLabel: "DAYS AVAILABLE",
    bottomValue: "24–28 AUG",
    bottomLabel: "UPCOMING LEAVE",
  },
  {
    id: "payroll",
    number: "03",
    title: "PAYROLL",
    description: "Know what you're earning.",
    topLabel: "THIS MONTH",
    mainValue: "₹ 48,500",
    mainLabel: "NET PAY",
    bottomValue: "28 AUG",
    bottomLabel: "NEXT PAYDAY",
  },
  {
    id: "people",
    number: "04",
    title: "PEOPLE",
    description: "One connected organization.",
    topLabel: "YOUR ORGANIZATION",
    mainValue: "48",
    mainLabel: "PEOPLE",
    bottomValue: "06",
    bottomLabel: "ACTIVE TEAMS",
  },
];

/* ============================================================
   MOCK DATA — dashboards
   ============================================================ */
const WEEK_DAYS = [
  { day: "MON", date: 18, status: "present" },
  { day: "TUE", date: 19, status: "present" },
  { day: "WED", date: 20, status: "leave" },
  { day: "THU", date: 21, status: "present" },
  { day: "FRI", date: 22, status: "today" },
  { day: "SAT", date: 23, status: "weekend" },
  { day: "SUN", date: 24, status: "weekend" },
];

const EMPLOYEE_ATTENDANCE_LOG = [
  { date: "21 AUG", checkIn: "09:05", checkOut: "18:12", duration: "09h 07m", status: "present" },
  { date: "20 AUG", checkIn: "—", checkOut: "—", duration: "—", status: "leave" },
  { date: "19 AUG", checkIn: "08:58", checkOut: "17:50", duration: "08h 52m", status: "present" },
  { date: "18 AUG", checkIn: "09:12", checkOut: "18:30", duration: "09h 18m", status: "present" },
];

const INITIAL_EMPLOYEE_LEAVE_HISTORY = [
  { id: "l1", type: "Annual Leave", dates: "24–28 Aug", days: 5, status: "pending" },
  { id: "l2", type: "Sick Leave", dates: "02 Jul", days: 1, status: "approved" },
  { id: "l3", type: "Annual Leave", dates: "14–15 May", days: 2, status: "approved" },
  { id: "l4", type: "Unpaid Leave", dates: "03 Mar", days: 1, status: "rejected" },
];

const EMPLOYEE_PAYSLIPS = [
  { id: "p1", month: "August 2026", amount: "₹ 48,500", status: "upcoming" },
  { id: "p2", month: "July 2026", amount: "₹ 48,500", status: "paid" },
  { id: "p3", month: "June 2026", amount: "₹ 47,900", status: "paid" },
  { id: "p4", month: "May 2026", amount: "₹ 47,900", status: "paid" },
];

const TEAM_DIRECTORY = [
  { id: 1, name: "Aarav Khanna", initials: "AK", dept: "Engineering", role: "Backend Engineer" },
  { id: 2, name: "Sana Mehta", initials: "SM", dept: "Design", role: "Product Designer" },
  { id: 3, name: "Rohan Iyer", initials: "RI", dept: "Sales", role: "Account Executive" },
  { id: 4, name: "Priya Nair", initials: "PN", dept: "HR", role: "HR Generalist" },
  { id: 5, name: "Dhruvi", initials: "DH", dept: "Engineering", role: "Frontend Developer" },
];

const INITIAL_ADMIN_EMPLOYEES = [
  { id: 1, name: "Aarav Khanna", initials: "AK", dept: "Engineering", role: "Backend Engineer", status: "present" },
  { id: 2, name: "Sana Mehta", initials: "SM", dept: "Design", role: "Product Designer", status: "present" },
  { id: 3, name: "Rohan Iyer", initials: "RI", dept: "Sales", role: "Account Executive", status: "leave" },
  { id: 4, name: "Priya Nair", initials: "PN", dept: "HR", role: "HR Generalist", status: "present" },
  { id: 5, name: "Karan Verma", initials: "KV", dept: "Engineering", role: "DevOps Engineer", status: "absent" },
  { id: 6, name: "Meera Joshi", initials: "MJ", dept: "Marketing", role: "Content Strategist", status: "present" },
  { id: 7, name: "Devansh Rao", initials: "DR", dept: "Sales", role: "Sales Lead", status: "present" },
  { id: 8, name: "Ishita Kapoor", initials: "IK", dept: "Design", role: "UX Researcher", status: "leave" },
];

const INITIAL_LEAVE_REQUESTS = [
  { id: "r1", name: "Aarav Khanna", initials: "AK", type: "Annual Leave", dates: "24–28 August", days: 5, status: "pending" },
  { id: "r2", name: "Sana Mehta", initials: "SM", type: "Sick Leave", dates: "29 August", days: 1, status: "pending" },
  { id: "r3", name: "Karan Verma", initials: "KV", type: "Annual Leave", dates: "02–03 September", days: 2, status: "pending" },
  { id: "r4", name: "Devansh Rao", initials: "DR", type: "Sick Leave", dates: "12 August", days: 1, status: "approved" },
  { id: "r5", name: "Ishita Kapoor", initials: "IK", type: "Unpaid Leave", dates: "05 August", days: 1, status: "rejected" },
];

const INITIAL_ADMIN_PAYROLL = [
  { id: 1, name: "Aarav Khanna", initials: "AK", dept: "Engineering", amount: "₹ 62,000", status: "paid" },
  { id: 2, name: "Sana Mehta", initials: "SM", dept: "Design", amount: "₹ 58,400", status: "paid" },
  { id: 3, name: "Rohan Iyer", initials: "RI", dept: "Sales", amount: "₹ 51,200", status: "pending" },
  { id: 4, name: "Priya Nair", initials: "PN", dept: "HR", amount: "₹ 49,800", status: "pending" },
  { id: 5, name: "Karan Verma", initials: "KV", dept: "Engineering", amount: "₹ 64,500", status: "pending" },
];

const NAV_ITEMS = ["Overview", "Attendance", "Leave", "Payroll", "People"];

/* ============================================================
   HELPERS
   ============================================================ */
function formatDuration(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
}
function formatClock(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/* ============================================================
   METABALL FIELD (unchanged)
   ============================================================ */
function MetaballField() {
  const svgRef = useRef(null);

  const blobsRef = useRef(
    initialBlobs.map((blob) => ({
      ...blob,
      baseX: blob.x,
      baseY: blob.y,
      vx: 0,
      vy: 0,
    }))
  );

  const mouseRef = useRef({
    x: 50,
    y: 50,
    cursorX: 50,
    cursorY: 50,
    active: false,
  });

  useEffect(() => {
    let frame;

    const animate = () => {
      const mouse = mouseRef.current;

      blobsRef.current.forEach((blob) => {
        const dx = mouse.x - blob.x;
        const dy = mouse.y - blob.y;
        const distance = Math.hypot(dx, dy);
        const range = 38;

        if (mouse.active && distance < range) {
          const strength = 1 - distance / range;
          blob.vx += dx * strength * 0.018;
          blob.vy += dy * strength * 0.018;
        }

        blob.vx += (blob.baseX - blob.x) * 0.003;
        blob.vy += (blob.baseY - blob.y) * 0.003;
        blob.vx *= 0.91;
        blob.vy *= 0.91;
        blob.x += blob.vx;
        blob.y += blob.vy;
      });

      mouse.cursorX += (mouse.x - mouse.cursorX) * 0.16;
      mouse.cursorY += (mouse.y - mouse.cursorY) * 0.16;

      if (svgRef.current) {
        blobsRef.current.forEach((blob) => {
          svgRef.current
            .querySelectorAll(`[data-blob-id="${blob.id}"]`)
            .forEach((circle) => {
              circle.setAttribute("cx", blob.x);
              circle.setAttribute("cy", blob.y);
            });
        });

        svgRef.current
          .querySelectorAll("[data-cursor-blob]")
          .forEach((circle) => {
            circle.setAttribute("cx", mouse.cursorX);
            circle.setAttribute("cy", mouse.cursorY);
            circle.setAttribute("opacity", mouse.active ? "1" : "0");
          });
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 100;
    mouseRef.current.y = ((event.clientY - rect.top) / rect.height) * 100;
    mouseRef.current.active = true;
  };

  return (
    <div
      className="metaball-field"
      onPointerMove={move}
      onPointerLeave={() => {
        mouseRef.current.active = false;
      }}
    >
      <svg
        ref={svgRef}
        className="metaball-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="soft-yellow" cx="34%" cy="27%">
            <stop offset="0%" stopColor="#fffef8" stopOpacity="0.3" />
            <stop offset="46%" stopColor="#fff7a8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffe95b" stopOpacity="0.1" />
          </radialGradient>

          <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 1
                0 1 0 0 0.86
                0 0 1 0 0.2
                0 0 0 8 -4
              "
            />
          </filter>
        </defs>

        <g>
          {initialBlobs.map((blob) => (
            <circle
              key={`fill-${blob.id}`}
              data-blob-id={blob.id}
              cx={blob.x}
              cy={blob.y}
              r={blob.size}
              fill="url(#soft-yellow)"
            />
          ))}
          <circle
            data-cursor-blob
            cx="50"
            cy="50"
            r="8"
            fill="url(#soft-yellow)"
            opacity="0"
          />
        </g>

        <g filter="url(#soft-glow)" opacity="0.38">
          {initialBlobs.map((blob) => (
            <circle
              key={`glow-${blob.id}`}
              data-blob-id={blob.id}
              cx={blob.x}
              cy={blob.y}
              r={blob.size}
              fill="#fff000"
            />
          ))}
          <circle
            data-cursor-blob
            cx="50"
            cy="50"
            r="8"
            fill="#fff000"
            opacity="0"
          />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================
   LOGIN PAGE (unchanged)
   ============================================================ */
function LoginPage({ role, onLogin, onBack }) {
  const isAdmin = role === "admin";

  return (
    <main className="login-page">
      <button className="portal-back" onClick={onBack}>
        ← BACK TO DAYFLOW
      </button>

      <section className="login-panel">
        <div className="login-brand">DAYFLOW</div>

        <p className="portal-label">
          {isAdmin ? "ADMIN LOGIN" : "EMPLOYEE LOGIN"}
        </p>

        <h1>
          {isAdmin ? "YOUR PEOPLE," : "YOUR WORKDAY,"}
          <br />
          {isAdmin ? "IN FLOW." : "IN FLOW."}
        </h1>

        <p className="login-copy">
          {isAdmin
            ? "Manage your team, attendance, leave, and payroll from one calm workspace."
            : "Check in, manage leave, and stay on top of your workday."}
        </p>

        <form
          className="login-form"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <label>
            WORK EMAIL
            <input type="email" placeholder="you@company.com" required />
          </label>

          <label>
            PASSWORD
            <input type="password" placeholder="Enter your password" required />
          </label>

          <button type="submit">
            ENTER {isAdmin ? "ADMIN" : "EMPLOYEE"} WORKSPACE →
          </button>
        </form>

        <small className="demo-note">
          DEMO MODE — ANY EMAIL AND PASSWORD WILL WORK
        </small>
      </section>
    </main>
  );
}

/* ============================================================
   SHARED UI PRIMITIVES — Toasts, Modal, Command Palette
   ============================================================ */
function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type || "default"}`} onClick={() => onDismiss(t.id)}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

function Modal({ title, subtitle, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="portal-label">{subtitle}</p>
            <h3>{title}</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function CommandPalette({ actions, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="command-overlay" onClick={onClose}>
      <div className="command-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="command-input"
          placeholder="Type a command… (e.g. leave, payroll, check in)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="command-list">
          {filtered.length === 0 && (
            <div className="command-empty">No matching commands.</div>
          )}
          {filtered.map((a) => (
            <button
              key={a.label}
              className="command-item"
              onClick={() => {
                a.run();
                onClose();
              }}
            >
              <span>{a.label}</span>
              <i>↵</i>
            </button>
          ))}
        </div>
        <div className="command-hint">ESC TO CLOSE · CTRL/⌘ + K TO REOPEN</div>
      </div>
    </div>
  );
}

/* ============================================================
   SIDEBAR — now fully functional
   ============================================================ */
function Sidebar({ role, activeSection, onNavigate, onLogout, pendingCount }) {
  return (
    <aside className="portal-sidebar">
      <strong>DAYFLOW</strong>

      <nav>
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            className={activeSection === item ? "portal-active" : ""}
            onClick={() => onNavigate(item)}
          >
            {item}
            {item === "Leave" && role === "admin" && pendingCount > 0 && (
              <span className="nav-badge">{pendingCount}</span>
            )}
          </button>
        ))}
      </nav>

      <button className="logout-button" onClick={onLogout}>
        LOG OUT →
      </button>
    </aside>
  );
}

/* ============================================================
   EMPLOYEE SECTIONS
   ============================================================ */
function EmployeeOverview({ checkedIn, checkInTime, elapsed, onCheckIn, onCheckOut, streak, pendingLeaveCount, onNavigate }) {
  return (
    <>
      <section className="portal-activity">
        <div>
          <p className="portal-label">YOUR WORKDAY</p>
          <h2>
            {checkedIn ? "Your day is perfectly aligned." : "Ready to start your day?"}
          </h2>
          <div className="flow-actions">
            {!checkedIn ? (
              <button className="flow-button" onClick={onCheckIn}>CHECK IN →</button>
            ) : (
              <button className="flow-button flow-button-alt" onClick={onCheckOut}>CHECK OUT</button>
            )}
            <div className="streak-meter" title={`${streak}-day streak`}>
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className={i < streak ? "streak-tick filled" : "streak-tick"} />
              ))}
              <small>{streak}-DAY STREAK</small>
            </div>
          </div>
        </div>

        <div className="activity-bars">
          <i style={{ height: "35%" }} />
          <i style={{ height: "62%" }} />
          <i style={{ height: "45%" }} />
          <i style={{ height: checkedIn ? `${Math.min(96, 20 + (elapsed / 288))}%` : "20%", background: "#e9de63" }} />
          <i style={{ height: "70%" }} />
          <i style={{ height: "54%" }} />
          <i style={{ height: "82%" }} />
        </div>
      </section>

      <div className="portal-stats">
        <article>
          <span>{checkedIn ? "WORKING SINCE" : "CHECKED IN"}</span>
          <strong>{checkInTime ? formatClock(checkInTime) : "—"}</strong>
          <small>{checkedIn ? `${formatDuration(elapsed)} today` : "Not checked in yet"}</small>
        </article>

        <article>
          <span>LEAVE BALANCE</span>
          <strong>12 days</strong>
          <small>{pendingLeaveCount} request pending</small>
        </article>

        <article>
          <span>PAYROLL</span>
          <strong>₹ 48,500</strong>
          <small>Next payday 28 Aug</small>
        </article>
      </div>

      <section className="quick-links">
        <button onClick={() => onNavigate("Attendance")}>ATTENDANCE ↗</button>
        <button onClick={() => onNavigate("Leave")}>APPLY LEAVE ↗</button>
        <button onClick={() => onNavigate("Payroll")}>VIEW PAYSLIP ↗</button>
      </section>
    </>
  );
}

function EmployeeAttendance({ checkedIn, checkInTime, elapsed, onCheckIn, onCheckOut }) {
  return (
    <>
      <section className="portal-activity">
        <div>
          <p className="portal-label">TODAY</p>
          <h2>{checkedIn ? formatDuration(elapsed) : "Not checked in"}</h2>
          <div className="flow-actions">
            {!checkedIn ? (
              <button className="flow-button" onClick={onCheckIn}>CHECK IN →</button>
            ) : (
              <button className="flow-button flow-button-alt" onClick={onCheckOut}>CHECK OUT</button>
            )}
          </div>
        </div>
        <div className="week-strip">
          {WEEK_DAYS.map((d) => (
            <div key={d.day} className={`week-day week-day-${checkedIn && d.status === "today" ? "present" : d.status}`}>
              <span>{d.day}</span>
              <strong>{d.date}</strong>
            </div>
          ))}
        </div>
      </section>

      <p className="portal-label section-gap">ATTENDANCE HISTORY</p>
      <table className="data-table">
        <thead>
          <tr><th>DATE</th><th>CHECK-IN</th><th>CHECK-OUT</th><th>DURATION</th><th>STATUS</th></tr>
        </thead>
        <tbody>
          {EMPLOYEE_ATTENDANCE_LOG.map((row) => (
            <tr key={row.date}>
              <td>{row.date}</td>
              <td>{row.checkIn}</td>
              <td>{row.checkOut}</td>
              <td>{row.duration}</td>
              <td><span className={`status-pill status-${row.status}`}>{row.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function EmployeeLeave({ history, onOpenApply }) {
  const balances = [
    { type: "Annual Leave", used: 5, total: 18 },
    { type: "Sick Leave", used: 2, total: 8 },
    { type: "Unpaid Leave", used: 1, total: "—" },
  ];
  return (
    <>
      <div className="section-head-row">
        <p className="portal-label">LEAVE BALANCE</p>
        <button className="flow-button" onClick={onOpenApply}>APPLY LEAVE →</button>
      </div>

      <div className="balance-grid">
        {balances.map((b) => (
          <article key={b.type} className="balance-card">
            <span>{b.type}</span>
            <strong>{b.used} <small>/ {b.total} used</small></strong>
            {b.total !== "—" && (
              <div className="balance-bar">
                <div className="balance-fill" style={{ width: `${(b.used / b.total) * 100}%` }} />
              </div>
            )}
          </article>
        ))}
      </div>

      <p className="portal-label section-gap">REQUEST HISTORY</p>
      <div className="approval-list">
        {history.map((req) => (
          <article key={req.id}>
            <span>{req.days}d</span>
            <div>
              <strong>{req.type}</strong>
              <small>{req.dates}</small>
            </div>
            <span className={`status-pill status-${req.status}`}>{req.status}</span>
          </article>
        ))}
      </div>
    </>
  );
}

function EmployeePayroll({ onDownload }) {
  return (
    <>
      <div className="portal-stats">
        <article>
          <span>NET PAY — AUGUST</span>
          <strong>₹ 48,500</strong>
          <small>Before tax: ₹ 56,200</small>
        </article>
        <article>
          <span>NEXT PAYDAY</span>
          <strong>28 AUG</strong>
          <small>Processed automatically</small>
        </article>
        <article>
          <span>YTD EARNINGS</span>
          <strong>₹ 3,88,000</strong>
          <small>Jan – Aug 2026</small>
        </article>
      </div>

      <p className="portal-label section-gap">PAYSLIPS</p>
      <div className="payslip-list">
        {EMPLOYEE_PAYSLIPS.map((slip) => (
          <article key={slip.id} className="payslip-item">
            <div>
              <strong>{slip.month}</strong>
              <small>{slip.amount}</small>
            </div>
            <span className={`status-pill status-${slip.status === "upcoming" ? "pending" : "paid"}`}>
              {slip.status}
            </span>
            <button
              disabled={slip.status === "upcoming"}
              onClick={() => onDownload(slip)}
            >
              DOWNLOAD
            </button>
          </article>
        ))}
      </div>
    </>
  );
}

function EmployeePeople() {
  const [query, setQuery] = useState("");
  const filtered = TEAM_DIRECTORY.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) || p.dept.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <div className="people-toolbar">
        <input
          className="search-input"
          placeholder="Search your organization…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <table className="data-table">
        <thead><tr><th></th><th>NAME</th><th>DEPARTMENT</th><th>ROLE</th></tr></thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td><i className="row-avatar">{p.initials}</i></td>
              <td>{p.name}</td>
              <td>{p.dept}</td>
              <td>{p.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* ============================================================
   ADMIN SECTIONS
   ============================================================ */
function AdminOverview({ employees, leaveRequests, onNavigate }) {
  const present = employees.filter((e) => e.status === "present").length;
  const pending = leaveRequests.filter((r) => r.status === "pending").length;

  return (
    <>
      <section className="portal-activity">
        <div>
          <p className="portal-label">TODAY'S TEAM FLOW</p>
          <h2>Everything is moving in the right direction.</h2>
          <div className="flow-actions">
            <button className="flow-button" onClick={() => onNavigate("Leave")}>REVIEW LEAVE →</button>
          </div>
        </div>
        <div className="activity-bars">
          <i style={{ height: "35%" }} /><i style={{ height: "62%" }} /><i style={{ height: "45%" }} />
          <i style={{ height: "90%", background: "#e9de63" }} /><i style={{ height: "70%" }} />
          <i style={{ height: "54%" }} /><i style={{ height: "82%" }} />
        </div>
      </section>

      <div className="portal-stats">
        <article>
          <span>TEAM PRESENT</span>
          <strong>{present} / {employees.length}</strong>
          <small>{employees.length - present} people away today</small>
        </article>
        <article>
          <span>PENDING LEAVE</span>
          <strong>{String(pending).padStart(2, "0")}</strong>
          <small>Requests to review</small>
        </article>
        <article>
          <span>NEXT PAYROLL</span>
          <strong>28 AUG</strong>
          <small>Processing soon</small>
        </article>
      </div>

      <p className="portal-label section-gap">PENDING APPROVALS</p>
      <div className="approval-list">
        {leaveRequests.filter((r) => r.status === "pending").length === 0 && (
          <p className="empty-state">All caught up — no pending leave requests.</p>
        )}
        {leaveRequests.filter((r) => r.status === "pending").slice(0, 3).map((r) => (
          <article key={r.id}>
            <span>{r.initials}</span>
            <div>
              <strong>{r.name}</strong>
              <small>{r.type} · {r.dates}</small>
            </div>
            <button onClick={() => onNavigate("Leave")}>REVIEW</button>
          </article>
        ))}
      </div>
    </>
  );
}

function AdminAttendance({ employees }) {
  const present = employees.filter((e) => e.status === "present").length;
  const leave = employees.filter((e) => e.status === "leave").length;
  const absent = employees.filter((e) => e.status === "absent").length;
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? employees : employees.filter((e) => e.status === filter);

  return (
    <>
      <div className="portal-stats">
        <article><span>PRESENT</span><strong>{present}</strong><small>Checked in today</small></article>
        <article><span>ON LEAVE</span><strong>{leave}</strong><small>Approved absence</small></article>
        <article><span>ABSENT</span><strong>{absent}</strong><small>No check-in recorded</small></article>
      </div>

      <div className="section-head-row section-gap">
        <p className="portal-label">TEAM ATTENDANCE — TODAY</p>
        <div className="dashboard-toggle">
          {["all", "present", "leave", "absent"].map((f) => (
            <button key={f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <table className="data-table">
        <thead><tr><th></th><th>NAME</th><th>DEPARTMENT</th><th>STATUS</th></tr></thead>
        <tbody>
          {filtered.map((e) => (
            <tr key={e.id}>
              <td><i className="row-avatar">{e.initials}</i></td>
              <td>{e.name}</td>
              <td>{e.dept}</td>
              <td><span className={`status-pill status-${e.status}`}>{e.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function AdminLeave({ requests, onApprove, onReject }) {
  const [tab, setTab] = useState("pending");
  const filtered = requests.filter((r) => r.status === tab);

  return (
    <>
      <div className="section-head-row">
        <p className="portal-label">LEAVE REQUESTS</p>
        <div className="dashboard-toggle">
          {["pending", "approved", "rejected"].map((t) => (
            <button key={t} className={tab === t ? "selected" : ""} onClick={() => setTab(t)}>
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="approval-list section-gap">
        {filtered.length === 0 && <p className="empty-state">Nothing here yet.</p>}
        {filtered.map((r) => (
          <article key={r.id}>
            <span>{r.initials}</span>
            <div>
              <strong>{r.name}</strong>
              <small>{r.type} · {r.dates} · {r.days} day{r.days > 1 ? "s" : ""}</small>
            </div>
            {tab === "pending" ? (
              <div className="approval-actions">
                <button className="reject" onClick={() => onReject(r.id)}>REJECT</button>
                <button onClick={() => onApprove(r.id)}>APPROVE</button>
              </div>
            ) : (
              <span className={`status-pill status-${r.status}`}>{r.status}</span>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

function AdminPayroll({ payroll, onRunPayroll }) {
  const pendingCount = payroll.filter((p) => p.status === "pending").length;
  const total = payroll.reduce((sum, p) => sum + Number(p.amount.replace(/[^\d]/g, "")), 0);

  return (
    <>
      <div className="portal-stats">
        <article><span>TOTAL PAYROLL</span><strong>₹ {total.toLocaleString("en-IN")}</strong><small>This cycle</small></article>
        <article><span>PENDING</span><strong>{pendingCount}</strong><small>Employees unpaid</small></article>
        <article><span>PAY DATE</span><strong>28 AUG</strong><small>Auto-scheduled</small></article>
      </div>

      <div className="section-head-row section-gap">
        <p className="portal-label">PAYROLL — AUGUST 2026</p>
        <button className="flow-button" disabled={pendingCount === 0} onClick={onRunPayroll}>
          {pendingCount === 0 ? "ALL PAID" : `RUN PAYROLL (${pendingCount}) →`}
        </button>
      </div>

      <table className="data-table">
        <thead><tr><th></th><th>NAME</th><th>DEPARTMENT</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
        <tbody>
          {payroll.map((p) => (
            <tr key={p.id}>
              <td><i className="row-avatar">{p.initials}</i></td>
              <td>{p.name}</td>
              <td>{p.dept}</td>
              <td>{p.amount}</td>
              <td><span className={`status-pill status-${p.status === "paid" ? "approved" : "pending"}`}>{p.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function AdminPeople({ employees, onAdd, onToggleStatus }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const departments = ["all", ...new Set(employees.map((e) => e.dept))];
  const filtered = employees.filter(
    (e) =>
      (dept === "all" || e.dept === dept) &&
      e.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <div className="people-toolbar">
        <input
          className="search-input"
          placeholder="Search employees…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="filter-select" value={dept} onChange={(e) => setDept(e.target.value)}>
          {departments.map((d) => (
            <option key={d} value={d}>{d === "all" ? "ALL DEPARTMENTS" : d.toUpperCase()}</option>
          ))}
        </select>
        <button className="flow-button" onClick={() => setModalOpen(true)}>ADD EMPLOYEE →</button>
      </div>

      <table className="data-table">
        <thead><tr><th></th><th>NAME</th><th>DEPARTMENT</th><th>ROLE</th><th>STATUS</th><th></th></tr></thead>
        <tbody>
          {filtered.map((e) => (
            <tr key={e.id}>
              <td><i className="row-avatar">{e.initials}</i></td>
              <td>{e.name}</td>
              <td>{e.dept}</td>
              <td>{e.role}</td>
              <td><span className={`status-pill status-${e.status}`}>{e.status}</span></td>
              <td>
                <button className="link-button" onClick={() => onToggleStatus(e.id)}>
                  {e.status === "absent" ? "MARK PRESENT" : "MARK ABSENT"}
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={6} className="empty-state">No employees match your search.</td></tr>
          )}
        </tbody>
      </table>

      {modalOpen && (
        <Modal title="Add a new employee" subtitle="PEOPLE" onClose={() => setModalOpen(false)}>
          <form
            className="modal-form"
            onSubmit={(ev) => {
              ev.preventDefault();
              const data = new FormData(ev.target);
              onAdd({
                name: data.get("name"),
                dept: data.get("dept"),
                role: data.get("role"),
              });
              setModalOpen(false);
            }}
          >
            <label>FULL NAME<input name="name" required placeholder="e.g. Neha Kulkarni" /></label>
            <label>DEPARTMENT<input name="dept" required placeholder="e.g. Engineering" /></label>
            <label>ROLE<input name="role" required placeholder="e.g. QA Engineer" /></label>
            <button type="submit">ADD TO ORGANIZATION →</button>
          </form>
        </Modal>
      )}
    </>
  );
}

/* ============================================================
   LEAVE APPLY MODAL (employee)
   ============================================================ */
function LeaveApplyModal({ onClose, onSubmit }) {
  return (
    <Modal title="Apply for leave" subtitle="LEAVE" onClose={onClose}>
      <form
        className="modal-form"
        onSubmit={(ev) => {
          ev.preventDefault();
          const data = new FormData(ev.target);
          onSubmit({
            type: data.get("type"),
            dates: data.get("dates"),
            days: Number(data.get("days")) || 1,
          });
        }}
      >
        <label>
          LEAVE TYPE
          <select name="type" defaultValue="Annual Leave">
            <option>Annual Leave</option>
            <option>Sick Leave</option>
            <option>Unpaid Leave</option>
          </select>
        </label>
        <label>DATES<input name="dates" required placeholder="e.g. 02–03 Sep" /></label>
        <label>NUMBER OF DAYS<input name="days" type="number" min="1" defaultValue="1" required /></label>
        <button type="submit">SUBMIT REQUEST →</button>
      </form>
    </Modal>
  );
}

/* ============================================================
   DASHBOARD PAGE — state, routing between sections, all logic
   ============================================================ */
function DashboardPage({ role, onLogout }) {
  const isAdmin = role === "admin";
  const [activeSection, setActiveSection] = useState("Overview");

  // Attendance / check-in state (employee)
  const [checkedIn, setCheckedIn] = useState(true);
  const [checkInTime, setCheckInTime] = useState(() => {
    const d = new Date();
    d.setHours(9, 2, 0, 0);
    return d;
  });
  const [elapsed, setElapsed] = useState(3600 * 7 + 60 * 42);
  const [streak, setStreak] = useState(6);

  useEffect(() => {
    if (!checkedIn) return;
    const interval = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [checkedIn]);

  // Leave state
  const [employeeLeaveHistory, setEmployeeLeaveHistory] = useState(INITIAL_EMPLOYEE_LEAVE_HISTORY);
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaveRequests, setLeaveRequests] = useState(INITIAL_LEAVE_REQUESTS);

  // Admin employees / payroll
  const [employees, setEmployees] = useState(INITIAL_ADMIN_EMPLOYEES);
  const [payroll, setPayroll] = useState(INITIAL_ADMIN_PAYROLL);

  // Toasts
  const [toasts, setToasts] = useState([]);
  const pushToast = (message, type = "default") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };
  const dismissToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  // Command palette
  const [paletteOpen, setPaletteOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleCheckIn = () => {
    setCheckedIn(true);
    setCheckInTime(new Date());
    setElapsed(0);
    pushToast("Checked in — have a great day.", "good");
  };
  const handleCheckOut = () => {
    setCheckedIn(false);
    pushToast(`Checked out after ${formatDuration(elapsed)}.`, "default");
  };

  const handleApprove = (id) => {
    setLeaveRequests((reqs) => reqs.map((r) => (r.id === id ? { ...r, status: "approved" } : r)));
    pushToast("Leave request approved.", "good");
  };
  const handleReject = (id) => {
    setLeaveRequests((reqs) => reqs.map((r) => (r.id === id ? { ...r, status: "rejected" } : r)));
    pushToast("Leave request rejected.", "bad");
  };
  const handleApplyLeave = (payload) => {
    setEmployeeLeaveHistory((h) => [
      { id: `l${Date.now()}`, type: payload.type, dates: payload.dates, days: payload.days, status: "pending" },
      ...h,
    ]);
    setLeaveModalOpen(false);
    pushToast("Leave request submitted for approval.", "good");
  };

  const handleDownloadPayslip = (slip) => {
    const content = `DAYFLOW PAYSLIP\n${slip.month}\nNet Pay: ${slip.amount}\nStatus: ${slip.status}\n`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Dayflow-Payslip-${slip.month.replace(" ", "-")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast(`Downloading payslip for ${slip.month}.`, "good");
  };

  const handleRunPayroll = () => {
    setPayroll((p) => p.map((row) => ({ ...row, status: "paid" })));
    pushToast("Payroll processed for all employees.", "good");
  };

  const handleAddEmployee = ({ name, dept, role: jobRole }) => {
    const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
    setEmployees((e) => [...e, { id: Date.now(), name, dept, role: jobRole, initials, status: "present" }]);
    pushToast(`${name} added to the organization.`, "good");
  };
  const handleToggleStatus = (id) => {
    setEmployees((e) =>
      e.map((emp) => (emp.id === id ? { ...emp, status: emp.status === "absent" ? "present" : "absent" } : emp))
    );
  };

  const pendingLeaveCount = isAdmin
    ? leaveRequests.filter((r) => r.status === "pending").length
    : employeeLeaveHistory.filter((r) => r.status === "pending").length;

  const commandActions = [
    { label: "Go to Overview", run: () => setActiveSection("Overview") },
    { label: "Go to Attendance", run: () => setActiveSection("Attendance") },
    { label: "Go to Leave", run: () => setActiveSection("Leave") },
    { label: "Go to Payroll", run: () => setActiveSection("Payroll") },
    { label: "Go to People", run: () => setActiveSection("People") },
    !isAdmin && {
      label: checkedIn ? "Check out" : "Check in",
      run: checkedIn ? handleCheckOut : handleCheckIn,
    },
    !isAdmin && { label: "Apply for leave", run: () => { setActiveSection("Leave"); setLeaveModalOpen(true); } },
    { label: "Log out", run: onLogout },
  ].filter(Boolean);

  return (
    <main className="portal-dashboard">
      <Sidebar
        role={role}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onLogout={onLogout}
        pendingCount={pendingLeaveCount}
      />

      <section className="portal-content">
        <header className="portal-header">
          <div>
            <p className="portal-label">{isAdmin ? "ADMIN WORKSPACE" : "EMPLOYEE WORKSPACE"}</p>
            <h1>{activeSection === "Overview" ? "Good morning, Dhruvi." : activeSection}</h1>
          </div>

          <div className="header-actions">
            <button className="command-trigger" onClick={() => setPaletteOpen(true)}>
              ⌘K QUICK ACTIONS
            </button>
            <div className="portal-user">
              <span>{isAdmin ? "ADMIN" : "EMPLOYEE"}</span>
              <i>DH</i>
            </div>
          </div>
        </header>

        {isAdmin ? (
          <>
            {activeSection === "Overview" && (
              <AdminOverview employees={employees} leaveRequests={leaveRequests} onNavigate={setActiveSection} />
            )}
            {activeSection === "Attendance" && <AdminAttendance employees={employees} />}
            {activeSection === "Leave" && (
              <AdminLeave requests={leaveRequests} onApprove={handleApprove} onReject={handleReject} />
            )}
            {activeSection === "Payroll" && <AdminPayroll payroll={payroll} onRunPayroll={handleRunPayroll} />}
            {activeSection === "People" && (
              <AdminPeople employees={employees} onAdd={handleAddEmployee} onToggleStatus={handleToggleStatus} />
            )}
          </>
        ) : (
          <>
            {activeSection === "Overview" && (
              <EmployeeOverview
                checkedIn={checkedIn}
                checkInTime={checkInTime}
                elapsed={elapsed}
                onCheckIn={handleCheckIn}
                onCheckOut={handleCheckOut}
                streak={streak}
                pendingLeaveCount={pendingLeaveCount}
                onNavigate={setActiveSection}
              />
            )}
            {activeSection === "Attendance" && (
              <EmployeeAttendance
                checkedIn={checkedIn}
                checkInTime={checkInTime}
                elapsed={elapsed}
                onCheckIn={handleCheckIn}
                onCheckOut={handleCheckOut}
              />
            )}
            {activeSection === "Leave" && (
              <EmployeeLeave history={employeeLeaveHistory} onOpenApply={() => setLeaveModalOpen(true)} />
            )}
            {activeSection === "Payroll" && <EmployeePayroll onDownload={handleDownloadPayslip} />}
            {activeSection === "People" && <EmployeePeople />}
          </>
        )}
      </section>

      {leaveModalOpen && (
        <LeaveApplyModal onClose={() => setLeaveModalOpen(false)} onSubmit={handleApplyLeave} />
      )}
      {paletteOpen && (
        <CommandPalette actions={commandActions} onClose={() => setPaletteOpen(false)} />
      )}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </main>
  );
}

/* ============================================================
   APP — landing / routing shell
   ============================================================ */
function App() {
  const [activeModule, setActiveModule] = useState(modules[0]);
  const [dashboardMode, setDashboardMode] = useState("employee");
  const [screen, setScreen] = useState("home");
  const [role, setRole] = useState("employee");

  const openLogin = (selectedRole) => {
    setRole(selectedRole);
    setScreen("login");
  };

  const login = () => {
    setScreen("dashboard");
  };

  const goHome = () => {
    setScreen("home");
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openDashboard = (mode) => {
    setRole(mode);
    setScreen("dashboard");
  };

  if (screen === "login") {
    return <LoginPage role={role} onLogin={login} onBack={goHome} />;
  }

  if (screen === "dashboard") {
    return <DashboardPage role={role} onLogout={goHome} />;
  }

  return (
    <main className="page">
      <header className="nav">
        <div className="brand">DAYFLOW</div>

        <div className="nav-right">
          <button className="nav-link" onClick={() => openLogin("employee")}>Employee</button>
          <button className="nav-link" onClick={() => openLogin("admin")}>Admin</button>
          <button className="start-button" onClick={() => scrollTo("get-started")}>Get started</button>
        </div>
      </header>

      <section className="hero">
        <MetaballField />

        <div className="hero-video">
          <video autoPlay muted loop playsInline>
            <source src="/dayflow-video.mp4" type="video/mp4" />
          </video>

          <div className="video-info">
            <span>DAYFLOW</span>
            <span>01 / 04</span>
          </div>
        </div>

        <div className="hero-title">
          <h1>EVERY WORKDAY,</h1>
          <h1>PERFECTLY ALIGNED.</h1>
        </div>

        <div className="hero-description">
          <p className="description-bold">
            Everything your workday needs, flowing in one direction.
          </p>
          <p>
            Attendance, leave, payroll and people — flowing through one calm,
            connected system. Built for employees who want clarity and HR teams
            who want control.
          </p>
        </div>

        <div className="interaction-hint">MOVE THROUGH THE FLOW</div>
      </section>

      <section className="workday section">
        <p className="section-label">01 / THE DAYFLOW SYSTEM</p>
        <div className="section-intro">
          <h2>ONE WORKDAY.<br />ONE FLOW.</h2>
          <p>
            From the moment you check in to the moment you check out, Dayflow
            keeps everything connected.
          </p>
        </div>
        <div className="timeline">
          <article><span>09:00</span><i /><strong>CHECK IN</strong></article>
          <article><span>12:30</span><i /><strong>BREAK</strong></article>
          <article><span>14:00</span><i /><strong>LEAVE</strong></article>
          <article><span>18:00</span><i /><strong>CHECK OUT</strong></article>
        </div>
      </section>

      <section className="modules section">
        <p className="section-label">02 / FOUR CORE MODULES</p>
        <div className="module-showcase">
          <div className="module-menu">
            {modules.map((module) => (
              <button
                key={module.id}
                className={activeModule.id === module.id ? "module-menu-item active" : "module-menu-item"}
                onMouseEnter={() => setActiveModule(module)}
                onClick={() => setActiveModule(module)}
              >
                <span>{module.number}</span>
                <strong>{module.title}</strong>
                <i>↗</i>
              </button>
            ))}
          </div>

          <article className="active-module-preview">
            <span className="section-label">{activeModule.number} / DAYFLOW MODULE</span>
            <h2>{activeModule.title}</h2>
            <p>{activeModule.description}</p>
            <div className="active-module-card">
              <small>{activeModule.topLabel}</small>
              <strong>{activeModule.mainValue}</strong>
              <span>{activeModule.mainLabel}</span>
              <hr />
              <b>{activeModule.bottomValue}</b>
              <span>{activeModule.bottomLabel}</span>
            </div>
          </article>
        </div>
      </section>

      <section className="everyone section">
        <p className="section-label">03 / FOR EVERYONE</p>
        <h2>ONE SYSTEM.<br />TWO CLEAR VIEWS.</h2>
        <div className="audience-grid">
          <article className="audience-card">
            <span>01 / EMPLOYEE</span>
            <h3>Your workday,<br />without the guesswork.</h3>
            <ul>
              <li>Track attendance</li>
              <li>Request leave</li>
              <li>View payslips</li>
              <li>Manage your profile</li>
            </ul>
            <button className="nav-link" onClick={() => openLogin("employee")}>Employee</button>
          </article>

          <article className="audience-card">
            <span>02 / ADMIN</span>
            <h3>Your people,<br />without the chaos.</h3>
            <ul>
              <li>Manage employees</li>
              <li>Approve leave</li>
              <li>Process payroll</li>
              <li>View reporting</li>
            </ul>
            <button className="nav-link" onClick={() => openLogin("admin")}>Admin</button>
          </article>
        </div>
      </section>

      <section className="connected section">
        <p className="section-label">04 / EVERYTHING CONNECTED</p>
        <h2>NOTHING<br />SCATTERED.</h2>
        <div className="connection-flow">
          <span>EMPLOYEES</span><i /><span>ATTENDANCE</span><i /><span>LEAVE</span><i /><span>PAYROLL</span><i /><span>REPORTING</span>
        </div>
      </section>

      <section className="product-preview section" id="product-preview">
        <p className="section-label">05 / PRODUCT PREVIEW</p>
        <div className="preview-heading">
          <h2>SEE DAYFLOW<br />IN ACTION.</h2>
          <div className="dashboard-toggle">
            <button
              className={dashboardMode === "employee" ? "selected" : ""}
              onClick={() => setDashboardMode("employee")}
            >
              Employee
            </button>
            <button
              className={dashboardMode === "admin" ? "selected" : ""}
              onClick={() => setDashboardMode("admin")}
            >
              Admin
            </button>
          </div>
        </div>

        <div className="product-window">
          <div className="window-top">
            <span>● ● ●</span>
            <span>dayflow.app/{dashboardMode === "employee" ? "employee" : "admin"}</span>
            <span>LIVE</span>
          </div>

          <div className="dashboard">
            <aside>
              <strong>DAYFLOW</strong>
              <span className="active">Overview</span>
              <span>Attendance</span>
              <span>Leave</span>
              <span>Payroll</span>
              <span>People</span>
            </aside>

            {dashboardMode === "employee" ? (
              <div className="dashboard-content">
                <small>EMPLOYEE WORKSPACE</small>
                <h3>Good morning, Dhruvi.</h3>
                <div className="dashboard-stats">
                  <article><span>CHECKED IN</span><strong>09:02</strong><small>Monday · August 22</small></article>
                  <article><span>LEAVE BALANCE</span><strong>12 days</strong><small>Available this year</small></article>
                  <article><span>PAYROLL</span><strong>₹ 48,500</strong><small>This month</small></article>
                </div>
              </div>
            ) : (
              <div className="dashboard-content">
                <small>ADMIN WORKSPACE</small>
                <h3>Good morning, Dhruvi.</h3>
                <div className="dashboard-stats">
                  <article><span>TEAM PRESENT</span><strong>42 / 48</strong><small>6 people away today</small></article>
                  <article><span>PENDING LEAVE</span><strong>08</strong><small>Requests to review</small></article>
                  <article><span>NEXT PAYROLL</span><strong>28 AUG</strong><small>Processing soon</small></article>
                </div>
              </div>
            )}
          </div>
          <div className="preview-footer">
            <button className="nav-link" onClick={() => openDashboard(dashboardMode)}>
              Open full {dashboardMode} dashboard ↗
            </button>
          </div>
        </div>
      </section>

      <section className="faq section">
        <p className="section-label">06 / QUESTIONS, ANSWERED</p>
        <div className="faq-layout">
          <h2>THE CALM<br />STARTS HERE.</h2>
          <div className="faq-list">
            <details open>
              <summary>What does Dayflow help manage?<b>+</b></summary>
              <p>Dayflow brings attendance, leave, payroll, and people information together in one connected workspace.</p>
            </details>
            <details>
              <summary>Can employees request leave themselves?<b>+</b></summary>
              <p>Employees can request time off, see their balance, and follow the approval process.</p>
            </details>
            <details>
              <summary>Can admins manage payroll and attendance together?<b>+</b></summary>
              <p>Admins can view attendance, manage leave, and organise payroll information from one place.</p>
            </details>
            <details>
              <summary>Is Dayflow suitable for growing teams?<b>+</b></summary>
              <p>Dayflow stays simple for employees while giving teams the control they need to grow.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="final-cta" id="get-started">
        <p className="section-label">07 / START YOUR FLOW</p>
        <h2>READY TO GET<br />YOUR DAY IN FLOW?</h2>
        <div>
          <button onClick={() => openDashboard("employee")}>EMPLOYEE →</button>
          <button className="nav-link" onClick={() => openLogin("admin")}>Admin</button>
        </div>
      </section>

      <footer className="footer">
        <strong>DAYFLOW</strong>
        <span>Everything connected. Nothing scattered.</span>
        <span>© 2026 DAYFLOW</span>
      </footer>
    </main>
  );
}

export default App;
