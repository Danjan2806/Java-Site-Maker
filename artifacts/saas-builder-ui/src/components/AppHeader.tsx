import { useLocation } from "wouter";
import { useAuthStore } from "@/lib/store";
import { LayoutDashboard, BookOpen, User, ChevronDown, Crown, Bell } from "@/lib/icons";
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notifApi, type AppNotification } from "@/lib/api";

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
  const [notifOpen, setNotifOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const navItems = user ? APP_NAV : PUBLIC_NAV;
  const qc = useQueryClient();

  // Item 8 fix: include userId in query keys so cache never bleeds between accounts
  const uid = user?.userId || "";

  const { data: unreadData } = useQuery({
    queryKey: ["notif-count", uid],
    queryFn: notifApi.unreadCount,
    enabled: !!uid,
    refetchInterval: 30000,
  });

  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications", uid],
    queryFn: notifApi.list,
    enabled: !!uid && notifOpen,
  });

  const readAllMutation = useMutation({
    mutationFn: notifApi.readAll,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notif-count", uid] });
      qc.invalidateQueries({ queryKey: ["notifications", uid] });
    },
  });

  const unreadCount = unreadData?.count || 0;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".notif-dropdown") && !target.closest(".notif-btn")) setNotifOpen(false);
      if (!target.closest(".user-menu-dropdown") && !target.closest(".user-menu-btn")) setMenuOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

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

  const NOTIF_TYPE_ICON: Record<string, string> = {
    info: "ℹ️", warning: "⚠️", success: "✅", error: "🚫", moderation: "🛡", news: "📰", system: "⚙️",
  };

  const NOTIF_TYPE_LABEL: Record<string, string> = {
    info: "Информация", warning: "Предупреждение", success: "Успех", error: "Ошибка",
    moderation: "Модерация", news: "Новость", system: "Системное",
  };

  const markRead = (n: AppNotification) => {
    if (!n.read) {
      notifApi.markRead(n.id);
      qc.invalidateQueries({ queryKey: ["notif-count", uid] });
      qc.invalidateQueries({ queryKey: ["notifications", uid] });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => nav(user ? "/dashboard" : "/")} className="flex items-center gap-2.5 group flex-shrink-0">
          <span className="text-foreground font-bold text-lg tracking-tight group-hover:opacity-80 transition">lilluu<span className="text-primary">core</span></span>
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
            <>
              {/* Notifications bell */}
              <div className="relative">
                <button onClick={() => { setNotifOpen(!notifOpen); setMenuOpen(false); }}
                  className="notif-btn relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition">
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span className="notif-badge">{unreadCount > 9 ? "9+" : unreadCount}</span>
                  )}
                </button>
                {notifOpen && (
                  <div className="notif-dropdown absolute top-full right-0 mt-2 w-96 user-dropdown-menu border border-white/10 rounded-xl shadow-2xl overflow-hidden z-[9999]">
                    <div className="px-4 py-3 border-b border-white/8 flex items-center justify-between">
                      <p className="text-foreground font-bold text-sm">Уведомления</p>
                      {unreadCount > 0 && (
                        <button onClick={() => readAllMutation.mutate()} className="text-xs text-primary hover:underline">
                          Прочитать все
                        </button>
                      )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <div className="text-3xl mb-2">🔔</div>
                          <p className="text-muted-foreground text-sm">Нет уведомлений</p>
                        </div>
                      ) : (
                        notifications.map((n: AppNotification) => {
                          const isExpanded = expandedId === n.id;
                          return (
                            <div key={n.id}
                              className={`px-4 py-3 border-b border-white/5 hover:bg-white/3 transition cursor-pointer select-none ${!n.read ? "bg-primary/5 border-l-2 border-l-primary" : ""}`}
                              onClick={() => { setExpandedId(isExpanded ? null : n.id); markRead(n); }}>
                              <div className="flex items-start gap-2">
                                <span className="text-base flex-shrink-0 mt-0.5">{NOTIF_TYPE_ICON[n.type] || "ℹ️"}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-0.5">
                                    <p className={`text-sm font-semibold flex-1 min-w-0 ${!n.read ? "text-foreground" : "text-muted-foreground"}`}>{n.title}</p>
                                    <span className="text-[10px] text-muted-foreground/50 bg-white/5 rounded px-1 flex-shrink-0">{NOTIF_TYPE_LABEL[n.type] || n.type}</span>
                                  </div>
                                  <p className={`text-xs text-muted-foreground mt-0.5 leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}>{n.message}</p>
                                  <div className="flex items-center justify-between mt-1.5">
                                    <p className="text-xs text-muted-foreground/50">
                                      {new Date(n.createdAt).toLocaleDateString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                                    </p>
                                    {n.message.length > 80 && (
                                      <span className="text-[10px] text-primary/70 hover:text-primary transition">
                                        {isExpanded ? "Свернуть ↑" : "Читать ↓"}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User menu */}
              <div className="relative">
                <button onClick={() => { setMenuOpen(!menuOpen); setNotifOpen(false); }}
                  className="user-menu-btn flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/8 hover:bg-white/5 transition text-sm">
                  <div className="w-6 h-6 rounded-md overflow-hidden flex-shrink-0">
                    {user.avatarUrl
                      ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full gradient-purple flex items-center justify-center text-white text-xs font-bold avatar-letter">{user.firstName[0]}</div>
                    }
                  </div>
                  <span className="hidden md:inline text-foreground font-medium">{user.firstName}</span>
                  <ChevronDown size={13} className="text-muted-foreground" />
                </button>
                {menuOpen && (
                  <div className="user-menu-dropdown absolute top-full right-0 mt-2 w-48 user-dropdown-menu border border-white/10 rounded-xl shadow-2xl overflow-hidden z-[9999]">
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
                    {(user.role === "admin" || user.role === "moderator") && (
                      <button onClick={() => { nav("/admin"); setMenuOpen(false); }}
                        className="w-full text-left px-3 py-2.5 text-sm text-amber-400 hover:bg-amber-500/8 transition flex items-center gap-2">
                        <Crown size={14} />{user.role === "admin" ? "Админ-панель" : "Модерация"}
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
            </>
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
