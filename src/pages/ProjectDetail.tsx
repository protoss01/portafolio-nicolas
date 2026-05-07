import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  Home,
  Layers,
  Moon,
  Sun,
  Target,
  Trophy,
} from "lucide-react";

import { proyectos } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";
import { getProjectSlug } from "../utils/projectSlug";

export default function ProjectDetail() {
  const { dark, setDark } = useTheme();
  const { slug } = useParams();

  const proyectoIndex = proyectos.findIndex(
    (item) => getProjectSlug(item.titulo) === slug
  );

  const proyecto = proyectoIndex >= 0 ? proyectos[proyectoIndex] : null;

  const proyectoAnterior =
    proyectoIndex > 0 ? proyectos[proyectoIndex - 1] : null;

  const proyectoSiguiente =
    proyectoIndex >= 0 && proyectoIndex < proyectos.length - 1
      ? proyectos[proyectoIndex + 1]
      : null;

  if (!proyecto) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-16 text-slate-950 dark:bg-[#070b14] dark:text-white">
        <div className="mx-auto max-w-4xl">
          <ProjectHeader dark={dark} setDark={setDark} />

          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <h1 className="text-3xl font-semibold">Proyecto no encontrado</h1>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              No se encontró información asociada al proyecto solicitado.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-[#070b14] dark:text-white">
      <ProjectHeader dark={dark} setDark={setDark} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={proyecto.imagen}
            alt={proyecto.titulo}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#070b14]/20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-16">
          <Link
            to="/#proyectos"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a proyectos
          </Link>

          <div className="max-w-4xl pt-24 md:pt-32">
            <span className="rounded-full bg-sky-500/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              {proyecto.tipo}
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {proyecto.titulo}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 md:text-lg">
              {proyecto.descripcion}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {proyecto.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="h-fit rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
              Resumen del proyecto
            </h2>

            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                  <Layers className="h-4 w-4" />
                  Tipo
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {proyecto.tipo}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                  <Code2 className="h-4 w-4" />
                  Tecnologías
                </div>
                <div className="flex flex-wrap gap-2">
                  {proyecto.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                  <Database className="h-4 w-4" />
                  Enfoque
                </div>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Desarrollo web, gestión operacional, administración de datos y
                  mejora de procesos.
                </p>
              </div>
            </div>
          </aside>

          <div className="grid gap-6">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                  Objetivo
                </h2>
              </div>

              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
                {proyecto.objetivo}
              </p>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                  Funcionalidades principales
                </h2>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {proyecto.funcionalidades.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                  Módulos considerados
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {proyecto.modulos.map((modulo) => (
                  <span
                    key={modulo}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    {modulo}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
                  <Trophy className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                  Resultado
                </h2>
              </div>

              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
                {proyecto.resultado}
              </p>
            </article>

            <ProjectNavigation
              previousProject={proyectoAnterior}
              nextProject={proyectoSiguiente}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectHeader({
  dark,
  setDark,
}: {
  dark: boolean;
  setDark: (value: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#070b14]/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
            NP
          </div>

          <div>
            <p className="text-sm font-semibold leading-none text-slate-950 dark:text-white">
              Nicolás Pizarro
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Portfolio TI
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 sm:inline-flex"
          >
            <Home className="h-4 w-4" />
            Inicio
          </Link>

          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
            aria-label="Cambiar tema"
          >
            {dark ? (
              <Sun className="h-4 w-4 text-slate-200" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

type ProjectNavigationItem = {
  titulo: string;
  tipo: string;
  imagen: string;
};

function ProjectNavigation({
  previousProject,
  nextProject,
}: {
  previousProject: ProjectNavigationItem | null;
  nextProject: ProjectNavigationItem | null;
}) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-2xl dark:shadow-black/20">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
            Navegación
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">
            Explorar otros proyectos
          </h2>
        </div>

        <Link
          to="/#proyectos"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
        >
          Ver todos
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {previousProject ? (
          <ProjectNavigationCard
            project={previousProject}
            label="Proyecto anterior"
            direction="previous"
          />
        ) : (
          <EmptyNavigationCard label="Proyecto anterior" />
        )}

        {nextProject ? (
          <ProjectNavigationCard
            project={nextProject}
            label="Proyecto siguiente"
            direction="next"
          />
        ) : (
          <EmptyNavigationCard label="Proyecto siguiente" />
        )}
      </div>
    </section>
  );
}

function ProjectNavigationCard({
  project,
  label,
  direction,
}: {
  project: ProjectNavigationItem;
  label: string;
  direction: "previous" | "next";
}) {
  const slug = getProjectSlug(project.titulo);

  return (
    <Link
      to={`/proyectos/${slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={project.imagen}
          alt={project.titulo}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {label}
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs font-medium text-sky-300">{project.tipo}</p>
          <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-white">
            {project.titulo}
          </h3>
        </div>

        <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-white group-hover:text-slate-950">
          {direction === "previous" ? (
            <ArrowLeft className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
        </div>
      </div>
    </Link>
  );
}

function EmptyNavigationCard({ label }: { label: string }) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">
        No hay más proyectos en esta dirección.
      </p>
    </div>
  );
}