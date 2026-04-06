import { useLocation } from "wouter";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import { useState } from "react";

const PLANS = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    desc: "Для старта и пробы",
    badge: null,
    color: "border-white/10",
    features: [
      "1 сайт",
      "5 блоков на сайт",
      "Домен *.lilluucore.com",
      "Базовая аналитика (7 дней)",
      "Поддержка по email",
      "500 МБ хранилища",
    ],
    disabled: ["Кастомный домен", "Приоритетная поддержка", "API доступ", "White Label"],
  },
  {
    name: "Pro",
    price: { monthly: 19, yearly: 15 },
    desc: "Для фрилансеров и малого бизнеса",
    badge: "Популярный",
    color: "border-primary/50",
    features: [
      "10 сайтов",
      "Неограниченно блоков",
      "Домен *.lilluucore.com",
      "Полная аналитика (90 дней)",
      "Приоритетная поддержка",
      "10 ГБ хранилища",
      "Загрузка изображений",
      "Экспорт данных",
    ],
    disabled: ["API доступ", "White Label"],
  },
  {
    name: "Business",
    price: { monthly: 49, yearly: 39 },
    desc: "Для агентств и команд",
    badge: null,
    color: "border-white/10",
    features: [
      "Неограниченно сайтов",
      "Неограниченно блоков",
      "Кастомный домен",
      "Полная аналитика (1 год)",
      "Выделенная поддержка 24/7",
      "100 ГБ хранилища",
      "Загрузка изображений и видео",
      "API доступ",
      "White Label",
      "Командный доступ (до 5 чел.)",
    ],
    disabled: [],
  },
];

const FAQ = [
  { q: "Могу ли я сменить тариф?", a: "Да, в любой момент из личного кабинета." },
  { q: "Есть ли пробный период для платных тарифов?", a: "Да, 14 дней без ограничений и без карты." },
  { q: "Что будет с сайтами, если я отменю подписку?", a: "Они останутся доступны в режиме Free до 1 сайта." },
  { q: "Безопасны ли мои данные?", a: "Да. PostgreSQL с шифрованием, бэкапы каждые 24 часа." },
  { q: "Можно ли привязать свой домен?", a: "Да, на тарифах Pro и Business." },
];

export default function PricingPage() {
  const [, nav] = useLocation();
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black mb-4">
            Простые тарифы,<br />
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">без сюрпризов</span>
          </motion.h1>
          <p className="text-muted-foreground text-lg mb-8">Начните бесплатно, масштабируйтесь по мере роста</p>
          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-secondary/50 border border-border rounded-xl p-1.5">
            <button onClick={() => setYearly(false)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${!yearly ? "bg-primary text-white shadow-sm" : "text-muted-foreground"}`}>Ежемесячно</button>
            <button onClick={() => setYearly(true)} className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2 ${yearly ? "bg-primary text-white shadow-sm" : "text-muted-foreground"}`}>
              Ежегодно
              <span className="bg-green-500/20 text-green-400 text-xs px-1.5 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`relative glass rounded-2xl p-7 border ${plan.color} ${plan.badge ? "shadow-xl shadow-primary/10" : ""}`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="gradient-purple text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}
              <div className="mb-5">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.desc}</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-black text-white">${yearly ? plan.price.yearly : plan.price.monthly}</span>
                <span className="text-muted-foreground text-sm ml-1">/мес</span>
                {yearly && plan.price.monthly > 0 && (
                  <p className="text-green-400 text-xs mt-1">Экономия ${(plan.price.monthly - plan.price.yearly) * 12}/год</p>
                )}
              </div>
              <button
                onClick={() => nav("/auth")}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition mb-6 ${
                  plan.badge
                    ? "gradient-purple text-white hover:opacity-90 shadow-lg"
                    : "border border-white/12 hover:bg-white/5 text-foreground"
                }`}
              >
                {plan.price.monthly === 0 ? "Начать бесплатно" : "Попробовать 14 дней"}
              </button>
              <div className="space-y-2.5">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <span className="text-green-400 text-sm flex-shrink-0 mt-0.5">✓</span>
                    <span className="text-foreground text-sm">{f}</span>
                  </div>
                ))}
                {plan.disabled.map((f) => (
                  <div key={f} className="flex items-start gap-2 opacity-35">
                    <span className="text-sm flex-shrink-0 mt-0.5">✕</span>
                    <span className="text-muted-foreground text-sm line-through">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">Часто задаваемые вопросы</h2>
          <div className="space-y-2">
            {FAQ.map((item, i) => (
              <div key={i} className="glass border border-white/6 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-medium text-foreground hover:bg-white/3 transition"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {item.q}
                  <span className={`text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`}>▼</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-muted-foreground text-sm border-t border-white/6 pt-3">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
