import { motion as Motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const projects = [
   {
    id: 3,
    title: "QuickPool Ride",
    eyebrow: "Ride-Sharing Platform",
    desc: "A full-stack ride-sharing platform built with React and Java Spring Boot, enabling users to offer rides and find available trips. Features JWT-based authentication, secure REST APIs, role-based access control, and MySQL database integration for reliable ride and booking management.",
    links: [
      {
        label: "Frontend code",
        url: "https://github.com/TheMohdAmer/QuickPool-Frontend",
      },
      {
        label: "Backend code",
        url: "https://github.com/TheMohdAmer/QuickPoolRide-Backend",
      },
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "Ant Design",
      "Axios",
      "TanStack Query",

      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "Hibernate",
      "MySQL",
    ],
    category: "FullStack",
    image: "/quickpool-preview.png",
  },
  {
    id: 2,
    title: "Real-Time Chat",
    eyebrow: "Communication Platform",
    desc: "A real-time messaging application built with React and Java, featuring WebSocket-based bidirectional communication for instant message delivery. Implements Jetty server, JDBI for database operations, MySQL for persistent message storage, and HikariCP for efficient database connection management.",
    links: [
      {
        label: "View code",
        url: "https://github.com/TheMohdAmer/Projects/tree/main/ChatApp",
      },
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "Ant Design",
      "AG Grid",
      "WebSockets",
      "Java",
      "Jetty",
      "JDBI",
      "Flyway",
      "HikariCP",
      "MySQL"
    ],
    category: "FullStack",
    image: "/Real-Time ChatApp 3D Illustration.png",
  },
  {
    id: 1,
    title: "Inventory Dashboard",
    eyebrow: "Operations & Analytics",
    desc: "A responsive inventory management dashboard featuring searchable tables, interactive ECharts visualizations, and role-based access. Built with React, Ant Design, AG Grid, Redux Toolkit, and TanStack Query for efficient data management and API integration.",
    links: [
      {
        label: "View code",
        url: "https://github.com/TheMohdAmer/Inventory-Dashboard",
      },
    ],
    live: "https://inventory-dashboard-q16n.vercel.app/",
    tech: [
      "React",
      "Redux Toolkit",
      "Ant Design",
      "AG Grid",
      "TanStack Query",
      "AG Grid",
      "ECharts",
    ],
    category: "Frontend",
    image: "/Inventory Hub Dashboard Showcase.png",
  }
 
];

export default function Projects() {
  return (
    <section id="Projects" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="section-kicker">Selected work</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          Projects
        </h2>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="card group flex h-full flex-col overflow-hidden rounded-b-3xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-zinc-800">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="text-xs font-extrabold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                  {project.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-black tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 dark:text-zinc-400">
                  {project.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-bold text-white transition hover:bg-violet-700"
                    >
                      Live demo <FiArrowUpRight />
                    </a>
                  )}
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-bold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-violet-500 dark:hover:text-violet-300"
                    >
                      <FiGithub /> {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
