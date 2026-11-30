const skills = [
  { title: "Backend Engineering", items: ["Java", "Spring Boot", "RESTful API Design", "SQL", "PostgreSQL", "Supabase", "Authentication", "Authorization", "Data Modeling"] },
  { title: "Frontend & Product Development", items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design", "Reusable Components", "UI Integration"] },
  { title: "Software Delivery & AI", items: ["Git", "GitHub", "API Integration", "Webhooks", "Debugging", "Deployment", "Technical Troubleshooting", "AI-Assisted Development", "LLM Fundamentals", "Generative AI"] },
];

const credentials = [
  { title: "Itaú — Java with Artificial Intelligence", issuer: "Itaú / DIO", description: "Bootcamp welcome and introductory module · 1 hour", year: "2026" },
  { title: "Modern AI Fundamentals", issuer: "DIO", description: "Machine Learning, LLMs, Generative AI & Agents · 2 hours", year: "2026" },
  { title: "AI for Learning & Career Development", issuer: "DIO", description: "Chatbots, Copilots & Agents · 2 hours", year: "2026" },
];

const projects = [
  {
    index: "01", name: "WJRFIN", category: "Multi-tenant financial SaaS",
    description: "A multi-company financial management platform built around data isolation, role-based access and clear financial insight. Features authentication, PostgreSQL row-level security, dashboards, cash-flow reporting and multi-currency records with historical exchange rates.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS"],
    image: "/images/wjrfin/dashboard.png", alt: "WJRFIN financial dashboard", code: "https://github.com/wilsonjr-create/WJRFIN", live: "https://wjrfin.vercel.app/",
    note: "Portfolio demonstration project — not a banking service.",
  },
  {
    index: "02", name: "NEXORA GAMES", category: "Full-stack e-commerce experience",
    description: "A gaming storefront that connects a responsive shopping experience with accounts, product discovery, cart state and order history. Integrates Google authentication, a PostgreSQL-backed application and Stripe test-mode checkout with signed webhooks.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Stripe"],
    image: "/images/nexora-storefront.png", alt: "NEXORA GAMES storefront", code: "https://github.com/wilsonjr-create/NEXORA-GAMES", live: "https://nexora-games-zeta.vercel.app/",
    note: "Demo only: test payments, no real game-key delivery.",
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080c14]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="Wilson Jr. home">
            <span className="brand-mark">WJ<span>.</span></span>
            <span className="hidden border-l border-white/20 pl-3 text-[10px] font-semibold uppercase leading-4 tracking-[.2em] text-slate-400 sm:block">Software<br/>Developer</span>
          </a>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300 sm:gap-7">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#certifications">Credentials</a>
          </div>
          <a href="#contact" className="btn-outline hidden sm:inline-flex">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section id="top" className="relative mx-auto grid min-h-[730px] max-w-7xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.12fr_.88fr] lg:px-10 lg:pt-28">
        <div className="relative z-10">
          <div className="eyebrow"><span className="status-dot" /> BRAZIL-BASED · OPEN TO GLOBAL OPPORTUNITIES</div>
          <h1 className="mt-9 max-w-3xl text-6xl font-semibold leading-[1.02] tracking-[-.075em] sm:text-7xl lg:text-[5.5rem]">
            Engineering digital <span className="gradient-text">experiences</span> that matter.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            I&apos;m <strong className="font-semibold text-white">Wilson Jr.</strong>, a Full-Stack Software Developer building thoughtful, reliable products across frontend, backend and data.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
            Java & Spring Boot · React & Next.js · TypeScript · PostgreSQL · API integration · AI-assisted development
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn-primary" href="#work">Explore selected work <span aria-hidden="true">↗</span></a>
            <a className="btn-outline" href="/cv/Wilson_Jr_CV.pdf" target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/10 pt-7">
            <div><p className="text-3xl font-semibold tracking-tight">3<span className="text-cyan-400">+</span></p><p className="mt-1 text-xs uppercase tracking-widest text-slate-500">Years as developer & IT support</p></div>
            <div><p className="text-3xl font-semibold tracking-tight">Full<span className="text-cyan-400">-</span>stack</p><p className="mt-1 text-xs uppercase tracking-widest text-slate-500">Product-oriented engineering</p></div>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[480px]">
          <div className="hero-frame">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 via-transparent to-indigo-400/20" aria-hidden="true" />
            <img src="/images/wilson-profile.png" alt="Portrait of Wilson Jr." className="h-[480px] w-full object-cover object-center sm:h-[550px]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/60 to-transparent px-8 pb-8 pt-32">
              <p className="text-2xl font-semibold">Wilson Jr.</p>
              <p className="mt-1 text-sm text-cyan-200">Full-Stack Software Developer</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-xl border border-white/15 bg-[#111827]/95 px-5 py-4 shadow-2xl backdrop-blur md:-left-9">
            <p className="font-mono text-xs text-slate-500">current_focus.ts</p>
            <p className="mt-2 font-mono text-sm text-cyan-300">{"<Build />"} <span className="text-slate-400">{"<Learn />"}</span></p>
          </div>
        </div>
      </section>

      <section id="about" className="section-border bg-white/[.025]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[.55fr_1fr] lg:px-10">
          <div><p className="kicker">01 / ABOUT ME</p><h2 className="section-title mt-5">Built on curiosity.<br/><span className="muted-title">Driven by impact.</span></h2></div>
          <div className="space-y-5 text-base leading-8 text-slate-400">
            <p>With three years of professional experience at <strong className="text-slate-200">IEE — Instituto Evolutivo de Educação</strong>, I developed and maintained company web applications while also handling hands-on technical support and troubleshooting. This combination sharpened both my software engineering and real-world problem-solving skills.</p>
            <p>I hold a <strong className="text-slate-200">Bachelor&apos;s Degree in Information Systems from UDF Centro Universitário</strong>. My work spans modern web interfaces, APIs, database-backed features and secure application workflows. I&apos;m also expanding my Java and Spring Boot backend expertise and exploring how AI tools improve the development process.</p>
            <p>I value clear architecture, deliberate design and solutions that serve real needs — from the first interface to the data layer behind it.</p>
            <div className="flex flex-wrap gap-2 pt-3">
              {["Portuguese · Native", "Spanish · Fluent", "English · Intermediate"].map(x => <span className="pill" key={x}>{x}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="kicker">02 / SELECTED WORK</p><h2 className="section-title mt-5">From idea to <span className="gradient-text">application.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-slate-500">Independent projects demonstrating product design, full-stack implementation and attention to business logic.</p>
        </div>
        <div className="mt-12 space-y-9">
          {projects.map(project => (
            <article key={project.name} className="project-card grid overflow-hidden lg:grid-cols-[1.05fr_.95fr]">
              <div className="flex min-h-[280px] items-center bg-[#101824] p-5 sm:p-8">
                <img className="w-full rounded-xl border border-white/10 object-contain shadow-2xl" src={project.image} alt={project.alt} loading="lazy"/>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-11">
                <div className="flex items-center justify-between"><p className="kicker">FEATURED / {project.index}</p><span className="font-mono text-xs text-slate-600">CASE STUDY</span></div>
                <h3 className="mt-6 text-4xl font-semibold tracking-tight">{project.name}</h3>
                <p className="mt-2 text-sm font-medium text-cyan-300">{project.category}</p>
                <p className="mt-6 text-sm leading-7 text-slate-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">{project.tags.map(t => <span className="pill" key={t}>{t}</span>)}</div>
                <p className="mt-5 text-xs text-slate-500">{project.note}</p>
                <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
                  {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-white">Launch application ↗</a>}
                  <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-cyan-300">View source code ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-9 rounded-2xl border border-dashed border-cyan-300/25 bg-cyan-300/[.035] p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div><p className="kicker">COMING TO THE PORTFOLIO</p><h3 className="mt-3 text-2xl font-semibold">WJ Logistics — flagship case study</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">An in-depth engineering walkthrough will be added after the project architecture, features and implementation are reviewed.</p></div>
            <span className="pill">Case study in preparation</span>
          </div>
        </div>
      </section>

      <section id="experience" className="section-border bg-white/[.025]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[.65fr_1fr] lg:px-10">
          <div><p className="kicker">03 / EXPERIENCE & EDUCATION</p><h2 className="section-title mt-5">Real-world<br/><span className="muted-title">experience.</span></h2></div>
          <div className="space-y-7">
            <article className="timeline-item"><div className="flex flex-wrap justify-between gap-2"><h3 className="text-xl font-semibold">Full-Stack Developer & IT Support Specialist</h3><span className="text-xs text-cyan-300">2023 — 2026</span></div><p className="mt-2 text-sm text-slate-400">IEE — Instituto Evolutivo de Educação · Brazil</p><p className="mt-4 text-sm leading-7 text-slate-400">Worked as a developer for the company, building and maintaining web application features, responsive interfaces and reusable components with JavaScript, TypeScript, React and Next.js. Integrated application data, authentication and backend services using Supabase and PostgreSQL. Alongside development, diagnosed technical issues, resolved software problems and provided practical support for the organization’s day-to-day IT operations.</p></article>
            <article className="timeline-item"><h3 className="text-xl font-semibold">Bachelor&apos;s Degree in Information Systems</h3><p className="mt-2 text-sm text-slate-400">UDF Centro Universitário · 2022 — 2026</p><p className="mt-4 text-sm leading-7 text-slate-400">Academic foundation in information systems, software development and technology-driven problem solving.</p></article>
          </div>
        </div>
      </section>

      <section id="stack" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="kicker">04 / TECHNICAL TOOLKIT</p><h2 className="section-title mt-5">Tools, frameworks <span className="gradient-text">& mindset.</span></h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {skills.map(s => <div className="skill-card" key={s.title}><div className="mb-9 h-1 w-10 rounded-full bg-cyan-400"/><h3 className="text-lg font-semibold">{s.title}</h3><div className="mt-6 flex flex-wrap gap-2">{s.items.map(x => <span className="pill" key={x}>{x}</span>)}</div></div>)}
        </div>
      </section>

      <section id="certifications" className="section-border bg-white/[.025]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="kicker">05 / CONTINUOUS LEARNING</p><h2 className="section-title mt-5">Learning with <span className="muted-title">intention.</span></h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">Certified introductory studies in Java with AI and modern artificial intelligence concepts. Each certificate describes the specific module completed.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{credentials.map(c => <article key={c.title} className="skill-card"><div className="flex justify-between text-xs font-mono text-cyan-300"><span>{c.issuer}</span><span>{c.year}</span></div><h3 className="mt-8 text-xl font-semibold leading-snug">{c.title}</h3><p className="mt-4 text-sm leading-7 text-slate-400">{c.description}</p></article>)}</div>
        </div>
      </section>

      <footer id="contact" className="relative overflow-hidden px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="kicker">06 / GET IN TOUCH</p>
          <div className="mt-6 grid items-end gap-9 lg:grid-cols-[1fr_auto]">
            <div><h2 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-.06em] sm:text-7xl">Have something <span className="gradient-text">in mind?</span></h2><p className="mt-6 max-w-xl text-base leading-8 text-slate-400">Open to remote opportunities worldwide and relocation across Europe. Let&apos;s talk about the team, the problem and the work worth building.</p></div>
            <a className="btn-primary" href="mailto:fluwnense45@gmail.com">Start a conversation ↗</a>
          </div>
          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-slate-400">
            <a className="nav-link" href="mailto:fluwnense45@gmail.com">Email ↗</a>
            <a className="nav-link" href="https://github.com/wilsonjr-create" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="nav-link" href="https://www.linkedin.com/in/wilsonjr99/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="nav-link" href="https://wa.me/5561999593358" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <span className="ml-auto">© 2026 Wilson Jr. · Crafted with purpose.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
