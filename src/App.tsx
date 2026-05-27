import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Download,
  Mail,
  Server,
  ShieldCheck,
  Stethoscope,
  WalletCards,
  Workflow,
} from "lucide-react";

type Project = {
  name: string;
  eyebrow: string;
  summary: string;
  impact: string;
  tags: string[];
  stack: string;
  link?: string;
};

const categories = [
  "Backend & Systems",
  "Payments / FinTech",
  "AI Safety",
  "AI / ML",
  "Research",
];

const projects: Project[] = [
  {
    name: "CliniqBot",
    eyebrow: "Healthcare payments platform",
    summary:
      "Full-stack WhatsApp appointment platform with doctor onboarding, patient booking, Razorpay payments, refund handling, reminders, queue tracking, and dashboard workflows.",
    impact:
      "Production-style product evidence for Google Payments: money movement, multi-party notifications, operational dashboards, and real users.",
    tags: ["Backend & Systems", "Payments / FinTech"],
    stack: "TypeScript, Node.js, React, PostgreSQL, Meta WhatsApp Business API, Razorpay",
    link: "https://cliniqbot.com/schedule",
  },
  {
    name: "Red-Bandit",
    eyebrow: "AI safety research",
    summary:
      "Bandit-guided LoRA expert selection for test-time adaptation in LLM red-teaming, focused on automated adversarial vulnerability discovery.",
    impact:
      "Shows research taste, evaluation rigor, and ability to work on frontier safety problems without hiding core engineering strength.",
    tags: ["AI Safety", "Research", "AI / ML"],
    stack: "Python, PyTorch, HuggingFace, LoRA, reinforcement learning",
    link: "https://arxiv.org/abs/2510.07239",
  },
  {
    name: "Algorithmic Trading Backtester",
    eyebrow: "Performance systems",
    summary:
      "Event-driven C++ simulation engine with Python/Flask and React tooling for strategy testing, market replay, and result visualization.",
    impact:
      "Signals low-latency thinking, data structures, correctness, and performance-conscious engineering.",
    tags: ["Backend & Systems", "Payments / FinTech"],
    stack: "C++, Python, Flask, React, Git",
  },
  {
    name: "AetherAlpha",
    eyebrow: "Real-time financial intelligence",
    summary:
      "Market analytics dashboard combining live stock streams, WebSocket delivery, AI sentiment analysis, and modular FastAPI services.",
    impact:
      "Bridges scalable backend systems with applied AI, useful for financial products where freshness and reliability matter.",
    tags: ["Backend & Systems", "AI / ML", "Payments / FinTech"],
    stack: "TypeScript, Python, FastAPI, React, OpenAI API, WebSockets",
  },
  {
    name: "UPI Behaviour Mystery",
    eyebrow: "Payments behaviour analysis",
    summary:
      "Exploration of user payment patterns, friction points, and behavioural signals in Indian UPI flows, framed for product and risk intuition.",
    impact:
      "Connects software engineering with payments domain understanding, fraud/risk awareness, and user-centred analysis.",
    tags: ["Payments / FinTech", "Research"],
    stack: "Python, data analysis, storytelling, payments UX",
  },
];

const strengths = [
  {
    icon: <Server aria-hidden="true" />,
    title: "Backend product code",
    body: "Production APIs, notification systems, REST workflows, AWS Lambda, SQL, CI/CD, and maintainable service design.",
  },
  {
    icon: <WalletCards aria-hidden="true" />,
    title: "Payments-ready evidence",
    body: "CliniqBot shows bookings, payment capture, automated refunds, status changes, and multi-party operational messaging.",
  },
  {
    icon: <BrainCircuit aria-hidden="true" />,
    title: "AI depth without confusion",
    body: "AI safety and ML projects are positioned as technical range, not as a replacement for SWE fundamentals.",
  },
];

function Tag({ children }: { children: string }) {
  return <span className="tag">{children}</span>;
}

function SectionHeading({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <div className="section-heading">
      <p>{kicker}</p>
      <h2>{title}</h2>
      <span>{body}</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.42 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div>
        <p className="eyebrow">{project.eyebrow}</p>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
              <ArrowUpRight size={18} />
            </a>
          ) : null}
        </div>
      </div>
      <p>{project.summary}</p>
      <strong>{project.impact}</strong>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <small>{project.stack}</small>
    </motion.article>
  );
}

