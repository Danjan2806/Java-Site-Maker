import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { sitesApi, type Site } from "@/lib/api";
import { useAuthStore } from "@/lib/store";

const BUSINESS_TYPES = [
  { value: "LANDING", label: "Лендинг", icon: "🚀", desc: "Продающая страница" },
  { value: "ECOMMERCE", label: "Интернет-магазин", icon: "🛒", desc: "Продажа товаров" },
  { value: "MUSIC_LABEL", label: "Музыкальный лейбл", icon: "🎵", desc: "Для артистов" },
  { value: "FITNESS", label: "Фитнес", icon: "💪", desc: "Спорт и здоровье" },
];

const MOCK_CHART = Array.from({ length: 7 }, (_, i) => ({
  date: ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"][i],
  views: Math.floor(Math.random() * 400) + 100,
}));

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const [, navigate] = useLocation();
  const [showCreate, setShowCreate] = useState(false);
  const [newSite, setNewSite] = useState({ name: "", businessType: "LANDING" });
  const [createError, setCreateError] = useState("");
  const qc = useQueryClient();

  const { data: sites = [], isLoading } = useQuery({
    queryKey: ["sites"],
    queryFn: sitesApi.list,
  });

  const createMutation = useMutation({
    mutationFn: sitesApi.create,
    onSuccess: (site) => {
      qc.invalidateQueries({ queryKey: ["sites"] });
      setShowCreate(false);
      navigate(`/builder/${site.id}`);
    },
    onError: (e: any) => setCreateError(e.response?.data?.message || "Ошибка создания"),
  });

  const deleteMutation = useMutation({
    mutationFn: sitesApi.delete,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sites"] }),
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSite.name.trim()) { setCreateError("Введите название сайта"); return; }
    setCreateError("");
    createMutation.mutate(newSite);
  };

  const stats = {
    total: sites.length,
    published: sites.filter((s) => s.status === "PUBLISHED").length,
    drafts: sites.filter((s) => s.status === "DRAFT").length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 z-50 glass">
        <div className="flex items-center gap-3">
          <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm">S</div>
          <span className="text-white font-semibold">SaaS Builder</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground text-sm">{user?.firstName} {user?.lastName}</span>
          <button
            onClick={() => { logout(); navigate("/auth"); }}
            className="text-muted-foreground hover:text-foreground text-sm transition px-3 py-1.5 rounded-lg hover:bg-secondary"
          >
            Выйти
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Всего сайтов", value: stats.total, color: "from-purple-500/20 to-indigo-500/10" },
            { label: "Опубликованных", value: stats.published, color: "from-green-500/20 to-emerald-500/10" },
            { label: "Черновиков", value: stats.drafts, color: "from-amber-500/20 to-yellow-500/10" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className={`glass rounded-xl p-5 bg-gradient-to-br ${stat.color}`}
            >
              <p className="text-muted-foreground text-sm">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="glass rounded-xl p-5 mb-8">
          <h3 className="text-foreground font-semibold mb-4">Активность за неделю</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={MOCK_CHART}>
              <defs>
                <linearGradient id="purple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Area type="monotone" dataKey="views" stroke="#7C3AED" fill="url(#purple)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sites header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-foreground font-bold text-xl">Мои сайты</h2>
          <button
            onClick={() => { setShowCreate(true); setCreateError(""); setNewSite({ name: "", businessType: "LANDING" }); }}
            className="gradient-purple text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-lg flex items-center gap-2"
          >
            <span className="text-base">+</span> Новый сайт
          </button>
        </div>

        {/* Sites grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3].map((i) => (
              <div key={i} className="glass rounded-xl p-5 h-40 animate-pulse" />
            ))}
          </div>
        ) : sites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-xl p-16 text-center"
          >
            <div className="text-5xl mb-4">🚀</div>
            <p className="text-foreground font-semibold text-lg mb-2">Создайте первый сайт</p>
            <p className="text-muted-foreground text-sm">Нажмите «Новый сайт» и начните прямо сейчас</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {sites.map((site, i) => (
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl p-5 cursor-pointer hover:border-primary/30 transition-all group relative"
                  onClick={() => navigate(`/builder/${site.id}`)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="gradient-purple w-10 h-10 rounded-lg flex items-center justify-center text-xl">
                      {BUSINESS_TYPES.find((b) => b.value === site.businessType)?.icon || "🌐"}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        site.status === "PUBLISHED"
                          ? "bg-green-500/15 text-green-400"
                          : "bg-amber-500/15 text-amber-400"
                      }`}>
                        {site.status === "PUBLISHED" ? "Опубликован" : "Черновик"}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); if (confirm("Удалить сайт?")) deleteMutation.mutate(site.id); }}
                        className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition text-lg leading-none p-1"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <h3 className="text-foreground font-semibold mb-1 truncate">{site.name}</h3>
                  <p className="text-muted-foreground text-xs">{site.businessType}</p>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <span className="text-muted-foreground text-xs">{site.blocks.length} блоков</span>
                    <span className="text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition">
                      Открыть →
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Create modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowCreate(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass rounded-2xl p-6 w-full max-w-lg glow"
            >
              <h3 className="text-foreground font-bold text-xl mb-5">Новый сайт</h3>
              <form onSubmit={handleCreate} className="space-y-5">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Название сайта</label>
                  <input
                    className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition"
                    placeholder="Мой крутой сайт"
                    value={newSite.name}
                    onChange={(e) => setNewSite((n) => ({ ...n, name: e.target.value }))}
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">Тип бизнеса</label>
                  <div className="grid grid-cols-2 gap-2">
                    {BUSINESS_TYPES.map((bt) => (
                      <button
                        key={bt.value}
                        type="button"
                        onClick={() => setNewSite((n) => ({ ...n, businessType: bt.value }))}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          newSite.businessType === bt.value
                            ? "border-primary/60 bg-primary/10 shadow-md shadow-primary/10"
                            : "border-border bg-secondary/30 hover:border-border/60"
                        }`}
                      >
                        <div className="text-2xl mb-1">{bt.icon}</div>
                        <div className="text-foreground text-sm font-medium">{bt.label}</div>
                        <div className="text-muted-foreground text-xs mt-0.5">{bt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
                {createError && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-red-400 text-sm">
                    {createError}
                  </div>
                )}
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowCreate(false)}
                    className="flex-1 bg-secondary text-foreground font-medium py-2.5 rounded-lg hover:bg-secondary/70 transition">
                    Отмена
                  </button>
                  <button type="submit" disabled={createMutation.isPending}
                    className="flex-1 gradient-purple text-white font-semibold py-2.5 rounded-lg hover:opacity-90 transition disabled:opacity-50">
                    {createMutation.isPending ? "Создаю..." : "Создать и открыть"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
