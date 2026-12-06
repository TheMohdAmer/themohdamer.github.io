import { motion as Motion, useReducedMotion } from "framer-motion";

const journey = ["HTML, CSS & JavaScript", "React & component systems", "Redux Toolkit & TanStack Query", "Java, Spring & Spring Boot", "REST APIs & databases", "Scalable microservices"];

export default function Intro() {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="About" className="px-5 py-20 md:px-8 md:py-28">
      <Motion.div {...reveal} transition={{ duration: 0.55 }} viewport={{ once: true, amount: 0.15 }} className="mx-auto max-w-7xl">
        <p className="section-kicker">About me</p>
        <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <div>
            <h2 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Building thoughtful software, from interface to infrastructure.</h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 dark:text-zinc-400">
              I’m a full-stack developer who enjoys turning real-world problems into maintainable applications. My approach combines strong visual interfaces with reliable backend architecture and a careful attention to performance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["4+", "Years of learning"],
              ["10+", "Core technologies"],
            ].map(([value, label], index) => (
              <Motion.div
                key={label}
                className="card rounded-2xl p-5"
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.15 + index * 0.12 }}
                viewport={{ once: true, amount: 0.5 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <Motion.p
                  className="text-3xl font-black text-violet-600 dark:text-violet-400"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.28 + index * 0.12 }}
                  viewport={{ once: true }}
                >
                  {value}
                </Motion.p>
                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">{label}</p>
              </Motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Motion.div
            className="card rounded-3xl p-6 md:p-8"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400">My journey</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {journey.map((item, index) => (
                <Motion.div
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700 dark:bg-zinc-900/70 dark:text-zinc-300"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + index * 0.06 }}
                  viewport={{ once: true }}
                  whileHover={reduceMotion ? undefined : { x: 3 }}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[10px] text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{index + 1}</span>
                  {item}
                </Motion.div>
              ))}
            </div>
          </Motion.div>
          <Motion.div
            className="card rounded-3xl p-6 md:p-8"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400">Current focus</p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-zinc-400">
              {["Building complete, user-centered applications", "Writing clean, testable, maintainable code", "Improving API efficiency and system performance", "Deepening system design and architecture knowledge"].map((item, index) => (
                <Motion.li
                  key={item}
                  className="flex gap-3"
                  initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.24 + index * 0.07 }}
                  viewport={{ once: true }}
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                  {item}
                </Motion.li>
              ))}
            </ul>
          </Motion.div>
        </div>
      </Motion.div>
    </section>
  );
}

