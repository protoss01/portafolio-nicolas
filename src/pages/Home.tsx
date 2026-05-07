import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";
import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  Download,
  Eye,
  FileCode2,
  FileJson,
  FileSpreadsheet,
  Github,
  Globe2,
  Linkedin,
  Mail,
  Menu,
  MonitorCog,
  Moon,
  Network,
  Palette,
  Server,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";

import {
  areasTrabajo,
  cursos,
  proyectos,
  skills,
  textos,
  type Lang,
} from "../data/portfolio";
import { getProjectSlug } from "../utils/projectSlug";

function SectionHeader({
  etiqueta,
  titulo,
}: {
  etiqueta: string;
  titulo: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
        {etiqueta}
      </span>

      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-5xl">
        {titulo}
      </h2>
    </div>
  );
}

type TechMeta = {
  icon: ReactNode;
  color: string;
};

const iconClass = "h-4 w-4";

const techMetaMap: Record<string, TechMeta> = {
  React: {
    icon: <Code2 className={iconClass} />,
    color: "text-cyan-500 dark:text-cyan-400",
  },
  TypeScript: {
    icon: <FileCode2 className={iconClass} />,
    color: "text-blue-600 dark:text-blue-400",
  },
  JavaScript: {
    icon: <FileCode2 className={iconClass} />,
    color: "text-yellow-500 dark:text-yellow-300",
  },
  HTML: {
    icon: <Globe2 className={iconClass} />,
    color: "text-orange-600 dark:text-orange-400",
  },
  CSS: {
    icon: <Palette className={iconClass} />,
    color: "text-sky-600 dark:text-sky-400",
  },
  "Tailwind CSS": {
    icon: <Palette className={iconClass} />,
    color: "text-cyan-600 dark:text-cyan-400",
  },
  ".NET": {
    icon: <Server className={iconClass} />,
    color: "text-violet-600 dark:text-violet-400",
  },
  "C#": {
    icon: <Terminal className={iconClass} />,
    color: "text-emerald-600 dark:text-emerald-400",
  },
  "ASP.NET": {
    icon: <Server className={iconClass} />,
    color: "text-indigo-600 dark:text-indigo-400",
  },
  "APIs REST": {
    icon: <Network className={iconClass} />,
    color: "text-pink-600 dark:text-pink-400",
  },
  Python: {
    icon: <Terminal className={iconClass} />,
    color: "text-amber-600 dark:text-amber-400",
  },
  Flask: {
    icon: <Terminal className={iconClass} />,
    color: "text-slate-700 dark:text-slate-300",
  },
  Oracle: {
    icon: <Database className={iconClass} />,
    color: "text-red-600 dark:text-red-400",
  },
  Firebase: {
    icon: <Database className={iconClass} />,
    color: "text-orange-500 dark:text-orange-300",
  },
  "SQL Server": {
    icon: <Database className={iconClass} />,
    color: "text-rose-600 dark:text-rose-400",
  },
  MySQL: {
    icon: <Database className={iconClass} />,
    color: "text-blue-500 dark:text-blue-300",
  },
  SQL: {
    icon: <Database className={iconClass} />,
    color: "text-fuchsia-600 dark:text-fuchsia-400",
  },
  JSON: {
    icon: <FileJson className={iconClass} />,
    color: "text-lime-600 dark:text-lime-400",
  },
  CSV: {
    icon: <FileSpreadsheet className={iconClass} />,
    color: "text-green-600 dark:text-green-400",
  },
  "VS Code": {
    icon: <Code2 className={iconClass} />,
    color: "text-blue-600 dark:text-blue-400",
  },
  Git: {
    icon: <Code2 className={iconClass} />,
    color: "text-orange-600 dark:text-orange-400",
  },
  IIS: {
    icon: <Server className={iconClass} />,
    color: "text-sky-700 dark:text-sky-400",
  },
  Postman: {
    icon: <Network className={iconClass} />,
    color: "text-orange-600 dark:text-orange-400",
  },
  Mainsail: {
    icon: <MonitorCog className={iconClass} />,
    color: "text-cyan-600 dark:text-cyan-400",
  },
  Klipper: {
    icon: <Wrench className={iconClass} />,
    color: "text-emerald-600 dark:text-emerald-400",
  },
  "Responsive Design": {
    icon: <Globe2 className={iconClass} />,
    color: "text-violet-600 dark:text-violet-400",
  },
  Tremor: {
    icon: <Braces className={iconClass} />,
    color: "text-sky-600 dark:text-sky-400",
  },
};

