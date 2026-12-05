import { useEffect, useRef, useState } from "react";

type IconName =
  | "arrow"
  | "code"
  | "download"
  | "figma"
  | "github"
  | "kali"
  | "lock"
  | "mail"
  | "network"
  | "shield"
  | "terminal"
  | "vscode";

const projects = [
  {
    number: "01",
    title: "Packet Sentinel",
    category: "Security",
    description:
      "A lightweight network monitor that inspects traffic, flags suspicious patterns, and turns raw packets into readable security events.",
    tags: ["Python", "Scapy", "Threat detection"],
    visual: "packet",
  },
  {
    number: "02",
    title: "Campus Vault",
    category: "Development",
    description:
      "A role-based document portal designed to help student organizations store, organize, and securely share important files.",
    tags: ["React", "Node.js", "RBAC"],
    visual: "vault",
  },
  {
    number: "03",
    title: "PhishLab",
    category: "Security",
    description:
      "An awareness platform with simulated phishing scenarios, instant learning feedback, and team-level reporting.",
    tags: ["TypeScript", "Security UX", "Analytics"],
    visual: "phish",
  },
  {
    number: "04",
    title: "Asset Grid",
    category: "Development",
    description:
      "A clean inventory dashboard for tracking devices, maintenance status, assignment history, and software licenses.",
    tags: ["React", "PostgreSQL", "REST API"],
    visual: "grid",
  },
];

const certificates = [
  {
    year: "2025",
    title: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "AWS Training and Certification",
    detail:
      "Earned the AWS Cloud Quest badge through hands-on cloud fundamentals, architecture, security, and core AWS services.",
  },
  {
    year: "2025",
    title: "Google Cybersecurity Professional",
    issuer: "Coursera / Google",
    detail:
      "Foundations of security operations, network defense, Linux, SQL, and incident response.",
  },
  {
    year: "2024",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    detail: "Core cyber threats, attack methods, protection strategies, and professional pathways.",
  },
  {
    year: "2024",
    title: "Ethical Hacking Essentials",
    issuer: "EC-Council",
    detail:
      "A practical introduction to reconnaissance, vulnerability assessment, and ethical testing.",
  },
  {
    year: "2023",
    title: "IT Specialist: Network Security",
    issuer: "Certiport",
    detail: "Network security concepts, access controls, device hardening, and secure protocols.",
  },
];

const tools = [
  {
    name: "VS Code",
    icon: "vscode" as IconName,
    level: "Daily driver",
    copy: "My primary workspace for building, debugging, and documenting projects.",
  },
  {
    name: "Kali Linux",
    icon: "kali" as IconName,
    level: "Security lab",
    copy: "A controlled environment for learning ethical testing and security analysis.",
  },
  {
    name: "Wireshark",
    icon: "network" as IconName,
    level: "Packet analysis",
    copy: "Used to inspect protocols, trace network behavior, and investigate anomalies.",
  },
  {
    name: "Nmap",
    icon: "terminal" as IconName,
    level: "Network discovery",
    copy: "Used to map lab networks, identify exposed services, and understand attack surfaces.",
  },
  {
    name: "GitHub",
    icon: "github" as IconName,
    level: "Version control",
    copy: "Where I manage source code, document progress, and collaborate on projects.",
  },
  {
    name: "Figma",
    icon: "figma" as IconName,
    level: "UI planning",
    copy: "For turning rough concepts into considered flows and interface systems.",
  },
  {
    name: "Burp Suite",
    icon: "shield" as IconName,
    level: "Web testing",
    copy: "A hands-on toolkit for understanding requests and testing web application security.",
  },
];

