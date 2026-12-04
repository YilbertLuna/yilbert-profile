import Image from "next/image";
import { jobs, profile, projects, skills } from "./data";

const nav = [
  ["sobre-mi", "sobre mí"],
  ["proyectos", "proyectos"],
  ["experiencia", "experiencia"],
  ["contacto", "contacto"],
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-20 md:grid md:grid-cols-[180px_1fr] md:gap-10">
      <h2 className="mb-8 font-mono text-sm text-muted md:mb-0">
        <span className="text-accent">#</span> {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

const btn = "inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-sm transition-colors";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 font-mono text-sm">
          <a href="#" className="text-fg">
            <span className="text-accent">~/</span>yilbert
          </a>
          <ul className="flex gap-4 text-muted sm:gap-6">
            {nav.map(([id, label]) => (
              <li key={id} className={id === "sobre-mi" || id === "experiencia" ? "hidden sm:block" : ""}>
                <a href={`#${id}`} className="hover:text-fg">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5">
        <section className="py-24 md:py-36">
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">$</span> whoami<span className="blink text-accent">_</span>
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance md:text-7xl">{profile.name}</h1>
          <p className="mt-4 font-mono text-accent md:text-lg">{profile.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
            <span>📍 {profile.location}</span>
            {profile.available && (
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent shadow-[0_0_10px] shadow-accent" />
                Disponible para trabajar
              </span>
            )}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={profile.cv} download className={`${btn} border-accent bg-accent text-bg hover:bg-transparent hover:text-accent`}>
              ↓ Descargar CV
            </a>
            <a href="#contacto" className={`${btn} border-line text-fg hover:border-fg`}>
              Contactar →
            </a>
          </div>
        </section>

        <Section id="sobre-mi" title="sobre mí">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            <Image src={profile.photo} alt={`Foto de ${profile.name}`} width={160} height={160}
              className="size-32 shrink-0 rounded-full border border-line object-cover sm:size-40" />
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
              {profile.about.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-mono text-xs text-muted">{s.group}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span key={i} className="rounded border border-line bg-surface px-2 py-1 font-mono text-xs">{i}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="proyectos" title="proyectos">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="flex flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-muted">
                {p.image && (
                  <a href={p.image.full} target="_blank" rel="noreferrer" title="Ver captura completa"
                    className="-mx-2 -mt-2 mb-5 block overflow-hidden rounded-md border border-line">
                    <Image src={p.image.thumb} alt={p.image.alt} width={p.image.width} height={p.image.height}
                      sizes="(min-width: 640px) 400px, 100vw" className="transition-transform duration-300 hover:scale-[1.02]" />
                  </a>
                )}
                <p className="font-mono text-xs text-muted">{p.org}</p>
                <h3 className="mt-2 text-xl font-semibold">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                {p.items && (
                  <details className="group mt-3">
                    <summary className="w-fit cursor-pointer list-none font-mono text-sm text-fg hover:text-accent [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">+ ver más</span>
                      <span className="hidden group-open:inline">− ver menos</span>
                    </summary>
                    <ul className="mt-3 space-y-1.5 text-sm text-muted">
                      {p.items.map((i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-mono text-accent">›</span>
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                {p.highlight && <p className="mt-4 font-mono text-sm text-accent">→ {p.highlight}</p>}
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono text-xs text-muted">#{t}</span>
                    ))}
                  </div>
                  {p.links && (
                    <div className="mt-4 flex flex-wrap gap-4 font-mono text-sm">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent">
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experiencia" title="experiencia">
          <ol className="space-y-12">
            {jobs.map((j) => (
              <li key={j.company} className="grid gap-2 sm:grid-cols-[190px_1fr] sm:gap-6">
                <p className="font-mono text-sm text-muted sm:pt-1">{j.period}</p>
                <div>
                  <h3 className="text-xl font-semibold">{j.role}</h3>
                  <p className="text-accent">{j.company}</p>
                  {j.points.length > 0 && (
                    <ul className="mt-4 space-y-2 text-muted">
                      {j.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span className="font-mono text-accent">›</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contacto" title="contacto">
          <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">¿Construimos algo juntos?</h3>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Estoy abierto a empleo y proyectos freelance. Escríbeme y te respondo pronto.
          </p>
          <ul className="mt-10 divide-y divide-line border-y border-line font-mono text-sm">
            {[
              ["email", profile.email, `mailto:${profile.email}`],
              ["whatsapp", profile.phone, `https://wa.me/${profile.whatsapp}`],
              ["linkedin", "in/yilbertluna", profile.linkedin],
              ["github", "YilbertLuna", profile.github],
            ].map(([k, v, href]) => (
              <li key={k}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 hover:text-accent">
                  <span className="text-muted group-hover:text-accent">{k}</span>
                  <span className="truncate">{v} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="mx-auto max-w-5xl px-5 py-10 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.fullName}. Hecho con Next.js.
      </footer>
    </>
  );
}