function getTechMeta(name: string): TechMeta {
  return (
    techMetaMap[name] ?? {
      icon: <Code2 className={iconClass} />,
      color: "text-slate-600 dark:text-slate-300",
    }
  );
}

function TechBadge({ name }: { name: string }) {
  const tech = getTechMeta(name);

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
      <span className={tech.color}>{tech.icon}</span>
      <span>{name}</span>
    </span>
  );
}

function ProjectHeroTech({ name }: { name: string }) {
  const tech = getTechMeta(name);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-slate-200">
      <span className={tech.color}>{tech.icon}</span>
      {name}
    </span>
  );
}

export default function Home() {
  const { dark, setDark } = useTheme();
  const [lang, setLang] = useState<Lang>("es");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = useMemo(() => textos[lang], [lang]);

  const navItems = [
    { label: t.nav.sobreMi, href: "#sobre-mi" },
    { label: t.nav.areas, href: "#areas" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.proyectos, href: "#proyectos" },
    { label: t.nav.cursos, href: "#cursos" },
    { label: t.nav.contacto, href: "#contacto" },
  ];

  return (
      <div className={dark ? "dark" : ""}>
        <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#070b14] dark:text-slate-100">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/10" />
          <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-emerald-400/10 blur-3xl" />
        </div>

        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#070b14]/80">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
            <a href="#inicio" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
                NP
              </div>

              <div>
                <p className="text-sm font-semibold leading-none">
                  Nicolás Pizarro
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Portfolio TI
                </p>
              </div>
            </a>

            <div className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={() => setLang(lang === "es" ? "en" : "es")}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
              >
                <Globe2 className="h-4 w-4" />
                {lang.toUpperCase()}
              </button>

              <button
                type="button"
                onClick={() => setDark(!dark)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
                aria-label="Cambiar tema"
              >
                {dark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-white/5"
              aria-label="Abrir menú"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </nav>

          {menuOpen && (
            <div className="border-t border-slate-200 bg-white px-5 py-5 md:hidden dark:border-white/10 dark:bg-[#0b1220]">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setLang(lang === "es" ? "en" : "es")}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm dark:border-white/10"
                  >
                    {lang.toUpperCase()}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDark(!dark)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm dark:border-white/10"
                  >
                    {dark ? "Light" : "Dark"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </header>

        <section
          id="inicio"
          className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
        >
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
              <Cpu className="h-4 w-4" />
              {t.hero.etiqueta}
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl font-semibold tracking-[-0.05em] text-slate-950 dark:text-white md:text-7xl lg:text-8xl">
                {t.hero.titulo}
              </h1>

              <p className="max-w-3xl text-2xl font-medium tracking-tight text-slate-800 dark:text-slate-200 md:text-4xl">
                {t.hero.subtitulo}
              </p>

              <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 md:text-lg">
                {t.hero.descripcion}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-xl dark:bg-white dark:text-slate-950"
              >
                {t.hero.botonPrincipal}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-xl dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                {t.hero.botonSecundario}
              </a>

              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <Download className="h-4 w-4" />
                {t.hero.cv}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/70 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/40">
              <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white dark:bg-black/40">
                <div className="mb-10 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Current focus</p>
                    <p className="mt-1 font-semibold">Systems · Data · UX</p>
                  </div>
                  <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
                </div>

                <div className="grid gap-4">
                  {proyectos.slice(0, 3).map((proyecto, index) => (
                    <div
                      key={proyecto.titulo}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <span className="text-xs text-slate-400">
                          0{index + 1}
                        </span>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-slate-300">
                          {proyecto.tipo}
                        </span>
                      </div>

                      <h3 className="font-semibold">{proyecto.titulo}</h3>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {proyecto.descripcion}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {proyecto.tech.slice(0, 3).map((tech) => (
                          <ProjectHeroTech key={tech} name={tech} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="sobre-mi"
          className="relative mx-auto max-w-7xl px-5 py-16 md:px-8"
        >
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.04] md:p-12">
            <SectionHeader etiqueta="Profile" titulo={t.sobreMi.titulo} />

            <p className="max-w-4xl text-lg leading-9 text-slate-600 dark:text-slate-300">
              {t.sobreMi.texto}
            </p>
          </div>
        </section>

        <section
          id="areas"
          className="relative mx-auto max-w-7xl px-5 py-16 md:px-8"
        >
          <SectionHeader etiqueta="Services" titulo={t.areasTitulo} />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {areasTrabajo.map((area) => {
              const Icono = area.icono;

              return (
                <article
                  key={area.titulo}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white">
                    <Icono className="h-5 w-5" />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    {area.titulo}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {area.descripcion}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="skills"
          className="relative mx-auto max-w-7xl px-5 py-16 md:px-8"
        >
          <SectionHeader etiqueta="Stack" titulo={t.skillsTitulo} />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((grupo) => (
              <div
                key={grupo.categoria}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
              >
                <h3 className="mb-5 text-lg font-semibold text-slate-950 dark:text-white">
                  {grupo.categoria}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {grupo.items.map((item) => (
                    <TechBadge key={item} name={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="proyectos"
          className="relative mx-auto max-w-7xl px-5 py-16 md:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              etiqueta="Selected work"
              titulo={t.proyectosTitulo}
            />

            <a
              href="#contacto"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              Solicitar proyecto
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {proyectos.map((proyecto, index) => {
              const slug = getProjectSlug(proyecto.titulo);

              return (
                <article
                  key={proyecto.titulo}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200/80 dark:border-white/10 dark:bg-white/[0.04] dark:hover:shadow-black/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-900">
                    <img
                      src={proyecto.imagen}
                      alt={proyecto.titulo}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        0{index + 1}
                      </span>

                      <span className="rounded-full bg-sky-500/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        Proyecto destacado
                      </span>
                    </div>

                    <Link
                      to={`/proyectos/${slug}`}
                      className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-slate-950"
                      aria-label={`Ver detalle de ${proyecto.titulo}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="mb-2 text-sm font-medium text-sky-300">
                        {proyecto.tipo}
                      </p>

                      <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                        {proyecto.titulo}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {proyecto.descripcion}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {proyecto.tech.map((tech) => (
                        <TechBadge key={tech} name={tech} />
                      ))}
                    </div>

                    <div className="mt-auto pt-7">
                      <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Frontend · Backend · Gestión
                        </div>

                        <Link
                          to={`/proyectos/${slug}`}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-white dark:text-slate-950"
                        >
                          <Eye className="h-4 w-4" />
                          Ver detalle
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="cursos"
          className="relative mx-auto max-w-7xl px-5 py-16 md:px-8"
        >
          <SectionHeader etiqueta="Learning" titulo={t.cursosTitulo} />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cursos.map((curso) => (
              <div
                key={curso}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
              >
                <p className="font-semibold text-slate-950 dark:text-white">
                  {curso}
                </p>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Formación / conocimiento aplicado
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contacto"
          className="relative mx-auto max-w-7xl px-5 py-16 pb-24 md:px-8"
        >
          <div className="overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl dark:bg-white dark:text-slate-950 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300 dark:text-sky-700">
                  Contact
                </span>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  {t.contactoTitulo}
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 dark:text-slate-600">
                  {t.contactoTexto}
                </p>
              </div>

              <div className="grid gap-3">
                <a
                  href="mailto:correo@ejemplo.cl"
                  className="inline-flex items-center justify-between rounded-2xl bg-white/10 p-4 text-sm font-semibold transition hover:bg-white/15 dark:bg-slate-950/5 dark:hover:bg-slate-950/10"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="h-4 w-4" />
                    correo@ejemplo.cl
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#"
                  className="inline-flex items-center justify-between rounded-2xl bg-white/10 p-4 text-sm font-semibold transition hover:bg-white/15 dark:bg-slate-950/5 dark:hover:bg-slate-950/10"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#"
                  className="inline-flex items-center justify-between rounded-2xl bg-white/10 p-4 text-sm font-semibold transition hover:bg-white/15 dark:bg-slate-950/5 dark:hover:bg-slate-950/10"
                >
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-4 w-4" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="relative border-t border-slate-200 px-5 py-8 dark:border-white/10 md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 dark:text-slate-400 md:flex-row md:items-center">
            <p>© 2026 Nicolás Pizarro. Todos los derechos reservados.</p>
            <p>{t.footer}</p>
          </div>
        </footer>
      </main>
    </div>
  );
}