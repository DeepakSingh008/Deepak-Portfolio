import { createFileRoute } from "@tanstack/react-router";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code2,
  ArrowUpRight,
  Trophy,
  GraduationCap,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deepak Singh — Software Engineer & CS Student" },
      {
        name: "description",
        content:
          "Portfolio of Deepak Singh, B.Tech CSE student at Graphic Era Hill University. Projects in Flask, React, machine learning and AWS.",
      },
      { property: "og:title", content: "Deepak Singh — Software Engineer & CS Student" },
      {
        property: "og:description",
        content:
          "Portfolio of Deepak Singh, B.Tech CSE student at Graphic Era Hill University. Projects in Flask, React, machine learning and AWS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const LINKS = {
  github: "https://github.com/DeepakSingh008",
  linkedin: "https://linkedin.com/in/deepak-singh-4246922a5/",
  leetcode: "https://leetcode.com/u/deepakkathayat08/",
  email: "mailto:deepkathayat123456@gmail.com",
};

const projects = [
  {
    title: "Traffic Flow Optimization Simulator",
    date: "March 2025",
    stack: ["Python", "Flask", "D3.js", "AWS EC2", "Random Forest", "SQLite"],
    points: [
      "Engineered and deployed a distributed traffic management system using Flask and SQLite.",
      "Architected RESTful backend APIs to compute and analyze 10K+ real-time traffic data points.",
      "Applied Random Forest models (R² = 0.92) to predict signal timing, reducing vehicle stops by 35%.",
      "Visualized traffic patterns via an interactive D3.js dashboard, accelerating congestion response by 25%.",
    ],
  },
  {
    title: "College Event Management System",
    date: "May 2024",
    stack: ["Flask", "PostgreSQL", "Supabase", "Chart.js", "ReportLab"],
    points: [
      "Built a role-based event platform for Admins, Organizers, and Students.",
      "Automated approval workflows, attendance tracking and certificate generation, improving registration efficiency by 40%.",
      "Validated authentication and database queries with PostgreSQL for secure, scalable performance.",
    ],
  },
  {
    title: "Disease Prediction using Machine Learning",
    date: "March 2025",
    stack: ["Python", "R", "Logistic Regression", "SVM"],
    points: [
      "Devised ML models (Logistic Regression, Decision Trees, SVM) to extrapolate disease likelihood.",
      "Computed accuracy and segmented patient data for improved predictive outcomes.",
      "Unified medical history, demographics and lifestyle factors to assist diagnosis.",
    ],
  },
];

const skills = [
  { label: "Languages", items: ["C/C++", "Python", "Java", "JavaScript", "SQL", "HTML", "CSS"] },
  { label: "Frameworks", items: ["Flask", "React.js", "Node.js", "D3.js"] },
  {
    label: "Tools & Platforms",
    items: ["Docker", "AWS", "PostgreSQL", "SQLite", "Supabase", "Jupyter", "Linux", "Git/GitHub"],
  },
  {
    label: "CS Fundamentals",
    items: ["Data Structures", "Algorithms", "OOP", "System Design", "OS", "DBMS", "Networks"],
  },
];

const stats = [
  { value: "8.1", label: "CGPA" },
  { value: "150+", label: "LeetCode solved" },
  { value: "3rd", label: "Hackathon place" },
  { value: "Top 10%", label: "of 650 students" },
];

const certifications = [
  {
    title: "AWS Training and Certification",
    meta: "April 2025",
    body: "Well-Architected Foundations, Database Design, IAM Security and exam prep for Solutions Architect – Associate (SAA-C03).",
  },
  {
    title: "Artificial Intelligence Essentials",
    meta: "University of Pennsylvania · Coursera",
    body: "Core AI/ML concepts, model behaviour and applied intuition.",
  },
  {
    title: "Frontend for Full Stack Developer",
    meta: "Coursera",
    body: "React.js, working with APIs and responsive web design.",
  },
];

const leadership = [
  "Secretary, Editorial Club — directed team strategy and published 10+ articles.",
  "LeetCode enthusiast — 150+ problems solved across 5+ contests.",
  "3rd place in a 2-day coding hackathon with 400+ participants.",
  "Academic Excellence distinction — top 10% of a 650-student B.Tech batch.",
];

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{label}</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-medium">
            deepak<span className="text-primary">.dev</span>
          </a>
          <div className="flex items-center gap-6">
            <div className="hidden gap-6 text-sm text-muted-foreground sm:flex">
              <a className="transition-colors hover:text-foreground" href="#projects">
                Projects
              </a>
              <a className="transition-colors hover:text-foreground" href="#skills">
                Skills
              </a>
              <a className="transition-colors hover:text-foreground" href="#education">
                Education
              </a>
              <a className="transition-colors hover:text-foreground" href="#contact">
                Contact
              </a>
            </div>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-24 sm:pt-32">
            <p className="chip">B.Tech CSE · 2023 – 2027</p>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] sm:text-7xl">
              Deepak Singh
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Computer Science engineer building{" "}
              <span className="text-gradient font-medium">data-driven backends</span>, machine
              learning systems and interactive dashboards — from Flask APIs to AWS deployments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.email}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={LINKS.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Code2 className="h-4 w-4" /> LeetCode
              </a>
            </div>

            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-surface px-5 py-6">
                  <dt className="font-mono text-2xl font-semibold text-primary">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section id="projects" label="Selected work" title="Projects">
          <div className="space-y-5">
            {projects.map((p) => (
              <article key={p.title} className="card-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold sm:text-2xl">{p.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{p.date}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" label="Toolkit" title="Technical skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.label} className="card-surface p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  {g.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="chip">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" label="Background" title="Education & certifications">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="card-surface p-6">
              <GraduationCap className="h-5 w-5 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">Graphic Era Hill University</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                B.Tech, Computer Science & Engineering · 8.1 CGPA
              </p>
              <p className="font-mono text-xs text-muted-foreground">2023 – 2027 · Bhimtal, UK</p>
              <div className="mt-6 space-y-4 border-t border-border pt-5 text-sm text-muted-foreground">
                <div>
                  <p className="text-foreground">Vivekanand Vidya Mandir Inter College</p>
                  <p className="font-mono text-xs">12th, U.B.S.E · 2022</p>
                </div>
                <div>
                  <p className="text-foreground">Gurukul Vidya Mandir</p>
                  <p className="font-mono text-xs">10th, C.B.S.E · 2020</p>
                </div>
              </div>
            </div>
            <div className="space-y-5">
              {certifications.map((c) => (
                <div key={c.title} className="card-surface p-6">
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="font-mono text-xs text-primary">{c.meta}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="leadership" label="Beyond code" title="Leadership & achievements">
          <ul className="grid gap-4 sm:grid-cols-2">
            {leadership.map((l) => (
              <li key={l} className="card-surface flex gap-3 p-5 text-sm text-muted-foreground">
                <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" label="Contact" title="Let's build something">
          <div className="card-surface flex flex-col gap-6 p-8">
            <p className="max-w-xl text-muted-foreground">
              Open to internships and software engineering roles in backend, full-stack and machine
              learning.
            </p>
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <a
                href={LINKS.email}
                className="group inline-flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                deepkathayat123456@gmail.com
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <a
                href="tel:+919058066820"
                className="inline-flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                +91 90580 66820
              </a>
              <span className="inline-flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Bhimtal, Uttarakhand, India
              </span>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4 text-primary" />
                github.com/DeepakSingh008
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-5xl px-6 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Deepak Singh
        </p>
      </footer>
    </div>
  );
}
