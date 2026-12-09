import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { Particles, Typing, Tilt, useReveal } from "../components/portfolio/Effects";
import { Avatar, IsoDesk, DashboardMock, Badge3D } from "../components/portfolio/Visuals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jeevitha B. — B.Tech IT Student | Portfolio" },
      { name: "description", content: "Portfolio of Jeevitha B., B.Tech IT student at KPRIET Coimbatore — software development, cybersecurity and cloud." },
      { property: "og:title", content: "Jeevitha B. — Portfolio" },
      { property: "og:description", content: "B.Tech IT student at KPRIET exploring software development, cybersecurity and cloud." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "jeevithab313@gmail.com";
const GITHUB = "https://github.com/jeevithab313-sudo";
const LINKEDIN = "https://www.linkedin.com/in/jeevitha-b-486478381";
const RESUME = "/resume.pdf"; // placeholder: add the resume PDF to /public

const NAV = ["About", "Skills", "Projects", "Experience", "Certifications", "Achievements", "Contact"];
const LANGS = [
  { n: "Java", l: 85 }, { n: "Python", l: 85 }, { n: "C", l: 80 }, { n: "HTML", l: 90 }, { n: "CSS", l: 85 },
];
const DOMAINS = [
  { n: "Software Development", icon: "</>" , d: "Building practical applications with clean, maintainable code." },
  { n: "Cybersecurity", icon: "🛡", d: "Firewalls, CTFs and securing systems." },
  { n: "Cloud", icon: "☁", d: "AWS fundamentals and cloud architecture." },
];
const PROJECTS = [
  { t: "ResolveX", s: "College Complaint Management System", d: "A platform for students to raise, track and resolve college complaints, with a dashboard for status tracking.", v: "resolve" as const, tags: ["Web", "Dashboard"] },
  { t: "AI-Driven Hyper-Local Early Warning System", s: "Severe Weather Nowcasting", d: "An AI-driven system for hyper-local, short-term prediction and early warning of severe weather events.", v: "weather" as const, tags: ["AI", "Nowcasting"] },
];
const CERTS = [
  ["MATLAB Onramp", "ML"], ["AWS Cloud Practitioner Essentials", "AWS"], ["AWS Technical Essentials", "AWS"],
  ["Cybersecurity and Cloud Fundamentals", "SEC"], ["Next Generation Firewall 1.0", "NGF"], ["Prompt Engineering", "AI"],
] as const;
const EVENTS = ["Idea Nexus", "Web Vision", "Prompt X", "Research 101", "CTF", "Aynthinai"];
const FLOAT = [
  { t: "</>", c: "left-[6%] top-[22%]" }, { t: "☕", c: "right-[8%] top-[18%]" }, { t: "🐍", c: "left-[12%] bottom-[18%]" },
  { t: "☁", c: "right-[14%] bottom-[22%]" }, { t: "🔒", c: "left-[45%] top-[12%]" },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <div className="reveal mb-12">
        <p className="font-mono text-sm text-primary">// {kicker}</p>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl">{title}</h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-neon" />
      </div>
      {children}
    </section>
  );
}

