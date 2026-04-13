import { useState } from "react";
import { useLocation } from "wouter";
import AppHeader from "@/components/AppHeader";
import {
  Lightning, Layout, GlobeSimple, ChartBar, ShieldCheck, CreditCard,
  CaretDown, CaretRight,
  Presentation, List as ListIcon, AlignBottom, ListChecks, NumberSquareOne,
  TextT, Images, Quotes, Question, Megaphone, Tag, UsersThree, Heartbeat,
  VideoCamera, MusicNotes, Package, CalendarBlank, PaperPlaneTilt,
  Newspaper, MapPin, BracketsAngle,
} from "@phosphor-icons/react";

/* ─── BLOCK ACCORDION DATA ─────────────────────────────── */

type BlockEntry = {
  key: string;
  name: string;
  category: string;
  catColor: string;
  Icon: React.ElementType;
  description: string;
  features: string[];
  settings: string[];
  guide?: { title: string; steps: string[] };
  mockup: React.ReactNode;
};

const BLOCKS: BlockEntry[] = [
  {
    key: "hero",
    name: "Hero — Главный экран",
    category: "Основные",
    catColor: "bg-violet-500/15 text-violet-400",
    Icon: Presentation,
    description:
      "Первый экран сайта — самый важный. Hero-блок формирует первое впечатление: крупный заголовок, подзаголовок, кнопка призыва к действию и фоновое изображение/видео. Обычно занимает всю ширину экрана.",
    features: [
      "Крупный заголовок (H1) с поддержкой форматирования",
      "Подзаголовок для пояснения ценностного предложения",
      "CTA-кнопка с настраиваемым текстом, цветом и ссылкой",
      "Фоновое изображение или видео с тёмным оверлеем",
      "Анимация появления (fade-up, zoom-in и др.)",
    ],
    settings: [
      "Заголовок и подзаголовок",
      "Текст и ссылка CTA-кнопки",
      "Цвет CTA-кнопки (HEX)",
      "Фоновое изображение (URL)",
      "Цвет фона и текста",
      "Анимация блока",
      "Якорь (anchor ID) для навигации",
    ],
    guide: {
      title: "Настройка Hero с фоновым изображением",
      steps: [
        "Добавьте блок Hero из левой панели.",
        "В правой панели введите заголовок — кратко опишите главную ценность: «Продающие сайты за 5 минут».",
        "В поле «Подзаголовок» добавьте уточнение в 1–2 предложения.",
        "Скопируйте URL изображения (например, с Unsplash) и вставьте в поле «Фон (URL)».",
        "В поле «Цвет CTA» введите HEX нужного цвета: #7C3AED для фиолетового.",
        "В поле «Текст кнопки» напишите призыв: «Попробовать бесплатно».",
        "В «Ссылка кнопки» введите /auth или https://... для внешней ссылки.",
        "Задайте анимацию — рекомендуем fade-up для плавного появления.",
      ],
    },
    mockup: (
      <div className="relative rounded-xl overflow-hidden h-28 bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-white/10 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-white font-black text-base mb-1">Ваш крутой заголовок</div>
          <div className="text-white/60 text-xs mb-3">Подзаголовок с ценностным предложением</div>
          <div className="inline-block bg-violet-600 text-white text-xs px-4 py-1.5 rounded-lg font-semibold">CTA Кнопка</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      </div>
    ),
  },
  {
    key: "header_menu",
    name: "Header Menu — Навигация",
    category: "Основные",
    catColor: "bg-violet-500/15 text-violet-400",
    Icon: ListIcon,
    description:
      "Шапка сайта с логотипом и навигационным меню. Обычно закреплена вверху страницы. Поддерживает ссылки на страницы сайта, якоря внутри страницы, а также CTA-кнопку. Полностью настраиваемый внешний вид.",
    features: [
      "Логотип (текст или изображение)",
      "Несколько пунктов меню с настраиваемыми ссылками",
      "Ссылка на страницу или якорь (anchor ID)",
      "CTA-кнопка в правом углу (можно скрыть)",
      "Цвет фона шапки и текста ссылок",
    ],
    settings: [
      "Название (текст логотипа)",
      "URL изображения логотипа",
      "Пункты меню: текст + тип ссылки (страница / якорь / URL)",
      "Текст и ссылка CTA-кнопки",
      "Скрыть CTA-кнопку (чекбокс)",
      "Цвет фона шапки",
      "Цвет текста ссылок",
    ],
    guide: {
      title: "Настройка навигации с якорями",
      steps: [
        "Добавьте блок Header Menu. Он займёт всю ширину автоматически.",
        "Для каждого блока на странице задайте Anchor ID (поле #якорь в правой панели): features, pricing, contacts.",
        "В Header Menu добавьте пункты меню: «Возможности» → якорь #features, «Тарифы» → якорь #pricing.",
        "Кнопка «Попробовать» → тип URL → /auth.",
        "Чтобы скрыть CTA-кнопку, поставьте галочку «Скрыть CTA».",
        "Для тёмного фона шапки задайте цвет фона #0a0a14.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-[#0f0f1a] border border-white/10 p-3 flex items-center justify-between">
        <div className="text-white font-bold text-sm">MyBrand</div>
        <div className="flex gap-4">
          {["Главная", "О нас", "Тарифы"].map(l => (
            <span key={l} className="text-white/50 text-xs">{l}</span>
          ))}
        </div>
        <div className="bg-violet-600 text-white text-xs px-3 py-1 rounded-lg">Начать</div>
      </div>
    ),
  },
  {
    key: "footer",
    name: "Footer — Подвал",
    category: "Основные",
    catColor: "bg-violet-500/15 text-violet-400",
    Icon: AlignBottom,
    description:
      "Подвал сайта содержит контактную информацию, ссылки на разделы, социальные сети и копирайт. Занимает всю ширину страницы и обычно размещается последним блоком.",
    features: [
      "Логотип или название бренда",
      "Несколько колонок со ссылками",
      "Контактная информация (email, телефон)",
      "Ссылки на социальные сети",
      "Строка копирайта",
    ],
    settings: [
      "Название бренда",
      "Текст копирайта",
      "Колонки ссылок с заголовками",
      "Email и телефон",
      "Ссылки: VK, Telegram, Instagram",
      "Цвет фона подвала",
      "Цвет текста",
    ],
    mockup: (
      <div className="rounded-xl bg-[#080810] border border-white/10 p-4">
        <div className="flex justify-between mb-3">
          <div className="text-white font-bold text-sm">MyBrand</div>
          <div className="flex gap-3 text-white/40 text-xs">
            <span>О нас</span><span>Условия</span><span>Контакты</span>
          </div>
        </div>
        <div className="border-t border-white/8 pt-2 flex justify-between">
          <span className="text-white/30 text-xs">© 2025 MyBrand</span>
          <span className="text-white/30 text-xs">support@mybrand.ru</span>
        </div>
      </div>
    ),
  },
  {
    key: "features",
    name: "Features — Преимущества",
    category: "Контент",
    catColor: "bg-blue-500/15 text-blue-400",
    Icon: ListChecks,
    description:
      "Блок для отображения ключевых преимуществ, функций или характеристик вашего продукта. Каждый элемент содержит иконку (emoji или URL), заголовок и описание. Идеально для landing-страниц.",
    features: [
      "Неограниченное количество пунктов",
      "Иконка: emoji-символ или URL изображения",
      "Заголовок и описание каждого пункта",
      "Автоматическая сетка из 2–3 колонок",
      "Настраиваемый заголовок всего блока",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого пункта: иконка (emoji или URL), заголовок, описание",
      "Добавление/удаление пунктов",
      "Цвет фона блока",
      "Анимация появления",
    ],
    guide: {
      title: "Использование иконок в Features",
      steps: [
        "Добавьте блок Features. Редактируйте каждый пункт через правую панель.",
        "В поле «Иконка» вставьте один emoji-символ: 🚀, ✅, 🔒.",
        "Для кастомной иконки вставьте прямую ссылку на SVG/PNG изображение (16×16 или 32×32).",
        "Добавьте новые пункты кнопкой «+ Добавить пункт» в панели блока.",
        "Удалите ненужные пункты нажав «×» рядом с каждым пунктом.",
        "Рекомендуемое количество: 3, 6 или 9 пунктов — кратно 3 для симметричной сетки.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-sm text-center mb-3">Наши преимущества</div>
        <div className="grid grid-cols-3 gap-2">
          {[["🚀", "Быстро"], ["🔒", "Безопасно"], ["📊", "Аналитика"]].map(([icon, t]) => (
            <div key={t} className="glass rounded-lg p-2.5 text-center">
              <div className="text-xl mb-1">{icon}</div>
              <div className="text-white/80 text-xs font-medium">{t}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "stats",
    name: "Stats — Числа и статистика",
    category: "Контент",
    catColor: "bg-blue-500/15 text-blue-400",
    Icon: NumberSquareOne,
    description:
      "Блок с крупными числовыми показателями — идеален для демонстрации достижений, масштаба и доверия. Числа отображаются крупным шрифтом с метками под ними.",
    features: [
      "Несколько числовых показателей в строку",
      "Крупные цифры с метками-подписями",
      "Поддержка единиц измерения (+, %, K, M и др.)",
      "Настраиваемый фон секции",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого показателя: значение и метка",
      "Добавление/удаление показателей",
      "Цвет фона",
      "Цвет текста",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          {[["10k+", "Клиентов"], ["99%", "Uptime"], ["4.9★", "Рейтинг"], ["24/7", "Поддержка"]].map(([v, l]) => (
            <div key={l}>
              <div className="text-white font-black text-xl">{v}</div>
              <div className="text-white/40 text-xs mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "text",
    name: "Text — Текстовый блок",
    category: "Контент",
    catColor: "bg-blue-500/15 text-blue-400",
    Icon: TextT,
    description:
      "Свободный текстовый блок для добавления абзацев, описаний, параграфов. Подходит для страниц «О нас», «Условия использования», статей блога. Поддерживает произвольный HTML-текст.",
    features: [
      "Произвольный многострочный текст",
      "Отдельные поля: заголовок и тело текста",
      "Поддержка переносов строк",
      "Регулируемый отступ и выравнивание через стили",
    ],
    settings: [
      "Заголовок (необязательно)",
      "Текст содержимого",
      "Цвет фона",
      "Цвет заголовка и текста",
      "Минимальная высота блока",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-sm mb-2">О нашей компании</div>
        <div className="space-y-1.5">
          <div className="h-2 bg-white/15 rounded-full w-full" />
          <div className="h-2 bg-white/15 rounded-full w-5/6" />
          <div className="h-2 bg-white/15 rounded-full w-4/5" />
          <div className="h-2 bg-white/15 rounded-full w-full" />
        </div>
      </div>
    ),
  },
  {
    key: "gallery",
    name: "Gallery — Фотогалерея",
    category: "Контент",
    catColor: "bg-blue-500/15 text-blue-400",
    Icon: Images,
    description:
      "Блок для отображения коллекции фотографий. Поддерживает подписи к каждому изображению. Идеален для портфолио, фото событий, каталога продукции. Отображается в виде сетки карточек.",
    features: [
      "Неограниченное количество изображений",
      "Подпись к каждому фото (caption)",
      "Адаптивная сетка (2–3 колонки)",
      "Lightbox для просмотра фото в полный размер",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого фото: URL изображения и подпись",
      "Добавление/удаление фотографий",
      "Цвет фона блока",
    ],
    guide: {
      title: "Добавление изображений с подписями",
      steps: [
        "Добавьте блок Gallery. По умолчанию будет несколько пустых слотов.",
        "Для каждого изображения введите прямой URL в поле «URL фото».",
        "Совет: используйте Unsplash (unsplash.com) или Pexels — найдите фото, нажмите ПКМ и скопируйте адрес изображения.",
        "В поле «Подпись» введите описание: «Открытие офиса, март 2024».",
        "Нажмите «+ Добавить фото» для добавления новой карточки.",
        "Для удаления фото нажмите «×» рядом с нужным изображением в панели.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs mb-2 text-center">Галерея</div>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-square bg-white/8 rounded-lg border border-white/10 flex items-center justify-center">
              <Images size={14} weight="light" className="text-white/30" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "testimonials",
    name: "Testimonials — Отзывы",
    category: "Маркетинг",
    catColor: "bg-pink-500/15 text-pink-400",
    Icon: Quotes,
    description:
      "Блок с отзывами клиентов или пользователей. Каждая карточка содержит текст отзыва, имя автора, его должность и аватар. Отлично повышает доверие к продукту.",
    features: [
      "Несколько карточек отзывов",
      "Аватар автора (URL или инициал)",
      "Имя, должность/компания",
      "Текст отзыва произвольной длины",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого отзыва: текст, имя, должность, URL аватара",
      "Добавление/удаление карточек",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="space-y-2">
          {[
            { name: "Анна К.", role: "Основатель, Studiolab", text: "Создала сайт за 30 минут — это невероятно!" },
            { name: "Михаил Р.", role: "Маркетолог", text: "Лучший конструктор, которым я пользовался." },
          ].map(t => (
            <div key={t.name} className="glass rounded-lg p-2.5 flex gap-2.5">
              <div className="w-7 h-7 gradient-purple rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{t.name[0]}</div>
              <div>
                <div className="text-white text-xs font-semibold">{t.name} <span className="text-white/40 font-normal">· {t.role}</span></div>
                <div className="text-white/60 text-xs mt-0.5">«{t.text}»</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "faq",
    name: "FAQ — Вопросы и ответы",
    category: "Маркетинг",
    catColor: "bg-pink-500/15 text-pink-400",
    Icon: Question,
    description:
      "Блок с часто задаваемыми вопросами в формате аккордеона. Посетитель нажимает на вопрос — появляется ответ. Снижает нагрузку на поддержку и закрывает возражения покупателей.",
    features: [
      "Неограниченное количество вопросов",
      "Раскрывающийся аккордеон (один открыт за раз)",
      "Произвольный текст ответа",
      "Настраиваемый заголовок секции",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого элемента: вопрос и ответ",
      "Добавление/удаление вопросов",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4 space-y-2">
        <div className="text-white font-bold text-xs text-center mb-2">Часто задаваемые вопросы</div>
        {["Сколько это стоит?", "Могу ли я использовать свой домен?", "Как добавить блок на страницу?"].map((q, i) => (
          <div key={q} className="glass rounded-lg px-3 py-2 flex items-center justify-between">
            <span className="text-white/80 text-xs">{q}</span>
            <CaretDown size={12} className={`text-white/40 flex-shrink-0 ${i === 0 ? "rotate-180" : ""}`} />
          </div>
        ))}
      </div>
    ),
  },
  {
    key: "cta",
    name: "CTA — Призыв к действию",
    category: "Маркетинг",
    catColor: "bg-pink-500/15 text-pink-400",
    Icon: Megaphone,
    description:
      "Секция с призывом к действию в середине или конце страницы. Крупный заголовок + подзаголовок + одна кнопка. Используйте для конверсионных точек: «Записаться», «Купить», «Начать».",
    features: [
      "Заголовок и подзаголовок",
      "Одна CTA-кнопка с настраиваемым текстом и ссылкой",
      "Настраиваемый цвет кнопки",
      "Фоновое изображение или сплошной цвет",
    ],
    settings: [
      "Заголовок и подзаголовок",
      "Текст и ссылка кнопки",
      "Цвет кнопки (HEX)",
      "Цвет фона и текста",
      "Фоновое изображение (URL)",
      "Анимация появления",
    ],
    mockup: (
      <div className="rounded-xl bg-gradient-to-r from-violet-900/60 to-indigo-900/60 border border-white/10 p-5 text-center">
        <div className="text-white font-black text-sm mb-1">Начните прямо сейчас</div>
        <div className="text-white/60 text-xs mb-3">Без кредитной карты · Бесплатно</div>
        <div className="inline-block bg-violet-600 text-white text-xs px-5 py-1.5 rounded-lg font-bold">Начать бесплатно</div>
      </div>
    ),
  },
  {
    key: "pricing",
    name: "Pricing — Тарифы и цены",
    category: "Маркетинг",
    catColor: "bg-pink-500/15 text-pink-400",
    Icon: Tag,
    description:
      "Таблица тарифов с несколькими столбцами. Каждая карточка содержит название плана, цену, список возможностей и кнопку. Один план можно выделить как «Рекомендуемый».",
    features: [
      "Несколько тарифных планов",
      "Название, цена, период (месяц/год)",
      "Список включённых возможностей (✓ / ✗)",
      "Выделение «Популярного» плана",
      "CTA-кнопка для каждого плана",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого плана: название, цена, период, список фич, текст кнопки, ссылка кнопки",
      "Признак «Популярный» (highlighted)",
      "Добавление/удаление планов",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="grid grid-cols-3 gap-2">
          {[["Free", "$0", false], ["Pro", "$19", true], ["Business", "$49", false]].map(([name, price, pop]) => (
            <div key={String(name)} className={`rounded-lg p-2.5 border text-center ${pop ? "border-violet-500/50 bg-violet-500/10" : "border-white/8 bg-white/3"}`}>
              {pop && <div className="text-xs text-violet-400 font-bold mb-1">★ Популярный</div>}
              <div className="text-white font-bold text-xs">{name}</div>
              <div className="text-white/50 text-xs">{price}/мес</div>
              <div className={`mt-2 text-xs py-1 rounded font-medium ${pop ? "bg-violet-600 text-white" : "bg-white/8 text-white/60"}`}>Выбрать</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "team",
    name: "Team — Команда",
    category: "Команда",
    catColor: "bg-cyan-500/15 text-cyan-400",
    Icon: UsersThree,
    description:
      "Карточки членов команды с фото, именем, должностью и описанием. Идеален для раздела «О нас» или «Наша команда». Аватар берётся по URL или отображает инициал.",
    features: [
      "Карточки с аватаром, именем и должностью",
      "Описание или короткое bio",
      "URL аватара или инициал (если URL не указан)",
      "Адаптивная сетка",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого участника: имя, должность, описание, URL аватара",
      "Добавление/удаление участников",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs text-center mb-3">Наша команда</div>
        <div className="grid grid-cols-3 gap-2">
          {[["Анна", "CEO"], ["Борис", "CTO"], ["Галина", "Design"]].map(([name, role]) => (
            <div key={name} className="glass rounded-lg p-2 text-center">
              <div className="w-8 h-8 gradient-purple rounded-full flex items-center justify-center text-white text-xs font-bold mx-auto mb-1">{name[0]}</div>
              <div className="text-white text-xs font-semibold">{name}</div>
              <div className="text-white/40 text-xs">{role}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "coaches",
    name: "Coaches — Тренеры / Специалисты",
    category: "Команда",
    catColor: "bg-cyan-500/15 text-cyan-400",
    Icon: Heartbeat,
    description:
      "Специализированный блок для тренеров, преподавателей или специалистов. Аналог Team, но с акцентом на специализацию. Идеален для фитнес-клубов, языковых школ, консалтинга.",
    features: [
      "Фото, имя, специализация",
      "Расширенное описание каждого специалиста",
      "URL аватара или инициал",
      "Адаптивная сетка карточек",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого тренера: имя, специализация, описание, URL фото",
      "Добавление/удаление тренеров",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs text-center mb-3">Наши тренеры</div>
        <div className="grid grid-cols-2 gap-2">
          {[["Иван Петров", "Силовые тренировки"], ["Мария Лен", "Йога и стретчинг"]].map(([name, spec]) => (
            <div key={name} className="glass rounded-lg p-2.5 flex gap-2 items-center">
              <div className="w-9 h-9 gradient-purple rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{name[0]}</div>
              <div>
                <div className="text-white text-xs font-semibold">{name}</div>
                <div className="text-white/40 text-xs">{spec}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "video",
    name: "Video — Видеоблок",
    category: "Медиа",
    catColor: "bg-red-500/15 text-red-400",
    Icon: VideoCamera,
    description:
      "Встроенный видеоплеер для YouTube или Vimeo. Вставьте ссылку — блок автоматически определит платформу и отобразит плеер с адаптивным размером. Поддерживает описание под видео.",
    features: [
      "Встраивание YouTube и Vimeo по URL",
      "Заголовок и описание под видео",
      "Адаптивный плеер (16:9)",
      "Автоопределение платформы по ссылке",
    ],
    settings: [
      "Заголовок блока",
      "URL видео (YouTube или Vimeo)",
      "Описание под видео",
      "Цвет фона",
    ],
    guide: {
      title: "Вставка YouTube-видео",
      steps: [
        "Откройте видео на YouTube и скопируйте URL из адресной строки.",
        "Формат: https://www.youtube.com/watch?v=XXXXX или https://youtu.be/XXXXX",
        "Вставьте URL в поле «Ссылка на видео» в правой панели.",
        "Блок автоматически преобразует ссылку в embed-формат для воспроизведения.",
        "Добавьте заголовок и описание для контекста.",
        "Примечание: видео не автовоспроизводится — посетитель нажимает кнопку Play.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-black border border-white/10 h-28 flex items-center justify-center">
        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
          <div className="w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[14px] border-l-white ml-1" />
        </div>
      </div>
    ),
  },
  {
    key: "music_player",
    name: "Music Player — Плеер треков",
    category: "Медиа",
    catColor: "bg-red-500/15 text-red-400",
    Icon: MusicNotes,
    description:
      "Встроенный аудиоплеер для музыкальных лейблов и артистов. Отображает список треков с возможностью воспроизведения прямо на странице. Поддерживает обложки треков.",
    features: [
      "Плейлист с несколькими треками",
      "Обложка трека (URL изображения)",
      "Название трека и исполнитель",
      "Встроенный HTML5 Audio плеер",
      "Прямые ссылки на MP3-файлы",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого трека: название, исполнитель, URL аудио, URL обложки",
      "Добавление/удаление треков",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-[#0d0d1a] border border-white/10 p-4">
        <div className="text-white font-bold text-xs mb-3">Последние треки</div>
        <div className="space-y-2">
          {[["Трек 1", "Артист"], ["Трек 2", "Артист"]].map(([t, a]) => (
            <div key={t} className="flex items-center gap-2.5 glass rounded-lg px-3 py-2">
              <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center flex-shrink-0">
                <MusicNotes size={12} weight="fill" className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-white text-xs font-semibold">{t}</div>
                <div className="text-white/40 text-xs">{a}</div>
              </div>
              <div className="text-white/30 text-xs">▶</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "discography",
    name: "Discography — Дискография",
    category: "Медиа",
    catColor: "bg-red-500/15 text-red-400",
    Icon: MusicNotes,
    description:
      "Блок для отображения дискографии артиста или лейбла: альбомы, синглы, EP. Каждый релиз содержит обложку, название, год и ссылку на стриминг.",
    features: [
      "Карточки альбомов с обложкой",
      "Название, год выпуска, тип релиза",
      "Ссылка на Spotify, Apple Music и т.д.",
      "Адаптивная сетка",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого альбома: название, год, тип, URL обложки, URL стриминга",
      "Добавление/удаление альбомов",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs mb-2">Дискография</div>
        <div className="grid grid-cols-3 gap-2">
          {[["Альбом I", "2023"], ["Single", "2024"], ["EP Vol.2", "2024"]].map(([n, y]) => (
            <div key={n} className="rounded-lg overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-violet-800 to-indigo-900 flex items-center justify-center">
                <MusicNotes size={20} weight="fill" className="text-white/60" />
              </div>
              <div className="bg-white/5 p-1.5">
                <div className="text-white text-xs font-semibold truncate">{n}</div>
                <div className="text-white/40 text-xs">{y}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "products",
    name: "Products — Каталог товаров",
    category: "Бизнес",
    catColor: "bg-amber-500/15 text-amber-400",
    Icon: Package,
    description:
      "Каталог продуктов или услуг с карточками. Каждая карточка содержит фото, название, цену, описание и кнопку «Купить» или «Подробнее». Идеален для интернет-магазинов.",
    features: [
      "Карточки товаров с фото и ценой",
      "Название, описание, цена (с валютой)",
      "Кнопка действия с ссылкой",
      "Метка «Хит» или «Новинка»",
      "Адаптивная сетка карточек",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого товара: название, описание, цена, валюта, URL фото, текст и ссылка кнопки",
      "Добавление/удаление товаров",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs text-center mb-3">Наши товары</div>
        <div className="grid grid-cols-3 gap-2">
          {[["Товар А", "1 200 ₽"], ["Товар Б", "3 500 ₽"], ["Товар В", "890 ₽"]].map(([n, p]) => (
            <div key={n} className="glass rounded-lg overflow-hidden">
              <div className="h-12 bg-white/8 flex items-center justify-center">
                <Package size={16} weight="light" className="text-white/30" />
              </div>
              <div className="p-1.5">
                <div className="text-white text-xs font-semibold">{n}</div>
                <div className="text-violet-400 text-xs">{p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "schedule",
    name: "Schedule — Расписание",
    category: "Бизнес",
    catColor: "bg-amber-500/15 text-amber-400",
    Icon: CalendarBlank,
    description:
      "Блок с расписанием занятий, событий или сеансов. Идеален для фитнес-клубов, курсов, студий. Отображает дни недели с временными слотами и описанием занятий.",
    features: [
      "Расписание по дням недели",
      "Название занятия, время, тренер",
      "Цветовые метки по типу занятия",
      "Место проведения (зал, формат)",
    ],
    settings: [
      "Заголовок блока",
      "Для каждого события: день, время начала и конца, название, тренер, место",
      "Добавление/удаление слотов",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs mb-3">Расписание на неделю</div>
        <div className="space-y-1.5">
          {[["Пн 08:00", "Силовая тренировка", "Иван"], ["Ср 10:00", "Йога", "Мария"], ["Пт 18:00", "Кардио", "Алексей"]].map(([time, name, trainer]) => (
            <div key={name} className="flex items-center gap-2 glass rounded-lg px-2.5 py-1.5">
              <div className="text-violet-400 text-xs font-mono w-16 flex-shrink-0">{time}</div>
              <div className="flex-1 text-white text-xs font-semibold">{name}</div>
              <div className="text-white/40 text-xs">{trainer}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "contacts",
    name: "Contacts / Form — Форма и контакты",
    category: "Бизнес",
    catColor: "bg-amber-500/15 text-amber-400",
    Icon: PaperPlaneTilt,
    description:
      "Контактный блок с формой обратной связи (имя, email, сообщение) и контактными данными: адрес, телефон, email, часы работы. Форма отправляет данные на указанный email.",
    features: [
      "Форма: имя, email, сообщение, кнопка",
      "Контактная информация рядом с формой",
      "Адрес, телефон, email",
      "Часы работы",
      "Уведомление о успешной отправке",
    ],
    settings: [
      "Заголовок блока",
      "Email для получения заявок",
      "Адрес, телефон, email, часы работы",
      "Текст кнопки формы",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs mb-3">Свяжитесь с нами</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            {["Ваше имя", "Email", "Сообщение"].map(p => (
              <div key={p} className="bg-white/6 border border-white/10 rounded-lg px-2 py-1.5 text-white/30 text-xs">{p}</div>
            ))}
            <div className="bg-violet-600 text-white text-xs px-3 py-1.5 rounded-lg text-center font-semibold">Отправить</div>
          </div>
          <div className="space-y-2 text-xs text-white/60">
            <div>📍 ул. Ленина, 1</div>
            <div>📞 +7 999 123-45-67</div>
            <div>✉️ info@company.ru</div>
            <div>🕐 Пн–Пт 9:00–18:00</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "blog",
    name: "Blog — Статьи и новости",
    category: "Бизнес",
    catColor: "bg-amber-500/15 text-amber-400",
    Icon: Newspaper,
    description:
      "Блок для публикации статей, новостей или кейсов. Отображает карточки с обложкой, заголовком, датой и отрывком текста. Кнопка «Читать далее» ведёт на полную статью.",
    features: [
      "Карточки статей с обложкой",
      "Заголовок, дата, краткое описание",
      "Ссылка «Читать далее» (URL)",
      "Адаптивная сетка 2–3 колонки",
    ],
    settings: [
      "Заголовок блока",
      "Для каждой статьи: заголовок, дата, описание, URL обложки, ссылка «Читать далее»",
      "Добавление/удаление статей",
      "Цвет фона",
    ],
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 p-4">
        <div className="text-white font-bold text-xs mb-3">Последние статьи</div>
        <div className="grid grid-cols-2 gap-2">
          {[["Как создать сайт за 5 минут", "12 янв"], ["10 советов по SEO", "5 фев"]].map(([title, date]) => (
            <div key={title} className="glass rounded-lg overflow-hidden">
              <div className="h-10 bg-white/8" />
              <div className="p-2">
                <div className="text-white text-xs font-semibold leading-tight">{title}</div>
                <div className="text-white/40 text-xs mt-1">{date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "map",
    name: "Map — Карта",
    category: "Бизнес",
    catColor: "bg-amber-500/15 text-amber-400",
    Icon: MapPin,
    description:
      "Встроенная карта Google Maps или Яндекс Карт с отмеченным адресом. Помогает покупателям найти ваш офис, магазин или шоурум. Вставляется через embed-ссылку из сервиса карт.",
    features: [
      "Поддержка Google Maps и Яндекс Карт",
      "Настраиваемый заголовок над картой",
      "Адаптивный размер блока",
      "Вставка через стандартный iframe-embed",
    ],
    settings: [
      "Заголовок блока",
      "Embed URL карты (из Google Maps или Яндекс)",
      "Высота карты (авто / 400px / 600px)",
      "Цвет фона",
    ],
    guide: {
      title: "Как получить embed-ссылку для Google Maps",
      steps: [
        "Откройте maps.google.com и найдите нужный адрес.",
        "Нажмите «Поделиться» → выберите вкладку «Встроить карту».",
        "Нажмите кнопку «Скопировать HTML».",
        "Из скопированного кода возьмите только значение атрибута src=«...» — это и есть embed URL.",
        "Вставьте этот URL в поле «Embed URL карты» в правой панели блока.",
        "Для Яндекс Карт: maps.yandex.ru → Поделиться → Встроить карту → скопируйте iframe src.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-secondary/20 border border-white/8 overflow-hidden h-28 relative">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-5 gap-px opacity-20">
          {Array.from({ length: 40 }).map((_, i) => <div key={i} className="bg-white/10" />)}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-500 rounded-full p-2 shadow-lg shadow-red-500/40">
            <MapPin size={20} weight="fill" className="text-white" />
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "zero_block",
    name: "ZERO_BLOCK — Свободный HTML",
    category: "Продвинутые",
    catColor: "bg-emerald-500/15 text-emerald-400",
    Icon: BracketsAngle,
    description:
      "Мощный блок для вставки произвольного HTML+CSS. Отображается в изолированном sandbox-iframe — HTML выполняется безопасно, без доступа к скриптам основной страницы. Для разработчиков и опытных пользователей.",
    features: [
      "Любой HTML и CSS код",
      "Песочница (sandbox) — скрипты заблокированы для безопасности",
      "Предпросмотр в режиме реального времени",
      "Поддержка inline-стилей и CSS-классов",
      "Вставка SVG, таблиц, кастомных компонентов",
    ],
    settings: [
      "Заголовок блока (необязательно)",
      "HTML-содержимое (свободный ввод)",
      "Цвет фона",
      "Минимальная высота",
    ],
    guide: {
      title: "Пошаговый гайд: вставка кастомного HTML-счётчика",
      steps: [
        "Добавьте блок ZERO_BLOCK из раздела «Продвинутые» в левой панели.",
        "В правой панели откроется поле для ввода HTML.",
        "Вставьте свой HTML-код. Пример простого таймера:",
        "<div style=\"text-align:center;font-size:48px;color:#7C3AED;font-weight:900;\">00:00</div>",
        "Всё что вы введёте отобразится в iframe в предпросмотре.",
        "ВАЖНО: теги <script> заблокированы — используйте только HTML и CSS.",
        "Для сложных интерактивных элементов (JS-анимации) используйте внешние CDN-стили через <link rel='stylesheet' href='...'>.",
        "Сохраните блок — HTML отобразится в предпросмотре и на живом сайте.",
      ],
    },
    mockup: (
      <div className="rounded-xl bg-[#0d1117] border border-emerald-500/20 p-4 font-mono text-xs">
        <div className="text-emerald-400/60 mb-2">{"<!-- ZERO_BLOCK -->"}</div>
        <div>
          <span className="text-red-400">{"<div"}</span>
          <span className="text-amber-300">{" style"}</span>
          <span className="text-white">{"="}</span>
          <span className="text-green-400">{"\"color:#7C3AED\""}</span>
          <span className="text-red-400">{">"}</span>
        </div>
        <div className="pl-4 text-white/70">{"  Свободный HTML"}</div>
        <div>
          <span className="text-red-400">{"</div>"}</span>
        </div>
        <div className="mt-2 text-white/20 text-xs">sandbox ✓ — скрипты заблокированы</div>
      </div>
    ),
  },
];

/* ─── SIDEBAR SECTIONS ──────────────────────────────────── */

const SECTIONS = [
  {
    id: "start", Icon: Lightning, label: "Быстрый старт",
    articles: [
      { id: "what-is", title: "Что такое lilluucore?" },
      { id: "first-site", title: "Создайте первый сайт за 5 минут" },
      { id: "blocks-intro", title: "Введение в блоки" },
      { id: "publish", title: "Как опубликовать сайт" },
    ]
  },
  {
    id: "builder", Icon: Layout, label: "Редактор сайтов",
    articles: [
      { id: "canvas", title: "Холст и рабочая область" },
      { id: "pages", title: "Страницы сайта" },
      { id: "blocks", title: "Типы блоков" },
      { id: "grid", title: "Сетка и колонки" },
      { id: "styles", title: "Стили и шрифты" },
    ]
  },
  {
    id: "domain", Icon: GlobeSimple, label: "Домены",
    articles: [
      { id: "subdomain", title: "Субдомен .lilluucore.com" },
      { id: "custom-domain", title: "Подключение кастомного домена" },
      { id: "ssl", title: "SSL сертификат" },
    ]
  },
  {
    id: "analytics", Icon: ChartBar, label: "Аналитика",
    articles: [
      { id: "metrics", title: "Метрики и показатели" },
      { id: "periods", title: "Периоды отчётности" },
      { id: "export", title: "Экспорт данных" },
    ]
  },
  {
    id: "security", Icon: ShieldCheck, label: "Безопасность и модерация",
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
    id: "billing", Icon: CreditCard, label: "Тарифы и оплата",
    articles: [
      { id: "plans", title: "Сравнение тарифов" },
      { id: "payment", title: "Способы оплаты" },
      { id: "cancel", title: "Отмена подписки" },
    ]
  },
];

/* ─── BLOCK ACCORDION COMPONENT ────────────────────────── */

function BlockAccordion({ block }: { block: BlockEntry }) {
  const [open, setOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all ${open ? "border-primary/30 bg-primary/3" : "border-white/8 bg-secondary/10 hover:border-white/15"}`}>
      <button
        className="w-full flex items-center gap-3 p-4 text-left"
        onClick={() => setOpen(o => !o)}
      >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${open ? "bg-primary/20" : "bg-white/6"}`}>
          <block.Icon size={18} weight="light" className={open ? "text-primary" : "text-white/60"} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${open ? "text-foreground" : "text-white/80"}`}>{block.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${block.catColor}`}>{block.category}</span>
          </div>
        </div>
        <CaretDown size={16} className={`text-muted-foreground transition-transform flex-shrink-0 ${open ? "rotate-180 text-primary" : ""}`} />
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-5 border-t border-white/6 pt-5">
          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed">{block.description}</p>

          {/* Mockup */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Внешний вид</p>
            {block.mockup}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Features */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Возможности</p>
              <ul className="space-y-2">
                {block.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Settings */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Настройки</p>
              <ul className="space-y-2">
                {block.settings.map(s => (
                  <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-amber-400/70 mt-0.5 flex-shrink-0">⚙</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step-by-step guide */}
          {block.guide && (
            <div className="bg-primary/5 border border-primary/15 rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center gap-2 px-4 py-3 text-left"
                onClick={() => setGuideOpen(o => !o)}
              >
                <span className="text-primary text-xs font-bold uppercase tracking-wider">📖 Пошаговый гайд: {block.guide.title}</span>
                <CaretDown size={14} className={`text-primary/60 ml-auto transition-transform ${guideOpen ? "rotate-180" : ""}`} />
              </button>
              {guideOpen && (
                <div className="px-4 pb-4 space-y-2 border-t border-primary/10 pt-4">
                  {block.guide.steps.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-5 h-5 rounded-md gradient-purple flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                      <p className={`text-sm ${step.startsWith("<") ? "font-mono text-emerald-400 bg-black/30 px-2 py-1 rounded" : "text-muted-foreground"}`}>{step}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── ARTICLE CONTENT ───────────────────────────────────── */

const CONTENT: Record<string, { title: string; body: React.ReactNode }> = {
  "what-is": {
    title: "Что такое lilluucore?",
    body: (
      <div className="space-y-4">
        <p>lilluucore — это визуальный конструктор сайтов нового поколения. Создавайте профессиональные сайты без знания программирования с помощью удобного drag-and-drop редактора.</p>
        <h3 className="font-bold text-lg text-foreground">Ключевые возможности</h3>
        <ul className="space-y-2">
          {["Drag & drop редактор с 22+ типами блоков", "Поддержка нескольких страниц в одном сайте", "Grid-сетка для создания колоночных макетов", "Встроенная аналитика (просмотры, клики, посетители)", "Публикация на домене *.lilluucore.com", "Поддержка кастомных доменов (Pro и выше)", "Командный доступ (Business)", "ZERO_BLOCK: свободный HTML в sandbox-iframe"].map(f => (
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
        <p>Блок — это основная единица содержимого вашего сайта. Каждый блок выполняет определённую функцию и настраивается независимо. Нажмите на блок ниже, чтобы раскрыть подробное описание, возможности, настройки и пошаговые гайды.</p>
        <div className="flex flex-wrap gap-2 pb-2">
          {["Основные", "Контент", "Маркетинг", "Команда", "Медиа", "Бизнес", "Продвинутые"].map(cat => (
            <span key={cat} className="text-xs px-2.5 py-1 rounded-full bg-white/6 text-white/60 border border-white/10">{cat}</span>
          ))}
        </div>
        <div className="space-y-2">
          {BLOCKS.map(block => <BlockAccordion key={block.key} block={block} />)}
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
        <p>В lilluucore доступно более 22 типов блоков, разделённых на категории:</p>
        {[
          { cat: "Основные", items: ["Hero — главный экран с заголовком и кнопкой CTA", "Header Menu — навигационное меню сайта", "Footer — подвал с контактами и ссылками"] },
          { cat: "Контент", items: ["Features — список преимуществ (иконки + текст)", "Stats — числовые показатели крупным шрифтом", "Text — произвольный текстовый блок", "Gallery — фотогалерея"] },
          { cat: "Маркетинг", items: ["Testimonials — отзывы клиентов", "FAQ — часто задаваемые вопросы", "CTA — призыв к действию с кнопкой", "Pricing — таблица тарифов"] },
          { cat: "Команда", items: ["Team — карточки участников команды", "Coaches — тренеры или специалисты"] },
          { cat: "Медиа", items: ["Video — встроенное видео (YouTube/Vimeo)", "Music Player — плеер треков", "Discography — альбомы и релизы"] },
          { cat: "Бизнес", items: ["Products / Catalog — карточки товаров", "Schedule — расписание занятий", "Contacts — форма обратной связи", "Blog — статьи и новости", "Map — встроенная карта"] },
          { cat: "Продвинутые", items: ["ZERO_BLOCK — произвольный HTML/CSS в sandbox-iframe"] },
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
          { t: "Анимации появления", d: "В поле «Анимация» выберите эффект: fade-up, fade-left, zoom-in и другие. Применяется при прокрутке." },
          { t: "Минимальная высота", d: "Поле «Мин. высота» задаёт минимальный размер блока: авто, 300px, 500px или 100vh." },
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
        <p>Все данные lilluucore хранятся в защищённых дата-центрах с ежедневным резервным копированием.</p>
        {[
          { t: "Дамп памяти", d: "В настройках профиля отображается текущий объём использованной базы данных, статус (OK — всё в норме) и лимит на аккаунт." },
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
          {["Запрещённый контент (насилие, экстремизм, нелегальный контент)", "Нарушение авторских прав и товарных знаков", "Вредоносный код и фишинговые страницы", "Спам, мошенничество и фишинговые сайты", "Нарушение законодательства РФ"].map(f => (
            <li key={f} className="flex items-start gap-2"><span className="text-red-400 mt-1">⚠</span><span className="text-muted-foreground">{f}</span></li>
          ))}
        </ul>

        <h3 className="font-bold text-foreground">Заморозка сайта</h3>
        <div className="p-4 glass rounded-xl border border-blue-500/20 bg-blue-500/5">
          <p className="text-sm text-muted-foreground">При нарушении правил модератор может применить <strong className="text-foreground">заморозку</strong> — временное отключение публичного доступа к сайту. При заморозке:</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {[
              "Ваши данные полностью сохраняются, сайт остаётся в аккаунте",
              "Посетители видят страницу «Сайт заморожен» с указанием причины",
              "Вы получаете уведомление в приложении с причиной и инструкциями",
              "Для разморозки нужно устранить нарушение и написать в поддержку",
            ].map(i => (
              <li key={i} className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">❄</span><span className="text-muted-foreground">{i}</span></li>
            ))}
          </ul>
        </div>

        <h3 className="font-bold text-foreground">Роли в системе модерации</h3>
        <div className="grid grid-cols-1 gap-3">
          {[
            { role: "Пользователь", color: "text-gray-400 border-gray-400/20 bg-gray-400/5", points: ["Создаёт и публикует сайты", "Получает уведомления о нарушениях", "Может написать модератору через чат"] },
            { role: "Модератор", color: "text-blue-400 border-blue-400/20 bg-blue-400/5", points: ["Просматривает все опубликованные сайты", "Замораживает/размораживает сайты", "Общается с пользователями через чат"] },
            { role: "Администратор", color: "text-amber-400 border-amber-400/20 bg-amber-400/5", points: ["Все права модератора", "Управляет пользователями и тарифами", "Видит системную статистику"] },
          ].map(r => (
            <div key={r.role} className={`p-4 rounded-xl border glass ${r.color}`}>
              <p className={`font-bold text-sm mb-2 ${r.color.split(" ")[0]}`}>{r.role}</p>
              <ul className="space-y-1">{r.points.map(p => <li key={p} className="text-muted-foreground text-xs flex items-start gap-1.5"><span>•</span>{p}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="font-bold text-foreground">Процесс обжалования</h3>
        {[
          { n: "1", t: "Прочитайте причину", d: "В уведомлении указана конкретная причина заморозки. Найдите соответствующий блок или страницу на сайте." },
          { n: "2", t: "Устраните нарушение", d: "Удалите или измените контент, нарушающий Пользовательское соглашение. Изменения будут сохранены даже во время заморозки." },
          { n: "3", t: "Напишите в поддержку", d: "Отправьте письмо на support@lilluucore.com с описанием принятых мер. Укажите поддомен сайта и email аккаунта." },
          { n: "4", t: "Дождитесь ответа", d: "Модератор рассмотрит запрос в течение 1–2 рабочих дней и разморозит сайт или укажет на дополнительные нарушения." },
        ].map(step => (
          <div key={step.n} className="flex gap-4 p-4 glass rounded-xl border border-border">
            <div className="gradient-purple w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">{step.n}</div>
            <div><p className="text-foreground font-semibold">{step.t}</p><p className="text-muted-foreground text-sm mt-0.5">{step.d}</p></div>
          </div>
        ))}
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
        <p className="text-muted-foreground text-sm">Нажмите на иконку колокольчика 🔔 в верхнем правом углу. Непрочитанные уведомления отмечены счётчиком.</p>
      </div>
    )
  },
  "preview": {
    title: "Предпросмотр сайта",
    body: (
      <div className="space-y-4">
        <p>После публикации сайта вы можете просмотреть его в режиме предпросмотра — полноэкранное отображение всех блоков, как увидит их посетитель.</p>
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
              const isOpen = openSection === section.id;
              return (
                <div key={section.id}>
                  <button
                    onClick={() => setOpenSection(isOpen ? "" : section.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${isOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}
                  >
                    <section.Icon size={15} weight="light" />
                    <span className="flex-1 text-left">{section.label}</span>
                    {isOpen ? <CaretDown size={13} /> : <CaretRight size={13} />}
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
