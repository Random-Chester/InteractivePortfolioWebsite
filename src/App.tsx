import { useEffect, useRef, useState } from "react";

type IconName =
  | "arrow"
  | "code"
  | "database"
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
    title: "NumWars",
    category: "Capstone",
    description:
      "A mobile arithmetic learning game with PvP mode for Grade 5 students, built with Tagaytay City Central School. It has an adventure mode with boss battles, real-time PvP, achievements, and cloud-saved progress. I helped code the app and tracked team tasks and deadlines in Notion.",
    tags: ["Unity", "C#", "Firebase"],
    visual: "vault",
    links: [] as { label: string; href: string }[],
  },
  {
    number: "02",
    title: "Salo",
    category: "Personal",
    description:
      "A shift-coverage board built for Philippine small businesses. Deployed on Vercel with Upstash Redis and GitHub Actions CI.",
    tags: ["React", "TypeScript", "Node.js"],
    visual: "grid",
    links: [
      { label: "GitHub", href: "https://github.com/Random-Chester/Salo" },
      { label: "Live site", href: "https://salo-liard.vercel.app" },
    ],
  },
];

const certificates = [
  {
    year: "2026",
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Academy",
    url: "https://www.credly.com/badges/d7ddb299-98f3-4aed-93e9-cefb43a4447f",
    file: "/certs/aws-academy-cloud-foundations.pdf",
    files: [] as { label: string; href: string }[],
    detail:
      "Training badge for a 20-hour course on core cloud concepts and AWS services, completed on November 9, 2026.",
  },
  {
    year: "2026",
    title: "Project Management Fundamentals 101",
    issuer: "PMI Authorized Training Partner · MST Connect",
    url: "",
    file: "/certs/pmi-project-management-fundamentals-101.pdf",
    files: [] as { label: string; href: string }[],
    detail:
      "Workshop covering project management basics with an introduction to ClickUp, Trello, and Notion. Completed November 8, 2026 for 4 PDUs.",
  },
  {
    year: "2026",
    title: "AWS Training & Certification Labs",
    issuer: "AWS Training and Certification",
    url: "",
    file: "",
    files: [
      { label: "EC2", href: "/certs/aws-labs/ec2.pdf" },
      { label: "VPC", href: "/certs/aws-labs/vpc.pdf" },
      { label: "S3", href: "/certs/aws-labs/s3.pdf" },
      { label: "DynamoDB", href: "/certs/aws-labs/dynamodb.pdf" },
      { label: "Lambda", href: "/certs/aws-labs/lambda.pdf" },
      { label: "API Gateway", href: "/certs/aws-labs/api-gateway.pdf" },
      { label: "CloudFront", href: "/certs/aws-labs/cloudfront.pdf" },
      { label: "IAM", href: "/certs/aws-labs/iam.pdf" },
      { label: "KMS", href: "/certs/aws-labs/kms.pdf" },
      { label: "Basic Audit", href: "/certs/aws-labs/basic-audit.pdf" },
      { label: "Builder Labs", href: "/certs/aws-labs/builder-labs-intro-to-aws-cloud.pdf" },
    ],
    detail:
      "Eleven short AWS courses and labs completed between November 7 and 10, 2026: Amazon EC2, VPC, S3, DynamoDB, Lambda, API Gateway, CloudFront, AWS IAM, AWS KMS, a basic audit of an AWS environment, and Builder Labs: Introduction to AWS Cloud. Each has its own completion certificate.",
  },
];