function App() {
  return (
    <main>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a href="#top" className="brand">
          NJ
        </a>
        <div>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-copy">
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            Software Engineer - payments, backend systems, AI safety
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            Nishita Jain builds reliable product systems with the judgment of an AI researcher.
          </motion.h1>
          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            MSc Advanced Computing at Imperial College London, ex-Norstella software engineer, and
            builder of CliniqBot, a WhatsApp healthcare platform with real appointment, payment, and
            refund workflows.
          </motion.p>
          <motion.div
            className="cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <a className="button button-primary" href="/Nishita_Jain_SWE_Resume.pdf">
              <Download size={18} />
              SWE Resume
            </a>
            <a className="button button-secondary" href="/Nishita_Jain_AI_ML_Resume.pdf">
              <Download size={18} />
              AI/ML Resume
            </a>
            <a className="button button-ghost" href="https://github.com/NiShITa-code" target="_blank" rel="noreferrer">
              <Code2 size={18} />
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div
          className="signal-board"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          aria-label="Portfolio focus map"
        >
          <div className="board-header">
            <span>Recruiter signal</span>
            <BadgeCheck size={18} />
          </div>
          <div className="pipeline">
            <div>
              <Stethoscope size={22} />
              Patient booking
            </div>
            <div>
              <WalletCards size={22} />
              Payment capture
            </div>
            <div>
              <Workflow size={22} />
              Refund workflow
            </div>
            <div>
              <ShieldCheck size={22} />
              Safety research
            </div>
          </div>
          <div className="board-metrics">
            <span>100k+ monthly notifications shipped at Norstella</span>
            <span>25% API latency reduction</span>
            <span>2 live doctors onboarded in CliniqBot</span>
          </div>
        </motion.div>
      </section>

      <section className="category-strip" aria-label="Project categories">
        {categories.map((category) => (
          <Tag key={category}>{category}</Tag>
        ))}
      </section>

      <section className="strength-grid">
        {strengths.map((strength) => (
          <article key={strength.title} className="strength-card">
            <div className="icon-box">{strength.icon}</div>
            <h2>{strength.title}</h2>
            <p>{strength.body}</p>
          </article>
        ))}
      </section>

      <section id="projects" className="section">
        <SectionHeading
          kicker="Featured work"
          title="Five projects, one clear story"
          body="The portfolio is intentionally selective: payments and backend projects first, AI safety and ML as technical depth."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="experience" className="section split-section">
        <SectionHeading
          kicker="Positioning"
          title="Why this works for SWE now and AI/ML later"
          body="Recruiters need a fast pattern match. The top of the page says backend SWE; the project taxonomy preserves AI credibility for later AI/ML roles."
        />
        <div className="timeline">
          <article>
            <BriefcaseBusiness size={20} />
            <div>
              <h3>Software Engineer - Norstella</h3>
              <p>
                Built production backend APIs, scalable notification workflows, AWS Lambda
                integrations, and performance improvements in a six-engineer agile team.
              </p>
            </div>
          </article>
          <article>
            <Code2 size={20} />
            <div>
              <h3>Imperial College London - MSc Advanced Computing</h3>
              <p>
                Distinction with coursework in Deep Learning, NLP, Reinforcement Learning,
                Computer Vision, and Software Engineering for ML Systems.
              </p>
            </div>
          </article>
          <article>
            <ShieldCheck size={20} />
            <div>
              <h3>AI Safety Research</h3>
              <p>
                Red-teaming and adversarial evaluation work spanning bandit optimization, LoRA
                experts, HarmBench-style evaluation, and LLM failure mode analysis.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="contact-band">
        <div>
          <p className="eyebrow">Open to SWE II / backend / payments roles</p>
          <h2>Let the first click prove product engineering, then let the depth compound.</h2>
        </div>
        <div className="contact-actions">
          <a href="mailto:nishita0502@gmail.com" aria-label="Email Nishita">
            <Mail size={20} />
          </a>
          <a href="https://linkedin.com/in/nishita-jain-0502" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <BriefcaseBusiness size={20} />
          </a>
          <a href="https://github.com/NiShITa-code" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Code2 size={20} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;
