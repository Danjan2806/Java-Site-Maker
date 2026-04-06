import { useLocation } from "wouter";
import { useAuthStore } from "@/lib/store";
import { LayoutDashboard, BookOpen, User, ChevronDown, Crown } from "lucide-react";
import { useState } from "react";

const PUBLIC_NAV = [
  { label: "Главная", href: "/" },
  { label: "Возможности", href: "/#features" },
  { label: "Тарифы", href: "/pricing" },
  { label: "Документация", href: "/docs" },
];

const APP_NAV = [
  { label: "Дашборд", href: "/dashboard", icon: LayoutDashboard },
];

export default function AppHeader() {
  const [loc, nav] = useLocation();
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = user ? APP_NAV : PUBLIC_NAV;

  const handleNav = (href: string) => {
    if (href.startsWith("/#")) {
      nav("/");
      setTimeout(() => {
        const el = document.getElementById(href.slice(2));
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      nav(href);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => nav(user ? "/dashboard" : "/")} className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/30 group-hover:scale-105 transition">
            L
          </div>
          <span className="text-foreground font-bold text-lg tracking-tight">lilluu<span className="text-primary">core</span></span>
        </button>

        <nav className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = 'href' in item && loc === item.href;
            return (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary/12 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/8 hover:bg-white/5 transition text-sm">
                <div className="w-6 h-6 rounded-md overflow-hidden flex-shrink-0">
                  {user.avatarUrl
                    ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full gradient-purple flex items-center justify-center text-white text-xs font-bold">{user.firstName[0]}</div>
                  }
                </div>
                <span className="hidden md:inline text-foreground font-medium">{user.firstName}</span>
                <ChevronDown size={13} className="text-muted-foreground" />
              </button>
              {menuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 glass border border-white/10 rounded-xl shadow-xl overflow-hidden z-50" onBlur={() => setMenuOpen(false)}>
                  <div className="px-3 py-2.5 border-b border-white/8">
                    <p className="text-foreground font-semibold text-sm">{user.firstName} {user.lastName}</p>
                    <p className="text-muted-foreground text-xs truncate">{user.email}</p>
                  </div>
                  <button onClick={() => { nav("/profile"); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition flex items-center gap-2">
                    <User size={14} />Настройки профиля
                  </button>
                  <button onClick={() => { nav("/privacy"); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition flex items-center gap-2">
                    <BookOpen size={14} />Соглашение
                  </button>
                  {user.role === "admin" && (
                    <button onClick={() => { nav("/admin"); setMenuOpen(false); }}
                      className="w-full text-left px-3 py-2.5 text-sm text-amber-400 hover:bg-amber-500/8 transition flex items-center gap-2">
                      <Crown size={14} />Админ-панель
                    </button>
                  )}
                  <div className="border-t border-white/8">
                    <button onClick={() => { logout(); nav("/"); setMenuOpen(false); }}
                      className="w-full text-left px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/8 transition">
                      Выйти из аккаунта
                    </button>
                  </div>
                </div>
              )}
            </div>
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
