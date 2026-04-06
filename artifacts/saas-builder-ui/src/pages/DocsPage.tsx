import { useState } from "react";
import { useLocation } from "wouter";
import AppHeader from "@/components/AppHeader";
import { ChevronDown, ChevronRight, BookOpen, Zap, Layout, Globe, BarChart2, Shield, CreditCard, Code, HelpCircle } from "lucide-react";

const SECTIONS = [
  {
    id: "start", icon: Zap, label: "Быстрый старт",
    articles: [
      { id: "what-is", title: "Что такое SaaS Builder?" },
      { id: "first-site", title: "Создайте первый сайт за 5 минут" },
      { id: "blocks-intro", title: "Введение в блоки" },
      { id: "publish", title: "Как опубликовать сайт" },
    ]
  },
  {
    id: "builder", icon: Layout, label: "Редактор сайтов",
    articles: [
      { id: "canvas", title: "Холст и рабочая область" },
      { id: "pages", title: "Страницы сайта" },
      { id: "blocks", title: "Типы блоков" },
      { id: "grid", title: "Сетка и колонки" },
      { id: "styles", title: "Стили и шрифты" },
    ]
  },
  {
    id: "domain", icon: Globe, label: "Домены",
    articles: [
      { id: "subdomain", title: "Субдомен .lilluucore.com" },
      { id: "custom-domain", title: "Подключение кастомного домена" },
      { id: "ssl", title: "SSL сертификат" },
    ]
  },
  {
    id: "analytics", icon: BarChart2, label: "Аналитика",
    articles: [
      { id: "metrics", title: "Метрики и показатели" },
      { id: "periods", title: "Периоды отчётности" },
      { id: "export", title: "Экспорт данных" },
    ]
  },
  {
    id: "security", icon: Shield, label: "Безопасность",
    articles: [
      { id: "password", title: "Пароль и доступ" },
      { id: "2fa", title: "Двухфакторная аутентификация" },
      { id: "data", title: "Хранение данных" },
    ]
  },
  {
    id: "billing", icon: CreditCard, label: "Тарифы и оплата",
    articles: [
      { id: "plans", title: "Сравнение тарифов" },
      { id: "payment", title: "Способы оплаты" },
      { id: "cancel", title: "Отмена подписки" },
    ]
  },
];

