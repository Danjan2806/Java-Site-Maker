import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { sitesApi, PLAN_LIMITS, type Site } from "@/lib/api";
import AppHeader from "@/components/AppHeader";
import InfoTooltip from "@/components/Tooltip";
import { useAuthStore } from "@/lib/store";
import {
  Binoculars, UsersThree, HandPointing, UserCirclePlus, Hourglass, TrendDown,
  MegaphoneSimple, Storefront, Headphones, Heartbeat,
  HardDrives, Crown, PaperPlaneRight, GlobeSimple,
} from "@phosphor-icons/react";

const BUSINESS_TYPES = [
  { value: "LANDING", label: "Лендинг", Icon: MegaphoneSimple, desc: "Продающая страница" },
  { value: "ECOMMERCE", label: "Интернет-магазин", Icon: Storefront, desc: "Продажа товаров" },
  { value: "MUSIC_LABEL", label: "Музыкальный лейбл", Icon: Headphones, desc: "Для артистов" },
  { value: "FITNESS", label: "Фитнес", Icon: Heartbeat, desc: "Спорт и здоровье" },
];

const PERIOD_OPTIONS = [
  { value: "7d", label: "7 дней" },
  { value: "30d", label: "30 дней" },
  { value: "90d", label: "90 дней" },
];

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function DashboardPage() {
  const [, nav] = useLocation();
  const [showCreate, setShowCreate] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [newSite, setNewSite] = useState({ name: "", subdomain: "", businessType: "LANDING" });
  const [createError, setCreateError] = useState("");
  const [period, setPeriod] = useState("7d");
  const qc = useQueryClient();
  const { user } = useAuthStore();

  const { data: sites = [], isLoading: sitesLoading } = useQuery({ queryKey: ["sites"], queryFn: sitesApi.list });
  const { data: stats } = useQuery({ queryKey: ["allStats", period], queryFn: () => sitesApi.allStats(period) });

  const createMutation = useMutation({
    mutationFn: sitesApi.create,
    onSuccess: (site) => { qc.invalidateQueries({ queryKey: ["sites"] }); setShowCreate(false); nav(`/builder/${site.id}`); },
    onError: (e: any) => setCreateError(e.response?.data?.message || "Ошибка создания"),
  });

  const deleteMutation = useMutation({
    mutationFn: sitesApi.delete,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sites"] }),
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSite.name.trim()) { setCreateError("Введите название"); return; }
    setCreateError("");
    createMutation.mutate(newSite);
  };

  const planLimits = PLAN_LIMITS[user?.plan || "free"];
  const atSiteLimit = sites.length >= planLimits.sites;

  const handleOpenCreate = () => {
    if (atSiteLimit) { setShowUpgrade(true); return; }
    setShowCreate(true);
    setCreateError("");
    setNewSite({ name: "", subdomain: "", businessType: "LANDING" });
  };

  const METRIC_CARDS = [
    {
      label: "Просмотры", value: stats?.views?.toLocaleString() ?? "—", Icon: Binoculars, color: "from-purple-500/15 to-indigo-500/5",
      tooltip: "Общее количество загрузок страниц за выбранный период. Один пользователь может создать несколько просмотров.",
    },
    {
      label: "Уникальные посетители", value: stats?.uniqueVisitors?.toLocaleString() ?? "—", Icon: UsersThree, color: "from-blue-500/15 to-cyan-500/5",
      tooltip: "Количество отдельных пользователей, которые посетили ваш сайт. Определяется по IP + user-agent.",
    },
    {
      label: "Клики", value: stats?.clicks?.toLocaleString() ?? "—", Icon: HandPointing, color: "from-pink-500/15 to-rose-500/5",
      tooltip: "Количество кликов по кнопкам и ссылкам на ваших сайтах.",
    },
    {
      label: "Новые регистрации", value: stats?.newRegistrations?.toLocaleString() ?? "—", Icon: UserCirclePlus, color: "from-green-500/15 to-emerald-500/5",
      tooltip: "Пользователи, которые зарегистрировались через форму на вашем сайте за выбранный период.",
    },
    {
      label: "Среднее время на сайте", value: stats ? fmtTime(stats.avgSessionSec) : "—", Icon: Hourglass, color: "from-amber-500/15 to-yellow-500/5",
      tooltip: "Среднее время сессии по всем посетителям в минутах:секундах.",
    },
    {
      label: "Процент отказов", value: stats ? `${stats.bounceRate}%` : "—", Icon: TrendDown, color: "from-red-500/15 to-orange-500/5",
      tooltip: "Процент посетителей, которые покинули сайт после просмотра одной страницы. Чем ниже — тем лучше.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Analytics header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-foreground">Аналитика</h2>
            <p className="text-muted-foreground text-sm mt-0.5">Агрегированные данные по всем вашим сайтам</p>
          </div>
          <div className="flex gap-1 bg-secondary/50 border border-border rounded-xl p-1">
            {PERIOD_OPTIONS.map((p) => (
              <button key={p.value} onClick={() => setPeriod(p.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${period === p.value ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
          {METRIC_CARDS.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`glass rounded-xl p-4 bg-gradient-to-br ${m.color} border border-white/6`}>
              <div className="flex items-center gap-1.5 mb-2">
                <m.Icon size={18} weight="light" className="text-foreground flex-shrink-0" />
                <span className="text-xs text-muted-foreground truncate flex-1">{m.label}</span>
                <InfoTooltip content={m.tooltip} />
              </div>
              <p className="text-2xl font-black text-foreground">{m.value}</p>
            </motion.div>
          ))}
        </div>

        {/* DB state bar */}
        {stats && (
          <div className="glass border border-white/6 rounded-xl p-4 mb-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex items-center gap-2 flex-shrink-0">
              <HardDrives size={20} weight="light" className="text-foreground" />
              <span className="text-sm font-semibold text-foreground">Дамп памяти</span>
              <InfoTooltip content="Отображает использование выделенного пространства для дампа памяти пользователя на вашем тарифе. При превышении лимита новые данные не будут записываться." />
            </div>
            <div className="flex-1">
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span>{stats.dbUsedMb} МБ использовано</span>
                <span>из {stats.dbTotalMb} МБ</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full gradient-purple rounded-full transition-all" style={{ width: `${(stats.dbUsedMb / stats.dbTotalMb) * 100}%` }} />
              </div>
            </div>
            <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full flex-shrink-0">
              ✓ {Math.round(100 - (stats.dbUsedMb / stats.dbTotalMb) * 100)}% свободно
            </span>
          </div>
        )}

        {/* Chart */}
        {stats && (
          <div className="glass border border-white/6 rounded-xl p-5 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-foreground font-bold">Динамика за {PERIOD_OPTIONS.find(p => p.value === period)?.label}</h3>
              <InfoTooltip content="График показывает тренды просмотров, кликов и уникальных посетителей по дням за выбранный период." />
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={stats.chartData} margin={{ top: 5, right: 5, bottom: 0, left: -30 }}>
                <defs>
                  {[["views", "#7C3AED"], ["clicks", "#EC4899"], ["visitors", "#3B82F6"]].map(([k, c]) => (
                    <linearGradient key={k} id={`grad-${k}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={c} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={c} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-card,#0f0f1a)", border: "1px solid var(--color-border,rgba(255,255,255,0.08))", borderRadius: 10, fontSize: 12, color: "var(--color-foreground,#fff)" }} />
                <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8" }} />
                <Area type="monotone" dataKey="views" stroke="#7C3AED" fill="url(#grad-views)" strokeWidth={2} name="Просмотры" />
                <Area type="monotone" dataKey="clicks" stroke="#EC4899" fill="url(#grad-clicks)" strokeWidth={2} name="Клики" />
                <Area type="monotone" dataKey="visitors" stroke="#3B82F6" fill="url(#grad-visitors)" strokeWidth={2} name="Посетители" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Sites header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-black text-foreground">Мои сайты</h2>
            <p className="text-muted-foreground text-sm">{sites.length} сайтов · {sites.filter((s: Site) => s.status === "PUBLISHED").length} опубликованных</p>
          </div>
          <button onClick={handleOpenCreate}
            className={`font-bold px-5 py-2.5 rounded-xl transition shadow-lg flex items-center gap-2 text-sm ${atSiteLimit ? "bg-amber-500/15 text-amber-400 border border-amber-500/25 hover:bg-amber-500/25" : "gradient-purple text-white shadow-purple-500/20 hover:opacity-90"}`}>
            <span className="text-base">+</span> Новый сайт
          </button>
        </div>

        {/* Sites grid */}
        {sitesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="glass rounded-xl h-40 animate-pulse" />)}
          </div>
        ) : sites.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass border border-white/6 rounded-2xl p-16 text-center">
            <div className="flex justify-center mb-4">
              <PaperPlaneRight size={52} weight="light" className="text-foreground" />
            </div>
            <p className="text-foreground font-bold text-xl mb-2">Создайте первый сайт</p>
            <p className="text-muted-foreground">Нажмите «Новый сайт» и начните прямо сейчас</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {sites.map((site: Site, i: number) => {
                const bt = BUSINESS_TYPES.find(b => b.value === site.businessType);
                const BtIcon = bt?.Icon || GlobeSimple;
                return (
                  <motion.div key={site.id}
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.05 }}
                    className="glass border border-white/6 rounded-xl p-5 cursor-pointer hover:border-primary/30 transition-all group"
                    onClick={() => nav(`/builder/${site.id}`)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="gradient-purple w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <BtIcon size={20} weight="light" className="text-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${site.status === "PUBLISHED" ? "bg-green-500/15 text-green-400" : "bg-amber-500/15 text-amber-400"}`}>
                          {site.status === "PUBLISHED" ? "Опубликован" : "Черновик"}
                        </span>
                        <button onClick={(e) => { e.stopPropagation(); if (confirm("Удалить сайт?")) deleteMutation.mutate(site.id); }}
                          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition text-xl leading-none">×</button>
                      </div>
                    </div>
                    <h3 className="text-foreground font-bold mb-1 truncate">{site.name}</h3>
                    {site.subdomain && (
                      <p className="text-xs text-primary/70 font-mono truncate mb-1">{site.subdomain}</p>
                    )}
                    <p className="text-muted-foreground text-xs">{bt?.label}</p>
                    <div className="mt-3 pt-3 border-t border-white/6 flex items-center justify-between">
                      <span className="text-muted-foreground text-xs">{site.blocks?.length ?? 0} блоков</span>
                      <span className="text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition">Открыть →</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Create modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowCreate(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="glass border border-white/8 rounded-2xl p-7 w-full max-w-lg shadow-2xl">
              <h3 className="text-foreground font-black text-2xl mb-1">Новый сайт</h3>
              <p className="text-muted-foreground text-sm mb-6">Выберите тип и введите название</p>
              <form onSubmit={handleCreate} className="space-y-5">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block font-medium">Название сайта</label>
                  <input className="w-full bg-secondary/40 border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                    placeholder="Мой крутой сайт" value={newSite.name} onChange={(e) => setNewSite(n => ({ ...n, name: e.target.value }))} autoFocus />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1 font-medium">
                    Субдомен
                    <InfoTooltip content="Ваш сайт будет доступен по адресу [субдомен].lilluucore.com. Используйте только латиницу, цифры и дефис." />
                  </label>
                  <div className="flex items-center">
                    <input className="flex-1 bg-secondary/40 border border-border border-r-0 rounded-l-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary/50 transition"
                      placeholder="my-site" value={newSite.subdomain} onChange={(e) => setNewSite(n => ({ ...n, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }))} />
                    <span className="bg-secondary/80 border border-border rounded-r-xl px-3 py-3 text-muted-foreground text-sm font-mono">.lilluucore.com</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block font-medium">Тип бизнеса</label>
                  <div className="grid grid-cols-2 gap-2">
                    {BUSINESS_TYPES.map((bt) => (
                      <button key={bt.value} type="button" onClick={() => setNewSite(n => ({ ...n, businessType: bt.value }))}
                        className={`p-3 rounded-xl border text-left transition-all ${newSite.businessType === bt.value ? "border-primary/60 bg-primary/10" : "border-white/8 bg-secondary/30 hover:border-white/15"}`}>
                        <div className="mb-1.5">
                          <bt.Icon size={24} weight="light" className="text-foreground" />
                        </div>
                        <div className="text-foreground text-sm font-semibold">{bt.label}</div>
                        <div className="text-muted-foreground text-xs">{bt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
                {createError && <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5 text-red-400 text-sm">{createError}</div>}
                <div className="flex gap-3 pt-1">
                  <button type="button" onClick={() => setShowCreate(false)} className="flex-1 bg-secondary/60 text-foreground font-medium py-3 rounded-xl hover:bg-secondary transition text-sm">Отмена</button>
                  <button type="submit" disabled={createMutation.isPending} className="flex-1 gradient-purple text-white font-bold py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50 text-sm">
                    {createMutation.isPending ? "Создаю..." : "Создать и открыть →"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upgrade modal */}
      <AnimatePresence>
        {showUpgrade && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowUpgrade(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="glass border border-amber-500/25 rounded-2xl p-7 w-full max-w-md shadow-2xl text-center">
              <div className="flex justify-center mb-4">
                <Crown size={48} weight="light" className="text-foreground" />
              </div>
              <h3 className="text-foreground font-black text-2xl mb-2">Лимит тарифа Free</h3>
              <p className="text-muted-foreground mb-2">
                На тарифе <span className="text-amber-400 font-bold">Free</span> доступен только <span className="text-foreground font-bold">1 сайт</span>.
              </p>
              <p className="text-muted-foreground text-sm mb-6">
                Перейдите на Pro или Business чтобы создавать до 10 и более сайтов.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setShowUpgrade(false)} className="flex-1 border border-white/8 rounded-xl py-3 text-sm text-muted-foreground hover:bg-white/5 transition">
                  Закрыть
                </button>
                <button onClick={() => { setShowUpgrade(false); nav("/pricing"); }}
                  className="flex-1 gradient-purple text-white font-bold py-3 rounded-xl hover:opacity-90 transition shadow-lg">
                  Улучшить тариф →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
