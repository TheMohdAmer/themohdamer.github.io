import { motion as Motion, useReducedMotion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiMail } from "react-icons/fi";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="Home" className="flex min-h-screen items-center px-5 pt-20 md:px-8">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 py-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-10">
        <Motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Available for opportunities
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">
            Hi, I’m <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent"><br />Mohd Amer</span>
          </h1>

          <p className="mt-6 text-xl font-bold text-slate-800 dark:text-zinc-200 sm:text-2xl">
            Java Full-Stack Developer
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-zinc-400 sm:text-lg">
            I design and build scalable, accessible web applications with React, Java, and Spring Boot—turning complex problems into clean, reliable digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#Projects" className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700">
              Explore projects <FiArrowDown />
            </a>
            <a href="mailto:mohdamer2957@gmail.com" className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-violet-500 dark:hover:text-violet-300">
              <FiMail /> Let’s talk
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-slate-500 dark:text-zinc-400">
            <a href="https://github.com/TheMohdAmer" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="focus-ring rounded-lg transition hover:text-violet-600 dark:hover:text-violet-400"><FiGithub size={20} /></a>
            <a href="https://linkedin.com/in/mohdamer2957" target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-1 text-sm font-bold transition hover:text-violet-600 dark:hover:text-violet-400">LinkedIn <FiArrowUpRight /></a>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[430px]"
        >
          <Motion.div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-violet-500/10 blur-3xl"
            animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <Motion.div
            className="card relative overflow-hidden rounded-3xl p-3 shadow-2xl shadow-slate-300/40 dark:shadow-black/40"
            animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.35, 0, -0.35, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="rounded-2xl bg-slate-950 p-5 text-slate-100">
              <div className="flex items-center gap-1.5 border-b border-white/10 pb-4">
                <Motion.span className="h-2.5 w-2.5 rounded-full bg-red-400" animate={reduceMotion ? undefined : { scale: [1, 1.25, 1] }} transition={{ duration: 2.4, repeat: Infinity }} />
                <Motion.span className="h-2.5 w-2.5 rounded-full bg-amber-400" animate={reduceMotion ? undefined : { scale: [1, 1.25, 1] }} transition={{ duration: 2.4, repeat: Infinity, delay: 0.2 }} />
                <Motion.span className="h-2.5 w-2.5 rounded-full bg-emerald-400" animate={reduceMotion ? undefined : { scale: [1, 1.25, 1] }} transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }} />
                <span className="ml-3 text-xs text-slate-500">developer.js</span>
              </div>
              <pre className="mt-5 overflow-hidden text-xs leading-7 sm:text-sm"><code>{`const developer = {
  name: "Mohd Amer",
  stack: ["Java", "Spring Boot", "React"],
  focus: "Clean architecture",
  available: true
};`}</code></pre>
              <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-500/10 p-4 text-sm">
                <span className="text-violet-300">return</span>{" "}
                <span className="text-slate-300">great products;</span>
                <Motion.span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-0.5 translate-y-1 bg-violet-300"
                  animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "steps(1)" }}
                />
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}