const CONTENT: Record<string, { title: string; body: React.ReactNode }> = {
  "what-is": {
    title: "Что такое SaaS Builder?",
    body: (
      <div className="space-y-4">
        <p>SaaS Builder — это визуальный конструктор сайтов нового поколения. Создавайте профессиональные сайты без знания программирования с помощью удобного drag-and-drop редактора.</p>
        <h3 className="font-bold text-lg text-foreground">Ключевые возможности</h3>
        <ul className="space-y-2">
          {["Drag & drop редактор с 20+ типами блоков", "Поддержка нескольких страниц в одном сайте", "Grid-сетка для создания колоночных макетов", "Встроенная аналитика (просмотры, клики, посетители)", "Публикация на домене *.lilluucore.com", "Поддержка кастомных доменов (Pro и выше)", "Командный доступ (Business)", "Полная история изменений"].map(f => (
            <li key={f} className="flex items-start gap-2"><span className="text-primary mt-1">✓</span>{f}</li>
          ))}
        </ul>
        <h3 className="font-bold text-lg text-foreground">Для кого подходит?</h3>
        <p>SaaS Builder подходит для предпринимателей, фрилансеров, агентств и корпораций, которым нужно быстро создавать и тестировать лендинги, интернет-магазины, корпоративные сайты и промо-страницы.</p>
      </div>
    )
  },
  "first-site": {
    title: "Создайте первый сайт за 5 минут",
    body: (
      <div className="space-y-4">
        <p>Следуйте этим шагам, чтобы создать и опубликовать свой первый сайт:</p>
        {[
          { n: "1", t: "Зарегистрируйтесь", d: "Перейдите на главную страницу и нажмите «Начать бесплатно». Заполните форму: имя, email, пароль." },
          { n: "2", t: "Создайте новый сайт", d: "На Дашборде нажмите «+ Новый сайт». Введите название, выберите субдомен (например, my-site) и тип бизнеса." },
          { n: "3", t: "Добавляйте блоки", d: "В редакторе нажимайте на блоки в левой панели, чтобы добавлять их на страницу. Попробуйте добавить Hero, Features и CTA." },
          { n: "4", t: "Редактируйте контент", d: "Кликните на блок, чтобы выделить его. Справа появится панель редактирования с полями заголовка, текста и кнопок." },
          { n: "5", t: "Опубликуйте", d: "Когда сайт готов, нажмите кнопку «Опубликовать» в верхней панели. Сайт станет доступен по адресу your-site.lilluucore.com" },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
      </div>
    )
  },
  "blocks-intro": {
    title: "Введение в блоки",
    body: (
      <div className="space-y-4">
        <p>Блок — это основная единица содержимого вашего сайта. Каждый блок выполняет определённую функцию.</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { t: "Hero", d: "Главный экран с заголовком и CTA кнопкой" },
            { t: "Features", d: "Список преимуществ или возможностей" },
            { t: "Pricing", d: "Таблица тарифов и цен" },
            { t: "Testimonials", d: "Отзывы клиентов" },
            { t: "Gallery", d: "Фотогалерея" },
            { t: "Video", d: "Встроенное видео" },
            { t: "Stats", d: "Статистика и цифры" },
            { t: "FAQ", d: "Вопросы и ответы" },
            { t: "Team", d: "Команда проекта" },
            { t: "CTA", d: "Призыв к действию" },
          ].map(b => (
            <div key={b.t} className="glass border border-border rounded-xl p-3">
              <p className="text-foreground font-semibold text-sm">{b.t}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
  "grid": {
    title: "Сетка и колонки",
    body: (
      <div className="space-y-4">
        <p>SaaS Builder поддерживает многоколоночный макет. Вы можете размещать блоки в одну строку, создавая сетку из 2, 3 или 4 колонок.</p>
        <h3 className="font-bold text-foreground">Как создать строку с колонками</h3>
        <ol className="space-y-2 list-decimal list-inside text-muted-foreground">
          <li>Добавьте первый блок в редакторе</li>
          <li>Выделите его (нажав на него)</li>
          <li>В правой панели нажмите «+ Добавить колонку» — появится новый блок в той же строке</li>
          <li>Настройте ширину каждого блока: 25%, 33%, 50%, 66%, 75% или 100%</li>
        </ol>
        <div className="bg-secondary/40 rounded-xl p-4 border border-border">
          <p className="text-foreground font-semibold text-sm mb-2">Пример: 3-колоночный макет</p>
          <div className="flex gap-2">
            <div className="flex-1 bg-primary/10 border border-primary/20 rounded-lg p-2 text-center text-xs text-primary">33%</div>
            <div className="flex-1 bg-primary/10 border border-primary/20 rounded-lg p-2 text-center text-xs text-primary">33%</div>
            <div className="flex-1 bg-primary/10 border border-primary/20 rounded-lg p-2 text-center text-xs text-primary">33%</div>
          </div>
        </div>
      </div>
    )
  },
  "pages": {
    title: "Страницы сайта",
    body: (
      <div className="space-y-4">
        <p>Каждый сайт может содержать несколько страниц. По умолчанию создаётся страница «Главная».</p>
        <h3 className="font-bold text-foreground">Управление страницами</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex gap-2"><span className="text-primary">→</span> В редакторе откройте панель «Страницы» (иконка в левом меню)</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Нажмите «+ Страница» для добавления новой</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Дважды кликните на название для переименования</li>
          <li className="flex gap-2"><span className="text-primary">→</span> Задайте slug (URL путь): /about, /contacts и т.д.</li>
        </ul>
        <p>Лимит страниц: Free — 3 страницы, Pro — 20 страниц, Business — без ограничений.</p>
      </div>
    )
  },
  "subdomain": {
    title: "Субдомен .lilluucore.com",
    body: (
      <div className="space-y-4">
        <p>Каждый сайт получает уникальный адрес в формате <code className="bg-secondary px-2 py-0.5 rounded text-primary font-mono text-sm">your-site.lilluucore.com</code></p>
        <p>Субдомен задаётся при создании сайта и не может быть изменён после публикации.</p>
        <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-4">
          <p className="text-amber-400 font-semibold text-sm">Правила выбора субдомена</p>
          <ul className="text-muted-foreground text-sm mt-2 space-y-1">
            <li>• Только латинские буквы, цифры и дефис</li>
            <li>• От 3 до 32 символов</li>
            <li>• Не может начинаться или заканчиваться дефисом</li>
            <li>• Должен быть уникальным в системе</li>
          </ul>
        </div>
      </div>
    )
  },
  "plans": {
    title: "Сравнение тарифов",
    body: (
      <div className="space-y-4">
        <p>SaaS Builder предлагает три тарифных плана для разных потребностей.</p>
        <div className="space-y-3">
          {[
            { name: "Free — $0/мес", features: ["1 сайт", "3 страницы на сайт", "5 блоков на страницу", "Домен *.lilluucore.com", "Аналитика за 7 дней", "Email поддержка", "500 МБ хранилище"] },
            { name: "Pro — $19/мес", features: ["10 сайтов", "20 страниц на сайт", "Неограниченно блоков", "Кастомный домен", "Аналитика за 90 дней", "Приоритетная поддержка", "10 ГБ хранилище", "Загрузка изображений", "Экспорт данных"] },
            { name: "Business — $49/мес", features: ["Неограниченно сайтов", "Неограниченно страниц", "Неограниченно блоков", "Кастомный домен + SSL", "Аналитика за 1 год", "Выделенная поддержка 24/7", "100 ГБ хранилище", "API доступ", "White Label", "До 5 участников команды"] },
          ].map(plan => (
            <div key={plan.name} className="glass border border-border rounded-xl p-4">
              <p className="text-foreground font-bold mb-2">{plan.name}</p>
              <div className="grid grid-cols-2 gap-1">
                {plan.features.map(f => <p key={f} className="text-muted-foreground text-xs">✓ {f}</p>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  "metrics": {
    title: "Метрики и показатели",
    body: (
      <div className="space-y-4">
        <p>Раздел Аналитика на Дашборде показывает ключевые метрики эффективности ваших сайтов.</p>
        {[
          { t: "Просмотры", d: "Общее количество загрузок страниц. Один пользователь может создать несколько просмотров за сессию." },
          { t: "Уникальные посетители", d: "Количество отдельных пользователей, определяемых по IP-адресу и параметрам браузера." },
          { t: "Клики", d: "Количество кликов по кнопкам и интерактивным элементам на ваших страницах." },
          { t: "Новые регистрации", d: "Пользователи, заполнившие форму регистрации на вашем сайте за выбранный период." },
          { t: "Среднее время на сайте", d: "Среднее время, которое посетитель проводит на сайте в минутах и секундах." },
          { t: "Процент отказов", d: "Доля посетителей, покинувших сайт после просмотра одной страницы. Чем ниже — тем лучше." },
        ].map(m => (
          <div key={m.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{m.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{m.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "2fa": {
    title: "Двухфакторная аутентификация",
    body: (
      <div className="space-y-4">
        <p>2FA добавляет дополнительный уровень защиты вашего аккаунта. При каждом входе вам потребуется вводить одноразовый код.</p>
        <h3 className="font-bold text-foreground">Как включить 2FA</h3>
        <ol className="space-y-2 list-decimal list-inside text-muted-foreground">
          <li>Перейдите в Профиль → Двухфакторная</li>
          <li>Нажмите «Отправить код»</li>
          <li>Введите 6-значный код, полученный на email</li>
          <li>2FA активирована</li>
        </ol>
        <div className="bg-green-500/8 border border-green-500/20 rounded-xl p-4 text-sm text-muted-foreground">
          <p className="text-green-400 font-semibold mb-1">Рекомендация</p>
          Включите 2FA, если у вас есть сайты с активной аудиторией. Это защитит их от несанкционированного доступа.
        </div>
      </div>
    )
  },
};

const DEFAULT_CONTENT = {
  title: "Документация",
  body: <p className="text-muted-foreground">Выберите раздел в левой панели.</p>
};

export default function DocsPage() {
  const [, nav] = useLocation();
  const [openSection, setOpenSection] = useState("start");
  const [activeArticle, setActiveArticle] = useState("what-is");

  const content = CONTENT[activeArticle] || DEFAULT_CONTENT;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <div className="max-w-6xl mx-auto px-6 py-10 flex gap-8">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">Разделы</p>
          <div className="space-y-1">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              const isOpen = openSection === section.id;
              return (
                <div key={section.id}>
                  <button
                    onClick={() => setOpenSection(isOpen ? "" : section.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${isOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}
                  >
                    <Icon size={15} />
                    <span className="flex-1 text-left">{section.label}</span>
                    {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </button>
                  {isOpen && (
                    <div className="pl-6 mt-0.5 space-y-0.5">
                      {section.articles.map(a => (
                        <button key={a.id} onClick={() => setActiveArticle(a.id)}
                          className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-all ${activeArticle === a.id ? "text-primary bg-primary/10 font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                          {a.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="glass border border-white/8 rounded-2xl p-8">
            <h1 className="text-2xl font-black text-foreground mb-6">{content.title}</h1>
            <div className="text-muted-foreground leading-relaxed space-y-3">
              {content.body}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