const tools = [
  {
    name: "Unity & C#",
    icon: "code" as IconName,
    level: "Game development",
    copy: "Used to build NumWars, my capstone project, including gameplay, UI, and online features.",
  },
  {
    name: "Android Studio",
    icon: "terminal" as IconName,
    level: "Mobile development",
    copy: "Used for Java-based Android development and for testing and packaging mobile builds.",
  },
  {
    name: "Firebase & MySQL",
    icon: "database" as IconName,
    level: "Databases",
    copy: "Used for authentication, cloud data storage, and relational databases with SQL.",
  },
  {
    name: "GitHub",
    icon: "github" as IconName,
    level: "Version control",
    copy: "Where I manage source code, track changes, and document progress on my projects.",
  },
  {
    name: "Linux",
    icon: "kali" as IconName,
    level: "Systems & OS",
    copy: "I run Ubuntu in a VM and Kali Linux and Parrot OS on a laptop to learn system administration.",
  },
  {
    name: "Networking",
    icon: "network" as IconName,
    level: "Home lab",
    copy: "I set up Wi-Fi with MAC address filtering and built a private network between my devices with Tailscale.",
  },
  {
    name: "Figma",
    icon: "figma" as IconName,
    level: "UI planning",
    copy: "For turning rough concepts into clear flows and interface designs.",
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
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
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

  return (
    <main>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />
      <header className="site-header">
        <button className="brand" onClick={() => goTo("home")} aria-label="Go to home">
          CN<span>/</span>L
        </button>
        <div className="header-meta">
          <span>BSIT Student</span>
          <span>Software & Systems</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="header-status">
          <span className="pulse" />
          Open to internships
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
          {["projects", "about", "certifications", "tools"].map((item, index) => (
            <button key={item} onClick={() => goTo(item)}>
              <span>0{index + 1}</span>
              {item}
              <Icon name="arrow" size={32} />
            </button>
          ))}
        </nav>
        <p>Based in the Philippines · Open to internships, learning, and collaboration.</p>
      </div>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="code-flow" aria-hidden="true">
          {[
            "python3 main.py\n[+] loading data\n[+] app ready\nstatus: OK\nexit code: 0",
            "const app = createApp()\napp.use(router)\napp.listen(3000)\n// server running\nready: true",
            "git commit -m 'ship it'\ngit push origin main\n✓ build passed\n✓ deployed\nstatus: live",
            "SELECT name, score\nFROM players\nORDER BY score DESC\nLIMIT 10;\n10 rows returned",
            "ping 100.64.0.2\nreply: 12ms\ntailscale: connected\nnetwork: stable\n[OK]",
            "aws sts get-caller-identity\ncloud: connected\nregion: ap-southeast-1\nservice: running\n[OK]",
          ].map((code) => (
            <pre key={code}>{Array.from({ length: 12 }, () => code).join("\n\n")}</pre>
          ))}
        </div>
        <div className="hero-copy">
          <p className="mono-label">Hello, I’m Chester</p>
          <h1>
            Building
            <br />
            <span>reliable</span> tech.
          </h1>
        </div>
        <div className="hero-bottom">
          <p>
            An IT student at STI College Tagaytay who builds apps, works with cloud and networks,
            and is looking for an internship to keep learning.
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
          <Icon name="code" size={64} />
          <span>BUILD / LEARN / REPEAT /</span>
        </div>
      </section>

      <section className="projects section-dark" id="projects">
        <SectionHeader
          number="01"
          eyebrow="Selected work"
          title="Projects built to learn & solve."
        />
        <div className="filter-row" role="group" aria-label="Filter projects">
          {["All", "Capstone", "Personal"].map((item) => (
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
                  {project.visual === "vault" && (
                    <div className="vault-mark">
                      <Icon name="code" size={54} />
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
                  {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label} <Icon name="arrow" size={14} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
        </div>
      </section>

      <section className="about" id="about">
        <SectionHeader number="02" eyebrow="Profile" title="Curious by nature. Practical by habit." />
        <div className="about-layout">
          <div
            className="portrait-card"
            aria-label="Abstract portrait monogram for Chester Neil Landicho"
          >
            <div className="portrait-noise" />
            <div className="portrait-monogram">CNL</div>
            <div className="portrait-scan" />
            <span>STI / TAGAYTAY</span>
          </div>
          <div className="about-copy">
            <p className="lead">
              I’m <strong>Chester Neil D. Landicho</strong>, a BS Information Technology student at
              STI College Tagaytay, expected to graduate in July 2027.
            </p>
            <div className="about-columns">
              <p>
                I enjoy the practical side of IT: building apps, setting up systems and networks,
                and troubleshooting until things work. I’m looking for an internship where I can
                apply what I’ve learned and grow.
              </p>
              <p>
                For our capstone, NumWars, I helped code a mobile math game for Grade 5 students and
                kept the team on schedule. Outside class, I build projects like Salo and practice
                with Linux VMs, cloud labs, and home networking.
              </p>
            </div>
            <div className="quick-facts">
              <div>
                <span>01</span>
                <p>BSIT student at STI College Tagaytay</p>
              </div>
              <div>
                <span>02</span>
                <p>Expected graduation: July 2027</p>
              </div>
              <div>
                <span>03</span>
                <p>Based in the Philippines</p>
              </div>
              <div>
                <span>04</span>
                <p>Java · C++ · C# · Python · JavaScript</p>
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
                  <div className="project-links">
                    {certificate.url && (
                      <a href={certificate.url} target="_blank" rel="noopener noreferrer">
                        View credential <Icon name="arrow" size={14} />
                      </a>
                    )}
                    {certificate.file && (
                      <a href={certificate.file} target="_blank" rel="noopener noreferrer">
                        View certificate <Icon name="arrow" size={14} />
                      </a>
                    )}
                    {certificate.files.map((item) => (
                      <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.label} <Icon name="arrow" size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tools" id="tools">
        <SectionHeader number="04" eyebrow="My stack" title="Tools & technologies I use." />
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

      <footer>
        <div className="footer-top">
          <p className="mono-label">Have an opportunity or an idea?</p>
          <a href="mailto:landichochesterneil@gmail.com">
            Let’s build
            <br />
            something <span>useful.</span>
            <Icon name="arrow" size={60} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Chester Neil D. Landicho</p>
          <div>
            <a href="https://github.com/Random-Chester" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/landicho-chester-neil-b57921454/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:landichochesterneil@gmail.com">Email</a>
          </div>
          <button onClick={() => goTo("home")}>Back to top ↑</button>
        </div>
      </footer>
    </main>
  );
}
