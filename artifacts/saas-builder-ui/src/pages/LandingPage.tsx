import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import {
  ArrowsOutCardinal, SquaresFour, Browser, ChartLineUp,
  RocketLaunch, ShieldStar,
  ChatCenteredDots, EnvelopeOpen, PhoneCall,
} from "@phosphor-icons/react";

const FEATURES = [
  {
    Icon: ArrowsOutCardinal,
    title: "Drag & Drop редактор",
    desc: "Перетаскивайте блоки в любом направлении, меняйте порядок и ширину прямо на холсте без единой строки кода.",
  },
  {
    Icon: SquaresFour,
    title: "22+ готовых блока",
    desc: "Hero, Pricing, Gallery, FAQ, Team, Stats, Video, Map, ZERO_BLOCK и другие — уже готовые компоненты для любого сайта.",
  },
  {
    Icon: Browser,
    title: "Ваш домен .lilluucore.com",
    desc: "Каждый сайт получает уникальную ссылку вида mysite.lilluucore.com с SSL прямо при публикации.",
  },
  {
    Icon: ChartLineUp,
    title: "Подробная аналитика",
    desc: "Просмотры, клики, уникальные посетители, время на сайте и процент отказов — всё в одном дашборде с графиками.",
  },
  {
    Icon: RocketLaunch,
    title: "Мгновенный деплой",
    desc: "Публикуйте сайт одной кнопкой — без хостингов, серверов и настроек. Сайт сразу доступен в сети.",
  },
  {
    Icon: ShieldStar,
    title: "Безопасность и бэкапы",
    desc: "Данные каждого сайта изолированы, ZERO_BLOCK защищён sandbox-iframe. PostgreSQL с ежедневными бэкапами.",
  },
];

const STEPS = [
  { n: "01", title: "Создайте аккаунт", desc: "Регистрация занимает 30 секунд. Бесплатно." },
  { n: "02", title: "Выберите тип сайта", desc: "Лендинг, магазин, музыкальный лейбл или фитнес-клуб." },
  { n: "03", title: "Добавляйте блоки", desc: "Перетаскивайте нужные блоки на холст, редактируйте контент." },
  { n: "04", title: "Публикуйте", desc: "Нажмите «Опубликовать» — сайт сразу доступен по вашей ссылке." },
];

const STATS_ROW = [
  { value: "10,000+", label: "Активных сайтов" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.8★", label: "Рейтинг" },
  { value: "<1s", label: "Время загрузки" },
];

export default function LandingPage() {
  const [, nav] = useLocation();
  const [showSupport, setShowSupport] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <AppHeader />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm text-primary font-medium mb-8">
              🚀 Новое: поддержка Image Upload в блоках
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.05]"
          >
            Создавайте сайты<br />
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">без кода</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            lilluucore — визуальный конструктор с drag&drop редактором, готовыми блоками и встроенной аналитикой. Опубликуйте сайт за 5 минут.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button onClick={() => nav("/auth")}
              className="gradient-purple text-white font-bold px-8 py-4 rounded-2xl text-lg hover:opacity-90 transition shadow-xl shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98]">
              Начать бесплатно →
            </button>
            <button onClick={() => nav("/pricing")}
              className="border border-white/12 bg-white/5 text-foreground font-semibold px-8 py-4 rounded-2xl text-lg hover:bg-white/10 transition">
              Посмотреть тарифы
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats row */}
      <section className="border-y border-white/6 bg-white/2">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS_ROW.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center">
              <p className="text-3xl font-black text-white">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black mb-4">Всё, что нужно для запуска</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Профессиональные инструменты, собранные в одном конструкторе</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-6 hover:border-primary/25 border border-white/6 transition-all group">
              <div className="mb-4 group-hover:scale-110 transition-transform inline-block">
                <Icon size={40} weight="light" className="text-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white/2 border-y border-white/6 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black mb-4">Как это работает</h2>
            <p className="text-muted-foreground text-lg">Четыре шага до готового сайта</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div key={s.n}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="text-5xl font-black text-primary/20 mb-3">{s.n}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Готовы создать свой сайт?</h2>
          <p className="text-muted-foreground text-xl mb-10">Начните бесплатно. Без кредитной карты.</p>
          <button onClick={() => nav("/auth")}
            className="gradient-purple text-white font-bold px-10 py-5 rounded-2xl text-xl hover:opacity-90 transition shadow-2xl shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98]">
            Создать сайт бесплатно
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="gradient-purple w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs">L</div>
            <span className="text-foreground font-semibold">lilluucore</span>
            <span className="text-muted-foreground text-sm">© 2025</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <button onClick={() => nav("/pricing")} className="hover:text-foreground transition">Тарифы</button>
            <button onClick={() => nav("/docs")} className="hover:text-foreground transition">Документация</button>
            <button onClick={() => setShowSupport(true)} className="hover:text-foreground transition">Поддержка</button>
            <button onClick={() => nav("/privacy")} className="hover:text-foreground transition">Конфиденциальность</button>
          </div>
        </div>
      </footer>

      {/* Support modal */}
      <AnimatePresence>
        {showSupport && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowSupport(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="glass border border-white/10 rounded-2xl p-8 w-full max-w-sm shadow-2xl text-center">
              <div className="flex justify-center mb-4">
                <ChatCenteredDots size={52} weight="light" className="text-foreground" />
              </div>
              <h3 className="text-foreground font-black text-2xl mb-2">Поддержка</h3>
              <p className="text-muted-foreground text-sm mb-6">Свяжитесь с нами удобным способом — ответим в течение нескольких часов</p>
              <div className="space-y-3 text-left">
                <a href="mailto:support@lilluucore.com"
                  className="flex items-center gap-3 glass border border-border rounded-xl px-4 py-3 hover:border-primary/40 transition group">
                  <EnvelopeOpen size={28} weight="light" className="text-foreground flex-shrink-0" />
                  <div>
                    <p className="text-foreground font-semibold text-sm group-hover:text-primary transition">support@lilluucore.com</p>
                    <p className="text-muted-foreground text-xs">Email поддержка</p>
                  </div>
                </a>
                <a href="tel:+79527771488"
                  className="flex items-center gap-3 glass border border-border rounded-xl px-4 py-3 hover:border-primary/40 transition group">
                  <PhoneCall size={28} weight="light" className="text-foreground flex-shrink-0" />
                  <div>
                    <p className="text-foreground font-semibold text-sm group-hover:text-primary transition">+7 952 777-14-88</p>
                    <p className="text-muted-foreground text-xs">Звонки Пн–Пт, 9:00–18:00</p>
                  </div>
                </a>
              </div>
              <button onClick={() => setShowSupport(false)}
                className="mt-6 w-full gradient-purple text-white font-semibold py-2.5 rounded-xl hover:opacity-90 transition">
                Закрыть
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
