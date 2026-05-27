import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const outputDir = resolve("public");

const resumes = [
  {
    filename: "Nishita_Jain_SWE_Resume.pdf",
    title: "Nishita Jain - Software Engineer Resume",
    lines: [
      "NISHITA JAIN",
      "London, UK | +44 7407 865093 | +91 9462500453 | nishita0502@gmail.com",
      "linkedin.com/in/nishita-jain-0502 | github.com/NiShITa-code | portfolio: NiShITa-code.github.io",
      "",
      "TARGET: Software Engineer II - Payments / Backend Systems",
      "Software engineer with production backend experience, Imperial MSc distinction, and full-stack payments project work.",
      "",
      "TECHNICAL SKILLS",
      "Languages: Python, C++, C#, JavaScript, TypeScript, SQL",
      "Backend: REST APIs, FastAPI, Flask, .NET, Node.js, WebSockets, microservices",
      "Cloud/DevOps: AWS Lambda, EC2, S3, Docker, CI/CD, Git/GitHub",
      "Frontend: React, HTML/CSS, responsive UI",
      "",
      "EXPERIENCE - SOFTWARE ENGINEER, NORSTELLA",
      "Built backend APIs processing 100,000+ monthly notifications with 99.9% uptime.",
      "Designed scheduled, immediate, and broadcast notification workflows integrated with AWS Lambda.",
      "Reduced API response latency by 25% through monitoring, analysis, and performance optimization.",
      "Collaborated in a six-engineer agile team through code review, design discussions, and CI/CD delivery.",
      "",
      "PROJECTS",
      "CliniqBot - Healthcare Appointment Management Platform",
      "TypeScript, Node.js, React, Meta WhatsApp Business API, NeonDB PostgreSQL, Razorpay",
      "Built full-stack WhatsApp appointment platform for real doctors and patients.",
      "Integrated payment capture, automated refund workflow, doctor dashboard, reminders, cancellations, and queues.",
      "This is the strongest Google Payments signal: money movement, product reliability, and backend workflow ownership.",
      "",
      "AetherAlpha - Real-Time Financial Analytics Platform",
      "FastAPI, React, WebSockets, OpenAI API; built streaming market intelligence and sentiment analysis dashboard.",
      "",
      "Algorithmic Trading Backtester",
      "C++, Python, Flask, React; built event-driven simulation engine for performance-critical strategy testing.",
      "",
      "EDUCATION",
      "MSc Advanced Computing, Imperial College London - Distinction, 2024-2025",
      "BTech Computer Science, Birla Institute of Technology Mesra - First-Class Honours, CGPA 8.79/10",
    ],
  },
  {
    filename: "Nishita_Jain_AI_ML_Resume.pdf",
    title: "Nishita Jain - AI ML Resume",
    lines: [
      "NISHITA JAIN",
      "London, UK | +44 7407 865093 | +91 9462500453 | nishita0502@gmail.com",
      "linkedin.com/in/nishita-jain-0502 | github.com/NiShITa-code | portfolio: NiShITa-code.github.io",
      "",
      "TARGET: AI/ML Engineer - AI Safety, LLM Evaluation, Applied ML",
      "AI safety researcher and software engineer with work in LLM red-teaming, adversarial evaluation, and backend systems.",
      "",
      "TECHNICAL SKILLS",
      "Languages: Python, C++, SQL, JavaScript, TypeScript",
      "ML/AI: PyTorch, TensorFlow, scikit-learn, HuggingFace Transformers, NLP, deep learning, reinforcement learning",
      "AI Safety: adversarial prompt generation, LLM red-teaming, vulnerability discovery, evaluation design, HarmBench-style testing",
      "Engineering: FastAPI, Docker, AWS, LiteLLM, Git/GitHub, CI/CD",
      "",
      "AI SAFETY RESEARCH - IMPERIAL COLLEGE LONDON",
      "Applied bandit algorithms including Thompson Sampling, UCB, MOSS, and epsilon-greedy to adversarial prompt generation.",
      "Designed evaluation benchmarks across harmful-instruction and adversarial QA settings.",
      "Documented LLM failure modes and sociotechnical risk patterns to inform safer model deployment.",
      "",
      "PUBLICATION",
      "Red-Bandit: Test-Time Adaptation for LLM Red-Teaming via Bandit-Guided LoRA Experts",
      "Co-authored research on automated adversarial vulnerability discovery using RL-guided LoRA expert selection.",
      "",
      "PROJECTS",
      "Aegis - Multi-Agent AI Code Security Platform",
      "Python, LiteLLM, FastAPI, Docker, Pydantic, GitHub Webhooks; red/blue team pipeline for vulnerability detection and repair.",
      "",
      "AetherAlpha - Real-Time Financial Analytics Platform",
      "Combined live market streams with AI sentiment scoring and WebSocket delivery for trading decision support.",
      "",
      "Brain Graph Super-Resolution with GNNs",
      "PyTorch, NetworkX, scikit-learn; team project placing 6th in Kaggle-style competition using GraphSAGE and attention.",
      "",
      "EDUCATION",
      "MSc Advanced Computing, Imperial College London - Distinction, 2024-2025",
      "BTech Computer Science, Birla Institute of Technology Mesra - First-Class Honours, CGPA 8.79/10",
    ],
  },
];

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapLine(line, maxChars = 96) {
  if (line.length <= maxChars) return [line];
  const words = line.split(" ");
  const output = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars) {
      output.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) output.push(current);
  return output;
}

function buildPdf({ title, lines }) {
  const expanded = lines.flatMap((line) => (line ? wrapLine(line) : [""]));
  let y = 800;
  const commands = ["BT", "/F1 10 Tf", "50 800 Td", "14 TL"];

  for (const line of expanded) {
    if (line === "") {
      commands.push("T*");
      y -= 14;
      continue;
    }

    const isHeading = line === line.toUpperCase() || line.startsWith("TARGET:");
    commands.push(isHeading ? "/F1 12 Tf" : "/F1 10 Tf");
    commands.push(`(${escapePdfText(line)}) Tj`);
    commands.push("T*");
    y -= 14;
    if (y < 60) break;
  }

  commands.push("ET");
  const content = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    `<< /Title (${escapePdfText(title)}) /Author (Nishita Jain) >>`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return pdf;
}

await mkdir(outputDir, { recursive: true });

for (const resume of resumes) {
  const outputPath = resolve(outputDir, resume.filename);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, buildPdf(resume), "binary");
}