function Index() {
  useReveal();
  const [light, setLight] = useState(false);
  const [menu, setMenu] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("theme") === "light") setLight(true);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = contactSchema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      return setErrors(errs);
    }
    setErrors({});
    const body = encodeURIComponent(`${r.data.message}\n\n— ${r.data.name} (${r.data.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio enquiry from " + r.data.name)}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Particles />
      <div className="pointer-events-none fixed -left-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-secondary/20 blur-3xl" />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-mono text-lg font-bold text-neon">&lt;JB /&gt;</a>
          <div className="hidden gap-6 text-sm lg:flex">
            {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="text-muted-foreground transition-colors hover:text-primary">{n}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLight((v) => !v)} aria-label="Toggle dark or light theme" className="glass grid h-10 w-10 place-items-center text-lg">{light ? "🌙" : "☀️"}</button>
            <button onClick={() => setMenu((v) => !v)} aria-label="Open menu" className="glass grid h-10 w-10 place-items-center lg:hidden">☰</button>
          </div>
        </nav>
        {menu && (
          <div className="glass mx-auto mt-2 grid max-w-6xl gap-1 p-3 lg:hidden">
            {NAV.map((n) => <a key={n} onClick={() => setMenu(false)} href={`#${n.toLowerCase()}`} className="rounded-lg px-3 py-2 hover:bg-muted">{n}</a>)}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pt-28 md:grid-cols-2">
        {FLOAT.map((f, i) => (
          <span key={i} className={`floaty glass pointer-events-none absolute hidden h-12 w-12 place-items-center text-xl md:grid ${f.c}`} style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true">{f.t}</span>
        ))}
        <div className="reveal">
          <p className="font-mono text-primary">Hello, world! I'm</p>
          <h1 className="mt-3 text-5xl font-bold leading-tight md:text-7xl">Jeevitha <span className="text-neon">B.</span></h1>
          <p className="mt-4 min-h-[2rem] text-xl md:text-2xl">
            <Typing words={["B.Tech IT Student", "Software Developer", "Cybersecurity Enthusiast", "Cloud Explorer"]} />
          </p>
          <p className="mt-5 max-w-md text-muted-foreground">B.Tech Information Technology at KPRIET, Coimbatore · CGPA 8.36</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={RESUME} download className="rounded-full bg-neon px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">Download Resume</a>
            <a href="#contact" className="glass rounded-full px-6 py-3 font-semibold transition-colors hover:text-primary">Get in touch</a>
          </div>
          <div className="mt-8 flex gap-4 font-mono text-sm">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">GitHub ↗</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">LinkedIn ↗</a>
            <a href={`mailto:${EMAIL}`} className="text-muted-foreground hover:text-primary">Email ↗</a>
          </div>
        </div>
        <div className="reveal relative mx-auto aspect-square w-full max-w-md">
          <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-primary/40" />
          <div className="absolute inset-6 rounded-full bg-neon opacity-30 blur-2xl" />
          <div className="floaty absolute inset-10"><Avatar /></div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="About Me" kicker="about">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="reveal glass aspect-[4/3] p-4"><IsoDesk /></div>
          <div className="reveal space-y-5">
            <p className="text-lg text-muted-foreground">I'm a B.Tech Information Technology student at <span className="text-foreground">KPRIET, Coimbatore</span>, interested in software development, cybersecurity and cloud.</p>
            <div className="grid grid-cols-3 gap-3">
              {[["8.36", "CGPA"], ["2", "Projects"], ["6", "Certifications"]].map(([v, l]) => (
                <div key={l} className="glass p-4 text-center">
                  <div className="text-3xl font-bold text-neon">{v}</div>
                  <div className="text-xs text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
            <p className="font-mono text-sm text-muted-foreground">📍 Coimbatore, India · ✉ {EMAIL}</p>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills" kicker="skills">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="reveal glass p-6">
            <h3 className="mb-5 font-mono text-primary">Languages</h3>
            <div className="space-y-4">
              {LANGS.map((s) => (
                <div key={s.n}>
                  <div className="mb-1 flex justify-between text-sm"><span>{s.n}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-neon" style={{ width: `${s.l}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {DOMAINS.map((d) => (
              <div key={d.n} className="reveal glass flex items-center gap-4 p-5 transition-shadow hover:shadow-glow">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-neon font-mono text-xl text-primary-foreground">{d.icon}</div>
                <div className="min-w-0"><h4 className="font-semibold">{d.n}</h4><p className="text-sm text-muted-foreground">{d.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects" kicker="projects">
        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <Tilt key={p.t} className="reveal">
              <article className="glass h-full overflow-hidden p-5 transition-shadow hover:shadow-glow-violet">
                <div className="aspect-video overflow-hidden rounded-xl border border-border"><DashboardMock variant={p.v} /></div>
                <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary">{t}</span>)}</div>
                <h3 className="mt-3 text-2xl font-bold">{p.t}</h3>
                <p className="text-sm text-secondary">{p.s}</p>
                <p className="mt-3 text-muted-foreground">{p.d}</p>
                <div className="mt-5 flex gap-4 font-mono text-sm">
                  <a href="#" className="text-primary hover:underline">Live demo ↗</a>
                  <a href={GITHUB} target="_blank" rel="noreferrer" className="text-primary hover:underline">Code ↗</a>
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience" kicker="experience">
        <div className="relative ml-4 border-l-2 border-primary/40 pl-8">
          {[
            { t: "Intern", o: "Thiranex", p: "4 weeks", d: "Internship at Thiranex." },
            { t: "B.Tech Information Technology", o: "KPRIET, Coimbatore", p: "Current", d: "CGPA 8.36" },
          ].map((e) => (
            <div key={e.o} className="reveal relative mb-10">
              <span className="absolute -left-[2.6rem] top-2 h-5 w-5 rounded-full bg-neon shadow-glow" />
              <div className="glass p-6">
                <p className="font-mono text-sm text-primary">{e.p}</p>
                <h3 className="mt-1 text-xl font-bold">{e.t}</h3>
                <p className="text-secondary">{e.o}</p>
                <p className="mt-2 text-muted-foreground">{e.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certifications" title="Certifications" kicker="certifications">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map(([n, l], i) => (
            <Tilt key={n} className="reveal">
              <div className="glass flex h-full items-center gap-4 p-5 hover:shadow-glow">
                <div className="shrink-0"><Badge3D label={l} i={i} /></div>
                <div className="min-w-0"><h3 className="font-semibold">{n}</h3><a href="#" className="font-mono text-xs text-primary hover:underline">View credential ↗</a></div>
              </div>
            </Tilt>
          ))}
        </div>
      </Section>

      {/* ACHIEVEMENTS */}
      <Section id="achievements" title="Achievements & Events" kicker="achievements">
        <div className="reveal glass relative mb-8 overflow-hidden p-8 shadow-glow-violet">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-neon opacity-30 blur-2xl" />
          <p className="font-mono text-sm text-primary">🏆 Award</p>
          <h3 className="mt-2 text-3xl font-bold">2nd Prize — <span className="text-neon">Cascalls'26</span></h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {EVENTS.map((e) => <span key={e} className="reveal glass px-5 py-3 font-medium transition-colors hover:text-primary">{e}</span>)}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Let's Connect" kicker="contact">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="reveal space-y-4 md:col-span-2">
            <p className="text-muted-foreground">Open to internships, collaborations and opportunities. Drop a message!</p>
            {[["✉", EMAIL, `mailto:${EMAIL}`], ["⌘", "jeevithab313-sudo", GITHUB], ["in", "jeevitha-b-486478381", LINKEDIN]].map(([i, t, h]) => (
              <a key={t} href={h} target="_blank" rel="noreferrer" className="glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 p-4 hover:shadow-glow">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-neon font-mono text-primary-foreground">{i}</span>
                <span className="truncate">{t}</span>
              </a>
            ))}
          </div>
          <form onSubmit={submit} noValidate className="reveal glass space-y-4 p-6 md:col-span-3">
            {(["name", "email", "message"] as const).map((f) => (
              <div key={f}>
                <label htmlFor={f} className="mb-1 block text-sm capitalize">{f}</label>
                {f === "message" ? (
                  <textarea id={f} name={f} rows={5} maxLength={1000} className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring" />
                ) : (
                  <input id={f} name={f} type={f === "email" ? "email" : "text"} maxLength={f === "email" ? 255 : 100} className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring" />
                )}
                {errors[f] && <p className="mt-1 text-sm text-destructive">{errors[f]}</p>}
              </div>
            ))}
            <button type="submit" className="w-full rounded-xl bg-neon py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">Send Message</button>
            {sent && <p className="text-center text-sm text-primary">Your email app should open with the message ready to send.</p>}
          </form>
        </div>
      </Section>

      <footer className="border-t border-border py-8 text-center font-mono text-sm text-muted-foreground">© 2026 Jeevitha B. · Built with curiosity ✦</footer>
    </div>
  );
}