const assets = [
  {
    type: "PDF",
    title: "Cybersecurity Cheat Sheet",
    meta: "12 pages · 2.4 MB",
    accent: "commands",
  },
  {
    type: "ZIP",
    title: "Security Icon Pack",
    meta: "24 SVG icons · 860 KB",
    accent: "icons",
  },
  {
    type: "PDF",
    title: "Student Resume",
    meta: "1 page · 440 KB",
    accent: "resume",
  },
];

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 19 19 5M8 5h11v11" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
      </>
    ),
    figma: (
      <>
        <path d="M8 3h4v6H8a3 3 0 0 1 0-6ZM12 3h4a3 3 0 0 1 0 6h-4V3Z" />
        <path d="M8 9h4v6H8a3 3 0 0 1 0-6ZM12 9h4a3 3 0 1 1-4 0ZM8 15h4v3a3 3 0 1 1-4-3Z" />
      </>
    ),
    github: (
      <path d="M15 21v-3.5c.1-1-.3-1.8-.8-2.3 2.6-.3 5.3-1.3 5.3-5.8 0-1.3-.5-2.3-1.2-3.2.1-.3.5-1.5-.1-3.1 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3c-.6 1.6-.2 2.8-.1 3.1-.8.9-1.2 2-1.2 3.2 0 4.5 2.7 5.5 5.3 5.8-.4.4-.7 1-.8 1.8-.7.3-2.4.9-3.5-1 0 0-.6-1.1-1.8-1.2M9 21v-4" />
    ),
    kali: (
      <>
        <path d="M3 17c4-7 8-11 18-13-5 3-8 6-10 10 3-2 6-3 10-2-5 1-8 3-10 6-2 3-6 2-8-1Z" />
        <path d="M10 18c3 0 6 .5 9 2" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="1" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M12 7v4M5 16v-3h14v3" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 4.5 6v5c0 4.8 3 8.2 7.5 10 4.5-1.8 7.5-5.2 7.5-10V6L12 3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    terminal: (
      <>
        <path d="m5 7 4 4-4 4M11 16h7" />
        <rect x="2.5" y="3.5" width="19" height="17" rx="1" />
      </>
    ),
    vscode: (
      <>
        <path d="m16 3-8 7-4-3-2 2 4 4-4 4 2 2 4-3 8 7 5-2V5l-5-2Z" />
        <path d="M16 3v20M8 10v6" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function SectionHeader({
  number,
  eyebrow,
  title,
}: {
  number: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">[{number}]</span>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [openCertificate, setOpenCertificate] = useState<number | null>(0);
  const [activeTool, setActiveTool] = useState(0);
  const [downloaded, setDownloaded] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(pointer: fine)");

    if (!cursor || !finePointer.matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const draw = () => {
      const previousX = currentX;
      const previousY = currentY;
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      const velocity = Math.hypot(currentX - previousX, currentY - previousY);
      const angle = Math.max(-24, Math.min(24, (targetX - currentX) * 0.7 + 12));

      cursor.style.setProperty("--cursor-x", `${currentX}px`);
      cursor.style.setProperty("--cursor-y", `${currentY}px`);
      cursor.style.setProperty("--cursor-angle", `${angle}deg`);
      cursor.style.setProperty("--cursor-stretch", `${Math.min(1.5, 1 + velocity * 0.025)}`);
      frame = requestAnimationFrame(draw);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-visible");
      cursor.classList.toggle(
        "is-active",
        Boolean((event.target as Element | null)?.closest("a, button")),
      );
    };

    const handleLeave = () => cursor.classList.remove("is-visible");
    const handleDown = () => cursor.classList.add("is-clicking");
    const handleUp = () => cursor.classList.remove("is-clicking");

    window.addEventListener("pointermove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, []);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const simulateDownload = (title: string) => {
    const file = new Blob([`${title}\n\nDemo portfolio asset by Chester Neil Landicho.`], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title.toLowerCase().replaceAll(" ", "-")}-demo.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    setDownloaded(title);
    window.setTimeout(() => setDownloaded(null), 2200);
  };

  return (
    <main>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />
      <header className="site-header">
        <button className="brand" onClick={() => goTo("home")} aria-label="Go to home">
          CN<span>/</span>L
        </button>
        <div className="header-status">
          <span className="pulse" />
          Available for opportunities
        </div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          Menu <span>+</span>
        </button>
      </header>

      <div id="site-menu" className={`menu-overlay ${menuOpen ? "is-open" : ""}`}>
        <div className="menu-top">
          <span className="brand">
            CN<span>/</span>L
          </span>
          <button className="menu-button" onClick={() => setMenuOpen(false)}>
            Close <span>×</span>
          </button>
        </div>
        <nav aria-label="Main navigation">
          {["projects", "about", "certifications", "tools", "assets"].map((item, index) => (
            <button key={item} onClick={() => goTo(item)}>
              <span>0{index + 1}</span>
              {item}
              <Icon name="arrow" size={32} />
            </button>
          ))}
        </nav>
        <p>Based in the Philippines · Open to learning, collaboration, and meaningful work.</p>
      </div>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="code-flow" aria-hidden="true">
          {[
            "nmap -sV 10.0.0.1\nPORT   STATE   SERVICE\n22/tcp open    ssh\n443/tcp open   https\n[+] host discovered",
            "const protect = (data) => {\n  return encrypt(data)\n}\nif (threat.detected) {\n  isolate(host)\n}",
            "sudo tcpdump -i eth0\nSYN → ACK\nTLSv1.3 handshake\npacket_id: 0x7F3A\nstatus: verified",
            "SELECT * FROM logs\nWHERE risk_score > 80;\n0 rows compromised\naccess: denied\nsession: secure",
            "#!/usr/bin/python3\nfor packet in stream:\n  inspect(packet)\n  classify(packet)\n  defend()",
            "aws sts get-caller-identity\ncloud: connected\nregion: ap-southeast-1\npolicy: least-privilege\n[OK]",
          ].map((code) => (
            <pre key={code}>
              {code}
              {"\n\n"}
              {code}
              {"\n\n"}
              {code}
            </pre>
          ))}
        </div>
        <div className="hero-kicker">
          <span>IT Graduating Student</span>
          <span>Cybersecurity</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="hero-copy">
          <p className="mono-label">Hello, I’m Chester</p>
          <h1>
            Securing the
            <br />
            <span>digital</span> frontier.
          </h1>
        </div>
        <div className="hero-bottom">
          <p>
            An aspiring cybersecurity practitioner building safer systems through curiosity, code,
            and continuous learning.
          </p>
          <button
            className="round-link"
            onClick={() => goTo("projects")}
            aria-label="View projects"
          >
            <Icon name="arrow" size={30} />
          </button>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring" />
          <Icon name="shield" size={64} />
          <span>SECURE / LEARN / BUILD / REPEAT /</span>
        </div>
      </section>

      <section className="projects section-dark" id="projects">
        <SectionHeader
          number="01"
          eyebrow="Selected work"
          title="Projects built to learn, test & protect."
        />
        <div className="filter-row" role="group" aria-label="Filter projects">
          {["All", "Security", "Development"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
              <span>
                {item === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === item).length}
              </span>
            </button>
          ))}
        </div>
        <div className="project-grid">
          {projects
            .filter((project) => filter === "All" || project.category === filter)
            .map((project) => (
              <article className="project-card" key={project.title}>
                <div className={`project-visual ${project.visual}`}>
                  <span className="visual-index">{project.number}</span>
                  {project.visual === "packet" && (
                    <div className="packet-lines">
                      {[72, 35, 88, 48, 64, 28, 82].map((width, index) => (
                        <i key={index} style={{ width: `${width}%` }} />
                      ))}
                    </div>
                  )}
                  {project.visual === "vault" && (
                    <div className="vault-mark">
                      <Icon name="lock" size={54} />
                    </div>
                  )}
                  {project.visual === "phish" && (
                    <div className="phish-window">
                      <span />
                      <span />
                      <span />
                      <p>verify_access()</p>
                      <b>CAUTION: LINK FLAGGED</b>
                    </div>
                  )}
                  {project.visual === "grid" && (
                    <div className="asset-matrix">
                      {Array.from({ length: 12 }).map((_, index) => (
                        <i key={index} className={index === 6 ? "hot" : ""} />
                      ))}
                    </div>
                  )}
                </div>
                <div className="project-content">
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>

      <section className="about" id="about">
        <SectionHeader number="02" eyebrow="Profile" title="Curious by nature. Secure by design." />
        <div className="about-layout">
          <div
            className="portrait-card"
            aria-label="Abstract portrait monogram for Chester Neil Landicho"
          >
            <div className="portrait-noise" />
            <div className="portrait-monogram">CNL</div>
            <div className="portrait-scan" />
            <span>USER_ID: 0X_CNL</span>
          </div>
          <div className="about-copy">
            <p className="lead">
              I’m <strong>Chester Neil Landicho</strong>, a graduating Information Technology
              student and aspiring cybersecurity practitioner.
            </p>
            <div className="about-columns">
              <p>
                I’m interested in the point where people, systems, and security meet. My goal is to
                help build digital experiences that are not only useful, but resilient and
                trustworthy.
              </p>
              <p>
                Before switching to IT, I studied Medical Technology for three years. That path
                strengthened my attention to detail and analytical thinking—skills I now bring to
                network security, ethical hacking, and development.
              </p>
            </div>
            <div className="quick-facts">
              <div>
                <span>01</span>
                <p>Graduating IT student</p>
              </div>
              <div>
                <span>02</span>
                <p>Based in the Philippines</p>
              </div>
              <div>
                <span>03</span>
                <p>Focused on cybersecurity</p>
              </div>
              <div>
                <span>04</span>
                <p>Studied MedTech for 3 years before switching to IT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="certifications section-dark" id="certifications">
        <SectionHeader
          number="03"
          eyebrow="Continuous learning"
          title="Certifications & credentials."
        />
        <div className="certificate-list">
          {certificates.map((certificate, index) => {
            const isOpen = openCertificate === index;
            return (
              <article className={isOpen ? "is-open" : ""} key={certificate.title}>
                <button
                  onClick={() => setOpenCertificate(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="cert-year">{certificate.year}</span>
                  <span className="cert-title">{certificate.title}</span>
                  <span className="cert-issuer">{certificate.issuer}</span>
                  <span className="cert-toggle">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="cert-detail">
                  <p>{certificate.detail}</p>
                  <button className="text-link">
                    View credential <Icon name="arrow" size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tools" id="tools">
        <SectionHeader number="04" eyebrow="My stack" title="Tools I use to make ideas work." />
        <div className="tool-layout">
          <div className="tool-list">
            {tools.map((tool, index) => (
              <button
                key={tool.name}
                className={activeTool === index ? "active" : ""}
                onClick={() => setActiveTool(index)}
              >
                <span className="tool-icon">
                  <Icon name={tool.icon} size={25} />
                </span>
                <span>{tool.name}</span>
                <span className="tool-plus">{activeTool === index ? "—" : "+"}</span>
              </button>
            ))}
          </div>
          <div className="tool-spotlight">
            <div className="tool-orbit">
              <span>
                <Icon name={tools[activeTool].icon} size={74} />
              </span>
            </div>
            <p className="mono-label">Selected tool / 0{activeTool + 1}</p>
            <h3>{tools[activeTool].name}</h3>
            <strong>{tools[activeTool].level}</strong>
            <p>{tools[activeTool].copy}</p>
          </div>
        </div>
      </section>

      <section className="assets section-dark" id="assets">
        <SectionHeader
          number="05"
          eyebrow="Free resources"
          title="Useful things, made to be shared."
        />
        <div className="asset-grid">
          {assets.map((asset, index) => (
            <article key={asset.title}>
              <div className={`asset-preview ${asset.accent}`}>
                <span>{asset.type}</span>
                {index === 0 && (
                  <div className="code-lines">
                    <i>nmap -sV target</i>
                    <i>sudo tcpdump -i eth0</i>
                    <i>whois example.com</i>
                  </div>
                )}
                {index === 1 && (
                  <div className="icon-cloud">
                    <Icon name="shield" size={34} />
                    <Icon name="lock" size={34} />
                    <Icon name="network" size={34} />
                    <Icon name="terminal" size={34} />
                  </div>
                )}
                {index === 2 && (
                  <div className="resume-page">
                    <b>CHESTER NEIL LANDICHO</b>
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>
              <div className="asset-info">
                <div>
                  <span>{asset.meta}</span>
                  <h3>{asset.title}</h3>
                </div>
                <button
                  onClick={() => simulateDownload(asset.title)}
                  aria-label={`Download ${asset.title}`}
                >
                  <Icon name="download" size={20} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <p className="mono-label">Have an opportunity or an idea?</p>
          <a href="mailto:landichochesterneil@gmail.com">
            Let’s build
            <br />
            something <span>secure.</span>
            <Icon name="arrow" size={60} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Chester Neil Landicho</p>
          <div>
            <a
              href="https://www.youtube.com/watch?v=5T5BY1j2MkE&time_continue=1&source_ve_path=MjM4NTE&embeds_referring_euri=https%3A%2F%2Fwww.bing.com%2F&embeds_referring_origin=https%3A%2F%2Fwww.bing.com&themeRefresh=1"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.youtube.com/watch?v=xwXpNFI4GME&t=1s"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://i.pinimg.com/originals/24/72/7a/24727aa6a8986639e195bc50fdfbb08d.jpg">
              Email
            </a>
          </div>
          <button onClick={() => goTo("home")}>Back to top ↑</button>
        </div>
      </footer>

      <div className={`toast ${downloaded ? "show" : ""}`} role="status">
        <Icon name="download" size={17} />
        Demo download started: {downloaded}
      </div>
    </main>
  );
}
