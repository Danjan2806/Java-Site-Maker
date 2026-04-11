import { useState } from "react";
import { useLocation } from "wouter";
import AppHeader from "@/components/AppHeader";
import { ChevronDown, ChevronRight, BookOpen, Zap, Layout, Globe, BarChart2, Shield, CreditCard, Code, HelpCircle } from "@/lib/icons";

const SECTIONS = [
  {
    id: "start", icon: Zap, label: "Быстрый старт",
    articles: [
      { id: "what-is", title: "Что такое lilluucore?" },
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
    id: "security", icon: Shield, label: "Безопасность и модерация",
    articles: [
      { id: "password", title: "Пароль и доступ" },
      { id: "2fa", title: "Двухфакторная аутентификация" },
      { id: "data", title: "Хранение данных (Дамп памяти)" },
      { id: "moderation", title: "Модерация контента" },
      { id: "notifications", title: "Система уведомлений" },
      { id: "preview", title: "Предпросмотр сайта" },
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
    title: "Что такое lilluucore?",
    body: (
      <div className="space-y-4">
        <p>lilluucore — это визуальный конструктор сайтов нового поколения. Создавайте профессиональные сайты без знания программирования с помощью удобного drag-and-drop редактора.</p>
        <h3 className="font-bold text-lg text-foreground">Ключевые возможности</h3>
        <ul className="space-y-2">
          {["Drag & drop редактор с 20+ типами блоков", "Поддержка нескольких страниц в одном сайте", "Grid-сетка для создания колоночных макетов", "Встроенная аналитика (просмотры, клики, посетители)", "Публикация на домене *.lilluucore.com", "Поддержка кастомных доменов (Pro и выше)", "Командный доступ (Business)", "Полная история изменений"].map(f => (
            <li key={f} className="flex items-start gap-2"><span className="text-primary mt-1">✓</span>{f}</li>
          ))}
        </ul>
        <h3 className="font-bold text-lg text-foreground">Для кого подходит?</h3>
        <p>lilluucore подходит для предпринимателей, фрилансеров, агентств и корпораций, которым нужно быстро создавать и тестировать лендинги, интернет-магазины, корпоративные сайты и промо-страницы.</p>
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
        <p>lilluucore поддерживает многоколоночный макет. Вы можете размещать блоки в одну строку, создавая сетку из 2, 3 или 4 колонок.</p>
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
        <p>lilluucore предлагает три тарифных плана для разных потребностей.</p>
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
  "publish": {
    title: "Как опубликовать сайт",
    body: (
      <div className="space-y-4">
        <p>Публикация сайта делает его доступным в интернете по вашему субдомену. Это займёт не более 30 секунд.</p>
        <h3 className="font-bold text-foreground">Шаги публикации</h3>
        {[
          { n: "1", t: "Откройте редактор", d: "Перейдите в нужный сайт с Дашборда." },
          { n: "2", t: "Нажмите «Опубликовать»", d: "Кнопка находится в верхней панели редактора справа. Нажмите её." },
          { n: "3", t: "Подтвердите публикацию", d: "В появившемся диалоге нажмите «Опубликовать сейчас»." },
          { n: "4", t: "Откройте сайт", d: "После публикации появится ссылка вида your-site.lilluucore.com — нажмите на неё, чтобы открыть сайт." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
        <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-4">
          <p className="text-amber-400 font-semibold text-sm">Важно</p>
          <p className="text-muted-foreground text-sm mt-1">Повторно нажмите «Опубликовать» после каждого изменения, чтобы обновить живую версию сайта.</p>
        </div>
      </div>
    )
  },
  "canvas": {
    title: "Холст и рабочая область",
    body: (
      <div className="space-y-4">
        <p>Редактор lilluucore состоит из трёх зон: левая панель, холст и правая панель настроек.</p>
        {[
          { t: "Левая панель", d: "Содержит список доступных блоков, сгруппированных по категориям. Нажмите на блок, чтобы добавить его на страницу." },
          { t: "Холст", d: "Центральная рабочая область. Здесь отображается ваш сайт. Нажмите на любой блок, чтобы выделить его и открыть настройки." },
          { t: "Правая панель", d: "Панель настроек выделенного блока. Здесь вы редактируете заголовок, текст, цвета, ссылки, изображения и другие параметры." },
          { t: "Вкладки страниц", d: "В верхней части холста отображаются вкладки страниц сайта. Нажмите «+», чтобы добавить новую страницу." },
          { t: "Просмотр", d: "Кнопки Desktop / Tablet / Mobile в верхней панели позволяют проверить, как сайт выглядит на разных устройствах." },
        ].map(item => (
          <div key={item.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{item.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{item.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "blocks": {
    title: "Типы блоков",
    body: (
      <div className="space-y-4">
        <p>В lilluucore доступно более 20 типов блоков, разделённых на категории:</p>
        {[
          { cat: "Основные", items: ["Hero — главный экран с заголовком и кнопкой CTA", "Header Menu — навигационное меню сайта", "Footer — подвал с контактами и ссылками"] },
          { cat: "Контент", items: ["Features — список преимуществ (иконки + текст)", "Stats — числовые показатели крупным шрифтом", "Text — произвольный текстовый блок", "Gallery — фотогалерея"] },
          { cat: "Маркетинг", items: ["Testimonials — отзывы клиентов", "FAQ — часто задаваемые вопросы", "CTA — призыв к действию с кнопкой", "Pricing — таблица тарифов"] },
          { cat: "Команда", items: ["Team — карточки участников команды", "Coaches — тренеры или специалисты"] },
          { cat: "Медиа", items: ["Video — встроенное видео (YouTube/Vimeo)", "Music Player — плеер треков", "Discography — альбомы и релизы"] },
          { cat: "Бизнес", items: ["Products / Catalog — карточки товаров", "Schedule — расписание занятий", "Contacts — форма обратной связи и карта"] },
        ].map(cat => (
          <div key={cat.cat} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-bold text-sm mb-2">{cat.cat}</p>
            <ul className="space-y-1">{cat.items.map(i => <li key={i} className="text-muted-foreground text-sm flex gap-2"><span className="text-primary">•</span>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    )
  },
  "styles": {
    title: "Стили и шрифты",
    body: (
      <div className="space-y-4">
        <p>Каждый блок поддерживает полную стилизацию через правую панель настроек. Настройте внешний вид вашего сайта без кода.</p>
        {[
          { t: "Цвет фона блока", d: "В панели настроек выделенного блока выберите «Цвет фона» и укажите HEX-код или выберите из предустановок." },
          { t: "Фоновое изображение", d: "Введите URL изображения в поле «Фон (URL)». Блок покроет изображение с тёмным оверлеем для читаемости текста." },
          { t: "Цвет заголовка и текста", d: "Используйте поля «Цвет текста» для изменения цвета заголовка и описания блока." },
          { t: "Шрифты", d: "В текущей версии используется системный шрифт Inter. Кастомные шрифты будут доступны в Pro-версии." },
          { t: "Отступы и размеры", d: "Ширину блока в многоколоночной строке настройте через поле «Ширина» (25%, 33%, 50%, 66%, 75%, 100%)." },
        ].map(item => (
          <div key={item.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{item.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{item.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "custom-domain": {
    title: "Подключение кастомного домена",
    body: (
      <div className="space-y-4">
        <p>Кастомные домены доступны на тарифе <span className="text-primary font-semibold">Pro и выше</span>.</p>
        <h3 className="font-bold text-foreground">Как подключить домен</h3>
        {[
          { n: "1", t: "Купите домен", d: "Приобретите домен у любого регистратора (REG.RU, NIC.RU, Namecheap и т.д.)." },
          { n: "2", t: "Укажите домен в настройках", d: "В редакторе перейдите в «Настройки сайта» и введите ваш домен, например example.com." },
          { n: "3", t: "Настройте DNS", d: "В панели управления доменом добавьте CNAME-запись: @ → cname.lilluucore.com" },
          { n: "4", t: "Подождите распространения", d: "DNS обновляется в течение 1–24 часов. После этого ваш сайт будет доступен по кастомному домену." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
      </div>
    )
  },
  "ssl": {
    title: "SSL сертификат",
    body: (
      <div className="space-y-4">
        <p>Все сайты на lilluucore автоматически получают SSL-сертификат и работают по протоколу <span className="text-green-400 font-mono">https://</span>.</p>
        <div className="bg-green-500/8 border border-green-500/20 rounded-xl p-4">
          <p className="text-green-400 font-semibold text-sm">✓ SSL включён по умолчанию</p>
          <p className="text-muted-foreground text-sm mt-1">Для субдоменов *.lilluucore.com SSL активируется автоматически. Для кастомных доменов — в течение 30 минут после успешного подключения DNS.</p>
        </div>
        {[
          { t: "Wildcard SSL", d: "Покрывает все поддомены *.lilluucore.com. Входит в базовую стоимость." },
          { t: "Кастомный SSL", d: "Для ваших собственных доменов (Pro и выше). Автоматически обновляется каждые 90 дней." },
          { t: "HSTS", d: "HTTP Strict Transport Security включён для всех сайтов — защищает от атак типа downgrade." },
        ].map(item => (
          <div key={item.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{item.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{item.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "periods": {
    title: "Периоды отчётности",
    body: (
      <div className="space-y-4">
        <p>Дашборд позволяет анализировать данные за разные временные периоды.</p>
        {[
          { t: "7 дней", d: "Показывает данные за последние 7 дней с разбивкой по дням. Идеально для отслеживания текущих кампаний.", badge: "Free" },
          { t: "30 дней", d: "Данные за последний месяц. Позволяет видеть недельные тренды и цикличность трафика.", badge: "Free" },
          { t: "90 дней", d: "Данные за последние три месяца. Показывает долгосрочные тенденции роста.", badge: "Pro" },
          { t: "1 год", d: "Данные за последний год. Позволяет анализировать сезонность и годовые тренды.", badge: "Business" },
        ].map(p => (
          <div key={p.t} className="glass border border-border rounded-xl p-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-foreground font-semibold text-sm">{p.t}</p>
              <p className="text-muted-foreground text-sm mt-1">{p.d}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold flex-shrink-0 mt-0.5 ${p.badge === "Free" ? "bg-gray-500/15 text-gray-400" : p.badge === "Pro" ? "bg-purple-500/15 text-purple-400" : "bg-amber-500/15 text-amber-400"}`}>{p.badge}</span>
          </div>
        ))}
      </div>
    )
  },
  "export": {
    title: "Экспорт данных",
    body: (
      <div className="space-y-4">
        <p>Экспорт аналитики доступен на тарифе <span className="text-primary font-semibold">Pro и выше</span>.</p>
        <div className="glass border border-border rounded-xl p-4">
          <p className="text-foreground font-semibold mb-2">Доступные форматы</p>
          <div className="grid grid-cols-2 gap-2">
            {["CSV — таблицы для Excel/Google Sheets", "JSON — для разработчиков и API", "PDF — готовые отчёты с графиками", "PNG — скриншоты графиков"].map(f => (
              <p key={f} className="text-muted-foreground text-sm flex gap-2"><span className="text-primary">✓</span>{f}</p>
            ))}
          </div>
        </div>
        <p className="text-muted-foreground text-sm">Для экспорта перейдите в Аналитика → выберите период → нажмите кнопку «Экспорт» в правом верхнем углу.</p>
      </div>
    )
  },
  "password": {
    title: "Пароль и доступ",
    body: (
      <div className="space-y-4">
        <p>Управление паролем и доступом доступно в разделе «Безопасность» настроек аккаунта.</p>
        {[
          { t: "Смена пароля", d: "Перейдите в Профиль → Безопасность → Изменить пароль. Введите текущий пароль и новый пароль (минимум 6 символов)." },
          { t: "Смена email", d: "Введите новый email и подтвердите текущим паролем. На новый email придёт письмо с подтверждением." },
          { t: "Сессии", d: "При смене пароля все активные сессии завершаются. Войдите заново с новым паролем." },
          { t: "Требования к паролю", d: "Минимум 6 символов. Рекомендуется использовать буквы, цифры и специальные символы." },
        ].map(item => (
          <div key={item.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{item.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{item.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "data": {
    title: "Хранение данных (Дамп памяти)",
    body: (
      <div className="space-y-4">
        <p>Все данные lilluucore хранятся в защищённых дата-центрах с ежедневным резервным копированием. В профиле вы можете видеть «Дамп памяти пользователя» — это сводка по использованию вашего хранилища.</p>
        {[
          { t: "Дамп памяти", d: "В настройках профиля отображается текущий объём использованной базы данных, статус (OK — всё в норме) и лимит в 512 МБ на аккаунт." },
          { t: "База данных", d: "PostgreSQL с шифрованием at-rest. Ваши сайты, блоки и настройки хранятся в изолированной базе данных." },
          { t: "Резервные копии", d: "Автоматические резервные копии каждые 24 часа. Хранятся 30 дней (Pro) или 90 дней (Business)." },
          { t: "Изображения", d: "Загруженные изображения хранятся в объектном хранилище с CDN для быстрой доставки." },
          { t: "GDPR", d: "Все персональные данные обрабатываются в соответствии с GDPR. Вы можете запросить удаление данных в любой момент." },
          { t: "Лимиты хранилища", d: "Free: 500 МБ. Pro: 10 ГБ. Business: 100 ГБ. Лимит включает базу данных и медиафайлы." },
        ].map(item => (
          <div key={item.t} className="glass border border-border rounded-xl p-4">
            <p className="text-foreground font-semibold text-sm">{item.t}</p>
            <p className="text-muted-foreground text-sm mt-1">{item.d}</p>
          </div>
        ))}
      </div>
    )
  },
  "moderation": {
    title: "Модерация контента",
    body: (
      <div className="space-y-4">
        <p>lilluucore следит за качеством и безопасностью контента. Модераторы проверяют опубликованные сайты на соответствие Пользовательскому соглашению.</p>
        <h3 className="font-bold text-foreground">Что проверяется</h3>
        <ul className="space-y-2">
          {["Запрещённый контент (насилие, экстремизм, нелегальный контент)", "Нарушение авторских прав и товарных знаков", "Вредоносный код и фишинговые страницы", "Спам и обманный контент", "Нарушение законодательства РФ"].map(f => (
            <li key={f} className="flex items-start gap-2"><span className="text-red-400 mt-1">⚠</span><span className="text-muted-foreground">{f}</span></li>
          ))}
        </ul>
        <h3 className="font-bold text-foreground">Процесс модерации</h3>
        {[
          { n: "1", t: "Предупреждение", d: "При обнаружении нарушения вы получите уведомление с описанием проблемы и сроком устранения (обычно 3 рабочих дня)." },
          { n: "2", t: "Блокировка", d: "Если нарушение не устранено, сайт может быть заблокирован. Вы получите уведомление с инструкциями по разблокировке." },
          { n: "3", t: "Апелляция", d: "Вы можете обжаловать решение модератора, написав на support@lilluucore.com с описанием ситуации." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
        <div className="bg-primary/8 border border-primary/20 rounded-xl p-4">
          <p className="text-primary font-semibold text-sm">Роли в системе</p>
          <p className="text-muted-foreground text-sm mt-1">Пользователь — стандартные права. Модератор — может просматривать сайты и отправлять уведомления. Администратор — полные права управления.</p>
        </div>
      </div>
    )
  },
  "notifications": {
    title: "Система уведомлений",
    body: (
      <div className="space-y-4">
        <p>lilluucore имеет встроенную систему уведомлений. Вы будете получать важные сообщения от команды и модераторов прямо в интерфейсе.</p>
        <h3 className="font-bold text-foreground">Типы уведомлений</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "ℹ️", t: "Информация", d: "Системные объявления и новости" },
            { icon: "⚠️", t: "Предупреждение", d: "Важные предупреждения о работе сервиса" },
            { icon: "🛡", t: "Модерация", d: "Сообщения от модераторов о вашем контенте" },
            { icon: "✅", t: "Успех", d: "Подтверждения успешных операций" },
          ].map(n => (
            <div key={n.t} className="glass border border-border rounded-xl p-4">
              <div className="text-2xl mb-2">{n.icon}</div>
              <p className="text-foreground font-semibold text-sm">{n.t}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{n.d}</p>
            </div>
          ))}
        </div>
        <h3 className="font-bold text-foreground">Где найти уведомления</h3>
        <p>Нажмите на иконку колокольчика 🔔 в верхнем правом углу экрана. Непрочитанные уведомления будут отмечены счётчиком. Нажмите на уведомление, чтобы отметить его как прочитанное.</p>
      </div>
    )
  },
  "preview": {
    title: "Предпросмотр сайта",
    body: (
      <div className="space-y-4">
        <p>После публикации сайта вы можете просмотреть его в режиме предпросмотра — это полноэкранное отображение всех блоков, как увидит их посетитель.</p>
        <h3 className="font-bold text-foreground">Как использовать</h3>
        {[
          { n: "1", t: "Опубликуйте сайт", d: "В редакторе нажмите кнопку «Опубликовать» в верхней панели." },
          { n: "2", t: "Откройте предпросмотр", d: "После публикации появится кнопка «Предпросмотр» — нажмите на неё, чтобы открыть сайт на отдельной странице." },
          { n: "3", t: "Переключайте устройства", d: "В верхней панели предпросмотра есть иконки для переключения между десктопом, планшетом и мобильным видом." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
        <div className="bg-primary/8 border border-primary/20 rounded-xl p-4">
          <p className="text-primary font-semibold text-sm">Мультистраничный предпросмотр</p>
          <p className="text-muted-foreground text-sm mt-1">Если ваш сайт содержит несколько страниц, используйте вкладки в верхней панели предпросмотра для переключения между ними.</p>
        </div>
      </div>
    )
  },
  "payment": {
    title: "Способы оплаты",
    body: (
      <div className="space-y-4">
        <p>lilluucore принимает различные способы оплаты для удобства пользователей по всему миру.</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "💳", t: "Банковские карты", d: "Visa, Mastercard, МИР" },
            { icon: "📱", t: "СБП", d: "Система быстрых платежей" },
            { icon: "🏦", t: "Банковский перевод", d: "Для юридических лиц" },
            { icon: "🔐", t: "ЮMoney", d: "Яндекс Пей, ЮMoney" },
          ].map(p => (
            <div key={p.t} className="glass border border-border rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{p.icon}</div>
              <p className="text-foreground font-semibold text-sm">{p.t}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{p.d}</p>
            </div>
          ))}
        </div>
        <div className="bg-primary/8 border border-primary/20 rounded-xl p-4">
          <p className="text-primary font-semibold text-sm">Счёт для юридических лиц</p>
          <p className="text-muted-foreground text-sm mt-1">Напишите на support@lilluucore.com с реквизитами — выставим счёт в течение 1 рабочего дня.</p>
        </div>
      </div>
    )
  },
  "cancel": {
    title: "Отмена подписки",
    body: (
      <div className="space-y-4">
        <p>Вы можете отменить подписку в любое время. После отмены тариф остаётся активным до конца оплаченного периода.</p>
        <h3 className="font-bold text-foreground">Как отменить</h3>
        {[
          { n: "1", t: "Перейдите в настройки", d: "Профиль → вкладка «Тариф» → кнопка «Отменить подписку»." },
          { n: "2", t: "Подтвердите отмену", d: "В диалоге нажмите «Подтвердить отмену». Подписка будет активна до конца оплаченного периода." },
          { n: "3", t: "Переход на Free", d: "После окончания периода аккаунт автоматически переходит на Free. Сайты сверх лимита будут скрыты (не удалены)." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
        <div className="bg-red-500/8 border border-red-500/20 rounded-xl p-4">
          <p className="text-red-400 font-semibold text-sm">Возврат средств</p>
          <p className="text-muted-foreground text-sm mt-1">Возврат возможен в течение 7 дней с момента оплаты, если вы не использовали платные функции. Пишите на support@lilluucore.com.</p>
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
