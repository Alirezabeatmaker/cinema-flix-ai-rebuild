import { NavLink, Link } from "react-router-dom";
import { Film, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { to: "/", label: "خانه" },
  { to: "/movies", label: "فیلم‌ها" },
  { to: "/series", label: "سریال‌ها" },
  { to: "/subscribe", label: "اشتراک" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-500/15 bg-white/70 dark:bg-surface-dark/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
            <Film size={20} />
          </span>
          <span>
            سینما<span className="text-brand-500">فلیکس</span>
          </span>
        </Link>

        <nav className="order-last w-full overflow-x-auto sm:order-none sm:w-auto">
          <ul className="flex gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                      isActive
                        ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                        : "text-ink-light-dim hover:text-ink-light dark:text-ink-dark-dim dark:hover:text-ink-dark"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-3">
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-ink-light-dim dark:text-ink-dark-dim start-3"
            />
            <input
              type="search"
              placeholder="جستجوی فیلم یا سریال…"
              aria-label="جستجو"
              className="input-field w-40 ps-9 sm:w-56"
            />
          </div>
          <ThemeToggle />
          <Link to="/login" className="btn-primary whitespace-nowrap">
            ورود
          </Link>
        </div>
      </div>
    </header>
  );
}
