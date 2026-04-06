import { useLocation } from "wouter";
import { useAuthStore } from "@/lib/store";

const PUBLIC_NAV = [
  { label: "Главная", href: "/" },
  { label: "Тарифы", href: "/pricing" },
];

const APP_NAV = [
  { label: "Дашборд", href: "/dashboard" },
  { label: "Тарифы", href: "/pricing" },
  { label: "Профиль", href: "/profile" },
];

export default function AppHeader() {
  const [loc, nav] = useLocation();
  const { user, logout } = useAuthStore();
  const navItems = user ? APP_NAV : PUBLIC_NAV;

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => nav(user ? "/dashboard" : "/")} className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/30 group-hover:scale-105 transition">
            S
          </div>
          <span className="text-foreground font-bold text-lg tracking-tight">SaaS<span className="text-primary">Builder</span></span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => nav(item.href)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                loc === item.href
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <button onClick={() => { logout(); nav("/"); }}
              className="text-xs text-muted-foreground hover:text-foreground transition px-3 py-1.5 rounded-lg border border-white/8 hover:bg-white/5">
              Выйти
            </button>
          ) : (
            <>
              <button onClick={() => nav("/auth")} className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2 rounded-lg">
                Войти
              </button>
              <button onClick={() => nav("/auth")}
                className="gradient-purple text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition shadow-lg shadow-purple-500/20">
                Начать бесплатно
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
