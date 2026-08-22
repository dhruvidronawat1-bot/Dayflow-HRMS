import { useEffect, useRef, useState } from "react";
import "./App.css";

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
    description: "Know what you’re earning.",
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

function App() {
  const [activeModule, setActiveModule] = useState(modules[0]);
  const [dashboardMode, setDashboardMode] = useState("employee");
  return (
    <main className="page">
      <header className="nav">
        <div className="brand">DAYFLOW</div>

        <div className="nav-right">
          <button className="nav-link">Employee</button>
          <button className="nav-link">Admin</button>
          <button className="start-button">Get started</button>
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
      <span className="section-label">
        {activeModule.number} / DAYFLOW MODULE
      </span>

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
            <button>ENTER EMPLOYEE →</button>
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
            <button>ENTER ADMIN →</button>
          </article>
        </div>
      </section>

      <section className="connected section">
        <p className="section-label">04 / EVERYTHING CONNECTED</p>
        <h2>NOTHING<br />SCATTERED.</h2>

        <div className="connection-flow">
          <span>EMPLOYEES</span><i />
          <span>ATTENDANCE</span><i />
          <span>LEAVE</span><i />
          <span>PAYROLL</span><i />
          <span>REPORTING</span>
        </div>
      </section>

      <section className="product-preview section">
  <p className="section-label">05 / PRODUCT PREVIEW</p>

  <div className="preview-heading">
    <h2>SEE DAYFLOW<br />IN ACTION.</h2>

    <div className="dashboard-toggle">
      <button
        className={dashboardMode === "employee" ? "selected" : ""}
        onClick={() => setDashboardMode("employee")}
      >
        EMPLOYEE
      </button>

      <button
        className={dashboardMode === "admin" ? "selected" : ""}
        onClick={() => setDashboardMode("admin")}
      >
        ADMIN
      </button>
    </div>
  </div>

  <div className="product-window">
    <div className="window-top">
      <span>● ● ●</span>
      <span>
        dayflow.app/{dashboardMode === "employee" ? "employee" : "admin"}
      </span>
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
            <article>
              <span>CHECKED IN</span>
              <strong>09:02</strong>
              <small>Monday · August 22</small>
            </article>

            <article>
              <span>LEAVE BALANCE</span>
              <strong>12 days</strong>
              <small>Available this year</small>
            </article>

            <article>
              <span>PAYROLL</span>
              <strong>₹ 48,500</strong>
              <small>This month</small>
            </article>
          </div>
        </div>
      ) : (
        <div className="dashboard-content">
          <small>ADMIN WORKSPACE</small>
          <h3>Good morning, Dhruvi.</h3>

          <div className="dashboard-stats">
            <article>
              <span>TEAM PRESENT</span>
              <strong>42 / 48</strong>
              <small>6 people away today</small>
            </article>

            <article>
              <span>PENDING LEAVE</span>
              <strong>08</strong>
              <small>Requests to review</small>
            </article>

            <article>
              <span>NEXT PAYROLL</span>
              <strong>28 AUG</strong>
              <small>Processing soon</small>
            </article>
          </div>
        </div>
      )}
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

      <section className="final-cta">
        <p className="section-label">07 / START YOUR FLOW</p>
        <h2>READY TO GET<br />YOUR DAY IN FLOW?</h2>

        <div>
          <button>EMPLOYEE →</button>
          <button>ADMIN →</button>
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