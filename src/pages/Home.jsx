import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

const groups = [
  { title: "Frontend", text: "Designing responsive, accessible interfaces with modern component architecture.", skills: ["React", "JavaScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Ant Design"] },
  { title: "Backend", text: "Building maintainable application logic and scalable service layers.", skills: ["Java", "Spring", "Spring Boot", "Hibernate", "REST APIs", "Microservices"] },
  { title: "Data", text: "Structuring and integrating data for reliable application workflows.", skills: ["MySQL", "MongoDB", "Spring JDBC", "Data Modeling"] },
  { title: "Workflow", text: "Shipping consistent, maintainable, and well-documented code.", skills: ["Git", "GitHub", "Maven", "VS Code", "API Design"] },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <section id="Skills" className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="section-kicker">Capabilities</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Skills & expertise</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {groups.map((group) => (
                <article key={group.title} className="card rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8">
                  <h3 className="text-xl font-black">{group.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-zinc-400">{group.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => <span key={skill} className="rounded-lg border border-violet-200/70 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Projects />
        <Contact />
      </main>
    </>
  );
}

