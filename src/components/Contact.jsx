import { motion as Motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="Contact" className="px-5 pb-8 pt-20 md:px-8 md:pt-28">
      <Motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} viewport={{ once: true }} className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center text-white md:px-10 md:py-20">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-400">Let’s work together</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">Have a project in mind or an opportunity to discuss?</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">I’m open to full-stack roles, freelance projects, and collaborations with teams who value thoughtful engineering.</p>
          <a href="mailto:mohdamer2957@gmail.com" className="focus-ring mx-auto mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-500">
            Start a conversation <FiArrowUpRight />
          </a>
          <div className="mt-9 flex justify-center gap-3">
            <a href="mailto:mohdamer2957@gmail.com" aria-label="Email Mohd Amer" className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-violet-400 hover:text-violet-300"><HiOutlineMail size={20} /></a>
            <a href="https://github.com/TheMohdAmer" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-violet-400 hover:text-violet-300"><FaGithub size={18} /></a>
            <a href="https://linkedin.com/in/mohdamer2957" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-violet-400 hover:text-violet-300"><FaLinkedinIn size={18} /></a>
          </div>
        </div>
        <footer className="flex flex-col items-center justify-between gap-3 py-7 text-xs text-slate-500 dark:text-zinc-500 sm:flex-row"><p>© {new Date().getFullYear()} Mohd Amer. All rights reserved.</p><a href="#Home" className="focus-ring font-bold hover:text-violet-600 dark:hover:text-violet-400">Back to top ↑</a></footer>
      </Motion.div>
    </section>
  );
}

