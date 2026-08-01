import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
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
  BadgeCheck,
  Download,
  FileText,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { Reveal, SkillBar, FloatingBlobs } from "@/components/Motion";
import {
  LINKS,
  navItems,
  stats,
  skillGroups,
  projects,
  achievements,
  certifications,
  education,
  codingStats,
} from "@/data/portfolio";

const TITLE = "Deepak Singh — Software Engineer Portfolio";
const DESCRIPTION =
  "Deepak Singh, B.Tech CSE student and software engineer building Flask backends, React interfaces, machine learning systems and AWS deployments. Projects, skills, certifications and contact.";
const URL = "https://portfolio-spotlight-92.lovable.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Deepak Singh",
          jobTitle: "Software Engineer",
          url: URL,
          email: "deepkathayat123456@gmail.com",
          telephone: "+91-90580-66820",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bhimtal",
            addressRegion: "Uttarakhand",
            addressCountry: "IN",
          },
          alumniOf: { "@type": "CollegeOrUniversity", name: "Graphic Era Hill University" },
          sameAs: [LINKS.github, LINKS.linkedin, LINKS.leetcode],
        }),
      },
    ],
  }),
  component: Portfolio,
});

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
    <section id={id} className="scroll-mt-24 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{label}</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background md:cursor-none">
      <ScrollProgress />
      <CustomCursor />

      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
        <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 sm:px-6">
          <a href="#top" className="min-w-0 truncate font-mono text-sm font-medium">
            deepak<span className="text-primary">.dev</span>
          </a>
          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <div className="hidden gap-5 text-sm text-muted-foreground lg:flex">
              {navItems.map((n) => (
                <a key={n.id} className="transition-colors hover:text-primary" href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </div>
            <ThemeToggle />
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-border lg:hidden">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-5 py-4 text-sm sm:px-6">
              {navItems.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
          <FloatingBlobs />
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-6 sm:pt-28">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="chip"
            >
              B.Tech CSE · 2023 – 2027 · Open to internships
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
            >
              Deepak Singh
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-xl"
            >
              Software engineer building{" "}
              <span className="text-gradient font-medium">data-driven backends</span>, machine
              learning systems and interactive dashboards — from Flask APIs to AWS deployments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={LINKS.email}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
              <a
                href="#resume"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors hover:text-primary"
              >
                <FileText className="h-4 w-4" /> View résumé
              </a>
              {[
                { href: LINKS.github, icon: Github, label: "GitHub" },
                { href: LINKS.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: LINKS.leetcode, icon: Code2, label: "LeetCode" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors hover:text-primary"
                >
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </motion.div>

            <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06}>
                  <div className="glass-card h-full px-5 py-6">
                    <dt className="font-mono text-2xl font-semibold text-primary">{s.value}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* About */}
        <Section id="about" label="Profile" title="About me">
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="glass-card h-full p-6 sm:p-8">
                <p className="text-muted-foreground">
                  I'm a Computer Science undergraduate at Graphic Era Hill University with a strong
                  foundation in data structures, algorithms and system design. I enjoy turning messy
                  real-world data into reliable services — building Flask APIs, training ML models
                  and shipping them to AWS with clean, measurable outcomes.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Recent work includes a traffic optimisation platform that cut vehicle stops by 35%
                  and a campus event system that improved registration efficiency by 40%. I practise
                  DSA daily on LeetCode and am actively seeking software engineering internships.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Backend Engineering", "Machine Learning", "Cloud & DevOps", "Data Visualization"].map(
                    (t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass-card h-full p-6 sm:p-8">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">Education</h3>
                <div className="mt-5 space-y-5">
                  {education.map((e) => (
                    <div key={e.school}>
                      <p className="font-medium">{e.school}</p>
                      <p className="text-sm text-muted-foreground">{e.detail}</p>
                      <p className="font-mono text-xs text-muted-foreground">{e.meta}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" label="Toolkit" title="Technical skills">
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((g, gi) => (
              <Reveal key={g.label} delay={gi * 0.06}>
                <div className="glass-card h-full p-6 sm:p-7">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {g.label}
                  </h3>
                  <div className="mt-5 space-y-4">
                    {g.skills.map((s, i) => (
                      <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.08} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" label="Selected work" title="Projects">
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <article className="glass-card flex h-full flex-col p-6 sm:p-8">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                    <h3 className="min-w-0 text-xl font-semibold sm:text-2xl">{p.title}</h3>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {p.date}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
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
                  <div className="mt-7 flex flex-wrap gap-3 pt-1">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary"
                    >
                      <Github className="h-4 w-4" /> GitHub
                    </a>
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Achievements + coding stats */}
        <Section id="achievements" label="Beyond code" title="Achievements & statistics">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {codingStats.map((c, i) => (
              <Reveal key={c.platform} delay={i * 0.05}>
                <div className="glass-card h-full p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {c.platform}
                  </p>
                  <p className="mt-3 text-3xl font-semibold">{c.primary}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.label}</p>
                  <p className="mt-3 font-mono text-xs text-muted-foreground">{c.secondary}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.05}>
                <div className="glass-card flex h-full gap-4 p-6">
                  <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{a.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section id="certifications" label="Credentials" title="Certifications">
          <div className="grid gap-5 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="glass-card h-full p-6">
                  <BadgeCheck className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 font-semibold">{c.title}</h3>
                  <p className="font-mono text-xs text-primary">{c.meta}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Resume */}
        <Section id="resume" label="Document" title="Résumé">
          <Reveal>
            <div className="glass-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <h3 className="text-lg font-semibold">ATS-friendly résumé</h3>
                <p className="mt-3 text-muted-foreground">
                  A single-page, keyword-optimised résumé covering education, projects, technical
                  skills, certifications and achievements — formatted for applicant tracking systems
                  used by Google, Microsoft, Amazon, Atlassian and Adobe.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
                  >
                    <Download className="h-4 w-4" /> Download PDF
                  </a>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn profile
                  </a>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[
                  "B.Tech CSE · 8.1 CGPA · Top 10% of 650 students",
                  "3 production-style projects with measurable impact",
                  "AWS, Flask, React, Python, PostgreSQL, Docker",
                  "150+ LeetCode problems · 3rd place hackathon finish",
                ].map((l) => (
                  <li key={l} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        {/* Contact */}
        <Section id="contact" label="Contact" title="Let's build something">
          <Reveal>
            <div className="glass-card flex flex-col gap-6 p-6 sm:p-8">
              <p className="max-w-xl text-muted-foreground">
                Open to software engineering internships across backend, full-stack and machine
                learning. The fastest way to reach me is email.
              </p>
              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <a
                  href={LINKS.email}
                  className="group inline-flex min-w-0 items-center gap-3 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">deepkathayat123456@gmail.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
                <a
                  href={LINKS.phone}
                  className="inline-flex items-center gap-3 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  +91 90580 66820
                </a>
                <span className="inline-flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  Bhimtal, Uttarakhand, India
                </span>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-3 transition-colors hover:text-primary"
                >
                  <Github className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">github.com/DeepakSingh008</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-6xl px-5 font-mono text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} Deepak Singh · Built with React, Tailwind & Framer Motion
        </p>
      </footer>
    </div>
  );
}
