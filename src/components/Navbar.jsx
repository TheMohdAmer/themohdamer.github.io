import { useEffect, useRef, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";

const links = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      for (const id of links) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 180) setActive(id);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div ref={menuRef} className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#Home" className="focus-ring group flex items-center gap-3 rounded-lg" aria-label="Go to home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-600/20">MA</span>
          <span className="hidden text-sm font-bold tracking-tight sm:block">Mohd Amer</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link}`} aria-current={active === link ? "location" : undefined} className={`focus-ring relative rounded-md px-1 py-2 text-sm font-semibold transition-colors ${active === link ? "text-violet-600 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-violet-600 dark:text-violet-400 dark:after:bg-violet-400" : "text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white"}`}>
              {link}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button type="button" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((prev) => !prev)} className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl dark:border-zinc-700 dark:bg-zinc-900">
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>

        {open && (
          <div className="absolute left-5 right-5 top-[4.75rem] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
            {links.map((link) => (
              <a key={link} href={`#${link}`} aria-current={active === link ? "location" : undefined} onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${active === link ? "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300" : "text-slate-700 hover:bg-violet-50 hover:text-violet-700 dark:text-zinc-300 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"}`}>
                {link}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

