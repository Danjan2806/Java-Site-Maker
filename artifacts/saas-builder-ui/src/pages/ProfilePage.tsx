import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/lib/store";

const PLAN_DETAILS: Record<string, { label: string; color: string; sites: string; storage: string; analytics: string; support: string }> = {
  free: { label: "Free", color: "text-gray-400", sites: "1 сайт", storage: "500 МБ", analytics: "7 дней", support: "Email" },
  pro: { label: "Pro", color: "text-purple-400", sites: "10 сайтов", storage: "10 ГБ", analytics: "90 дней", support: "Приоритет" },
  business: { label: "Business", color: "text-amber-400", sites: "Безлимит", storage: "100 ГБ", analytics: "1 год", support: "24/7 выделенный" },
};

export default function ProfilePage() {
  const { user, theme, setTheme } = useAuthStore();
  const [, nav] = useLocation();
  const qc = useQueryClient();
  const [saved, setSaved] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportMsg, setSupportMsg] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  const { data: settings, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: authApi.getSettings,
  });

  const [localTheme, setLocalTheme] = useState(settings?.theme || "dark");
  const [localNotif, setLocalNotif] = useState(settings?.notifications ?? true);

  useEffect(() => {
    if (settings) {
      setLocalTheme(settings.theme);
      setLocalNotif(settings.notifications);
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: () => authApi.updateSettings({ theme: localTheme, notifications: localNotif }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["settings"] });
      setTheme(localTheme as "dark" | "light");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
  });

  const plan = PLAN_DETAILS[user?.plan || "free"];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader app />
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black text-white mb-1">Личный кабинет</h1>
          <p className="text-muted-foreground">Управляйте аккаунтом, тарифом и настройками</p>
        </motion.div>

        {/* Profile card */}
        <div className="glass border border-white/8 rounded-2xl p-6 flex items-center gap-5">
          <div className="w-16 h-16 gradient-purple rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-purple-500/25">
            {user?.firstName?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-white font-bold text-xl">{user?.firstName} {user?.lastName}</h2>
            <p className="text-muted-foreground text-sm">{user?.email}</p>
          </div>
          <span className={`font-bold text-sm px-3 py-1.5 rounded-full bg-white/5 ${plan.color}`}>
            {plan.label}
          </span>
        </div>

        {/* Plan info */}
        <div className="glass border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-bold text-lg">Текущий тариф</h3>
            <button onClick={() => nav("/pricing")} className="text-primary text-sm hover:text-primary/80 transition font-medium">
              Сменить тариф →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Тариф", value: plan.label, color: plan.color },
              { label: "Сайты", value: plan.sites },
              { label: "Хранилище", value: plan.storage },
              { label: "Аналитика", value: plan.analytics },
            ].map((item) => (
              <div key={item.label} className="bg-secondary/40 rounded-xl p-3">
                <p className="text-muted-foreground text-xs mb-1">{item.label}</p>
                <p className={`font-bold ${item.color || "text-foreground"}`}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* DB state */}
        <div className="glass border border-white/8 rounded-2xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">Состояние базы данных</h3>
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Использовано</span>
              <span className="text-foreground font-medium">18 МБ <span className="text-muted-foreground">/ 500 МБ</span></span>
            </div>
            <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full gradient-purple rounded-full" style={{ width: "3.6%" }} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: "Таблицы", value: "5" },
              { label: "Бэкап", value: "Сегодня" },
              { label: "Статус", value: "✓ Активна" },
            ].map((item) => (
              <div key={item.label} className="bg-secondary/40 rounded-xl p-3 text-center">
                <p className="text-muted-foreground text-xs mb-1">{item.label}</p>
                <p className="text-foreground font-semibold text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Appearance */}
        <div className="glass border border-white/8 rounded-2xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">Внешний вид</h3>
          <div className="space-y-4">
            <div>
              <p className="text-muted-foreground text-sm mb-3">Тема интерфейса</p>
              <div className="flex gap-3">
                {(["dark", "light"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setLocalTheme(t)}
                    className={`flex-1 py-3 rounded-xl border text-sm font-medium transition ${
                      localTheme === t ? "border-primary/60 bg-primary/10 text-primary" : "border-white/8 bg-secondary/30 text-muted-foreground hover:bg-white/5"
                    }`}
                  >
                    {t === "dark" ? "🌙 Тёмная" : "☀️ Светлая"}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground font-medium text-sm">Email-уведомления</p>
                <p className="text-muted-foreground text-xs mt-0.5">Сообщения о публикациях и обновлениях</p>
              </div>
              <button
                onClick={() => setLocalNotif(!localNotif)}
                className={`relative w-12 h-6 rounded-full transition-colors ${localNotif ? "bg-primary" : "bg-secondary"}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${localNotif ? "left-7" : "left-1"}`} />
              </button>
            </div>
          </div>
          <button
            onClick={() => saveMutation.mutate()}
            disabled={saveMutation.isPending}
            className="mt-5 w-full gradient-purple text-white font-semibold py-2.5 rounded-xl hover:opacity-90 transition disabled:opacity-50"
          >
            {saved ? "✓ Сохранено!" : saveMutation.isPending ? "Сохраняю..." : "Сохранить настройки"}
          </button>
        </div>

        {/* Support */}
        <div className="glass border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-bold text-lg">Служба поддержки</h3>
              <p className="text-muted-foreground text-sm mt-0.5">Ваш тариф: <span className="text-foreground">{plan.support}</span></p>
            </div>
            <button
              onClick={() => setSupportOpen(!supportOpen)}
              className="gradient-purple text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition"
            >
              Написать
            </button>
          </div>
          {supportOpen && !supportSent && (
            <div className="mt-4 space-y-3">
              <textarea
                className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary/50 transition resize-none"
                rows={4}
                placeholder="Опишите вашу проблему или вопрос..."
                value={supportMsg}
                onChange={(e) => setSupportMsg(e.target.value)}
              />
              <button
                onClick={() => { setSupportSent(true); setSupportOpen(false); }}
                disabled={!supportMsg.trim()}
                className="w-full py-2.5 gradient-purple text-white font-semibold rounded-xl hover:opacity-90 transition disabled:opacity-40"
              >
                Отправить
              </button>
            </div>
          )}
          {supportSent && (
            <div className="mt-4 bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-green-400 text-sm">
              ✓ Обращение отправлено! Ответим в течение {user?.plan === "business" ? "1 часа" : "24 часов"}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
