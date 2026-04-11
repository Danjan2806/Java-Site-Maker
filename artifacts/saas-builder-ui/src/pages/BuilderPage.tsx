import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { sitesApi, Block, Page, Site } from "@/lib/api";
import {
  ArrowLeft, Eye, Globe, Plus, Settings2, Trash2, ChevronUp, ChevronDown,
  GripVertical, Type, Image, ShoppingBag, Zap, BarChart2, Users,
  MessageSquare, Video, Music, Calendar, Phone, FileText, HelpCircle,
  Star, Layout, Layers, Check, Monitor, Tablet, Smartphone,
  ChevronRight, LayoutTemplate, SplitSquareHorizontal, Rows, Maximize2, X,
  MapPin, Code2, Hash
} from "@/lib/icons";

// ─── Block type definitions ───────────────────────
const BLOCK_CATEGORIES = [
  {
    id: "structure", label: "Структура", icon: Layout,
    blocks: [
      { type: "HEADER_MENU", label: "Шапка сайта", icon: Layout, desc: "Навигационное меню" },
      { type: "FOOTER", label: "Подвал", icon: Rows, desc: "Футер с ссылками" },
    ]
  },
  {
    id: "hero", label: "Главный экран", icon: Maximize2,
    blocks: [
      { type: "HERO", label: "Hero", icon: Maximize2, desc: "Заголовок + CTA кнопка" },
      { type: "CTA", label: "CTA блок", icon: Zap, desc: "Призыв к действию" },
    ]
  },
  {
    id: "content", label: "Контент", icon: Type,
    blocks: [
      { type: "TEXT", label: "Текст", icon: Type, desc: "Заголовок и параграф" },
      { type: "STATS", label: "Статистика", icon: BarChart2, desc: "Ключевые цифры" },
      { type: "FAQ", label: "FAQ", icon: HelpCircle, desc: "Вопросы и ответы" },
      { type: "BLOG", label: "Блог", icon: FileText, desc: "Список статей" },
    ]
  },
  {
    id: "social", label: "Команда и отзывы", icon: Users,
    blocks: [
      { type: "FEATURES", label: "Преимущества", icon: Star, desc: "Иконки с описанием" },
      { type: "TESTIMONIALS", label: "Отзывы", icon: MessageSquare, desc: "Цитаты клиентов" },
      { type: "TEAM", label: "Команда", icon: Users, desc: "Карточки участников" },
      { type: "PRICING", label: "Тарифы", icon: Layers, desc: "Сравнение планов" },
    ]
  },
  {
    id: "media", label: "Медиа", icon: Image,
    blocks: [
      { type: "GALLERY", label: "Галерея", icon: Image, desc: "Сетка изображений" },
      { type: "VIDEO", label: "Видео", icon: Video, desc: "Встроенное видео" },
      { type: "MUSIC_PLAYER", label: "Музыкальный плеер", icon: Music, desc: "Трек с обложкой" },
      { type: "DISCOGRAPHY", label: "Дискография", icon: Music, desc: "Список альбомов" },
    ]
  },
  {
    id: "ecom", label: "E-commerce", icon: ShoppingBag,
    blocks: [
      { type: "PRODUCTS", label: "Товары", icon: ShoppingBag, desc: "Каталог продуктов" },
    ]
  },
  {
    id: "contacts", label: "Контакты и формы", icon: Phone,
    blocks: [
      { type: "CONTACTS", label: "Контакты", icon: Phone, desc: "Адрес, email, карта" },
      { type: "FORM", label: "Форма заявки", icon: MessageSquare, desc: "Сбор заявок" },
      { type: "SCHEDULE", label: "Расписание", icon: Calendar, desc: "Расписание занятий" },
      { type: "COACHES", label: "Тренеры", icon: Users, desc: "Карточки тренеров" },
      { type: "MAP", label: "Карта", icon: MapPin, desc: "Google / Yandex карта" },
    ]
  },
  {
    id: "advanced", label: "Расширенные", icon: Code2,
    blocks: [
      { type: "ZERO_BLOCK", label: "Zero Block", icon: Code2, desc: "Свободный HTML-блок" },
    ]
  },
];

const WIDTH_OPTIONS = [
  { v: 100, label: "1/1" }, { v: 75, label: "3/4" }, { v: 66, label: "2/3" },
  { v: 50, label: "1/2" }, { v: 33, label: "1/3" }, { v: 25, label: "1/4" },
];

function parseContent(block: Block) { try { return JSON.parse(block.content); } catch { return {}; } }
function parseStyles(block: Block) { try { return JSON.parse(block.styles); } catch { return {}; } }
function genRowId() { return "row-" + Math.random().toString(36).slice(2); }

// ─── Block Preview ─────────────────

function BlockPreview({ block }: { block: Block }) {
  const c = parseContent(block);
  const s = parseStyles(block);
  const baseStyle: React.CSSProperties = {};
  if (s.borderRadius) baseStyle.borderRadius = `${s.borderRadius}px`;
  if (s.opacity && s.opacity < 100) baseStyle.opacity = s.opacity / 100;
  if (s.minHeight) baseStyle.minHeight = s.minHeight;

  const bgStyle: React.CSSProperties = {
    ...(s.bgImage
      ? { backgroundImage: `url(${s.bgImage})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" as const }
      : s.bg
        ? s.bg.startsWith("linear") ? { background: s.bg } : { backgroundColor: s.bg }
        : { backgroundColor: "#0f0f23" }),
    ...baseStyle,
  };

  switch (block.type) {
    case "HERO":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-12 px-8 flex flex-col items-center text-center">
          <div className="text-2xl font-black mb-3 leading-tight">{c.title || "Заголовок"}</div>
          <div className="text-sm opacity-60 mb-6 max-w-sm">{c.subtitle || "Подзаголовок"}</div>
          <div className="flex gap-3">
            <span className="text-sm px-6 py-2 rounded-lg font-semibold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.cta || "Начать"}</span>
            {c.ctaSecondary && <span className="text-sm px-6 py-2 rounded-lg border border-white/20">{c.ctaSecondary}</span>}
          </div>
        </div>
      );
    case "FEATURES":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-2">{c.title}</div>
          <div className="text-sm opacity-50 text-center mb-5">{c.subtitle}</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min((c.items || []).length || 1, s.columns || 3)}, 1fr)` }}>
            {(c.items || []).slice(0, 6).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 text-center">
                {it.iconUrl ? (
                  <img src={it.iconUrl} className="w-8 h-8 mx-auto mb-2 object-contain" />
                ) : (
                  <div className="w-8 h-8 bg-purple-600/30 rounded-lg mx-auto mb-2 flex items-center justify-center text-purple-400 text-base">{it.icon || "◆"}</div>
                )}
                <div className="text-xs font-bold mb-1">{it.title}</div>
                <div className="text-xs opacity-50">{it.desc}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "PRICING":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-1">{c.title}</div>
          <div className="text-sm opacity-50 text-center mb-5">{c.subtitle}</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${(c.plans || []).length}, 1fr)` }}>
            {(c.plans || []).map((p: any, i: number) => (
              <div key={i} className={`rounded-xl p-4 ${p.highlighted ? "bg-purple-600 ring-2 ring-purple-400" : "bg-white/6"}`}>
                <div className="text-xs font-semibold opacity-60 mb-1">{p.name}</div>
                <div className="text-2xl font-black">{p.price}</div>
                <div className="text-xs opacity-40">/{p.period}</div>
                <div className="mt-3 space-y-1">
                  {(p.features || []).map((f: string, j: number) => <div key={j} className="text-xs opacity-70">✓ {f}</div>)}
                </div>
                <div className={`mt-3 text-xs text-center py-1.5 rounded-lg font-semibold ${p.highlighted ? "bg-white text-purple-700" : "bg-white/10"}`}>{p.cta}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "TESTIMONIALS":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#cbd5e1" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-1">{c.title}</div>
          {c.subtitle && <div className="text-sm opacity-50 text-center mb-5">{c.subtitle}</div>}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {(c.items || []).slice(0, 4).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="text-yellow-400 text-xs mb-2">★★★★★</div>
                <div className="text-sm italic mb-3 opacity-80">"{it.text}"</div>
                <div className="flex items-center gap-2 mt-2">
                  {it.avatar ? (
                    <img src={it.avatar} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-purple-600/30 flex items-center justify-center text-xs font-bold text-purple-300 flex-shrink-0">{(it.author || "?")[0]}</div>
                  )}
                  <div>
                    <div className="text-xs font-semibold">{it.author}</div>
                    <div className="text-xs opacity-40">{it.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "STATS":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-5">{c.title}</div>
          <div className="grid grid-cols-4 gap-3">
            {(c.items || []).map((it: any, i: number) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-purple-400 mb-1">{it.value}</div>
                <div className="text-xs opacity-50">{it.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "TEAM":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-1">{c.title}</div>
          {c.subtitle && <div className="text-sm opacity-50 text-center mb-4">{c.subtitle}</div>}
          <div className="flex gap-3 justify-center mt-4">
            {(c.members || []).slice(0, 4).map((m: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-xl p-4 text-center flex-1 max-w-[150px]">
                {m.avatar ? (
                  <img src={m.avatar} className="w-14 h-14 rounded-full object-cover mx-auto mb-2" />
                ) : (
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg">{(m.name || "?")[0]}</div>
                )}
                <div className="text-xs font-semibold">{m.name}</div>
                <div className="text-xs opacity-40 mt-0.5">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "FAQ":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-8">
          <div className="text-base font-bold mb-5">{c.title}</div>
          <div className="space-y-3">
            {(c.items || []).slice(0, 4).map((it: any, i: number) => (
              <div key={i} className="border border-white/8 rounded-xl p-3">
                <div className="text-sm font-semibold flex justify-between items-center">{it.q}<span className="text-purple-400">+</span></div>
                <div className="text-xs opacity-50 mt-1">{it.a}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "CTA":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-12 px-8 flex flex-col items-center text-center">
          <div className="text-2xl font-black mb-2">{c.title}</div>
          <div className="text-sm opacity-60 mb-6">{c.subtitle}</div>
          <div className="flex gap-3">
            <span className="text-sm px-6 py-2 bg-white text-purple-700 rounded-lg font-bold">{c.cta}</span>
            {c.ctaSecondary && <span className="text-sm px-6 py-2 border border-white/40 rounded-lg">{c.ctaSecondary}</span>}
          </div>
        </div>
      );
    case "TEXT":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0", textAlign: (s.align as any) || "left" }} className="w-full py-8 px-8">
          <div className="text-xl font-bold mb-3">{c.title}</div>
          <div className="text-sm opacity-60 leading-relaxed">{c.body}</div>
          {c.link && <a href={c.link} className="text-sm text-purple-400 mt-3 inline-flex items-center gap-1 font-semibold">{c.linkLabel || "Подробнее"} →</a>}
        </div>
      );
    case "GALLERY": {
      const allImages: { url: string; caption?: string }[] = [
        ...(c.galleryItems || []).filter((g: any) => g.url),
        ...(c.images || []).map((url: string) => ({ url })),
      ];
      const cols = c.columns || 3;
      return (
        <div style={bgStyle} className="w-full py-8 px-6">
          <div style={{ color: s.textColor || "#fff" }} className="text-base font-bold text-center mb-5">{c.title}</div>
          {allImages.length > 0 ? (
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
              {allImages.slice(0, 12).map((img, i: number) => (
                <div key={i}>
                  <img src={img.url} className="w-full h-24 object-cover rounded-lg" />
                  {img.caption && <div style={{ color: s.textColor || "#fff" }} className="text-xs opacity-50 text-center mt-1">{img.caption}</div>}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
              {Array.from({ length: cols }).map((_, i) => (
                <div key={i} className="h-24 bg-white/5 rounded-xl border border-dashed border-white/10 flex flex-col items-center justify-center gap-1">
                  <Image size={18} className="text-white/20" />
                  <span className="text-xs text-white/20">Изображение</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    case "VIDEO":
      return (
        <div style={bgStyle} className="w-full py-8 px-6">
          <div style={{ color: s.textColor || "#fff" }} className="text-base font-bold text-center mb-3">{c.title}</div>
          <div className="bg-black/50 rounded-xl overflow-hidden" style={{ paddingTop: "42%" , position: "relative" }}>
            {c.url
              ? <iframe src={c.url} className="absolute inset-0 w-full h-full" allowFullScreen />
              : <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 gap-2"><Video size={32} /><span className="text-xs">Вставьте URL видео</span></div>
            }
          </div>
          {c.description && <div style={{ color: s.textColor || "#fff" }} className="text-sm opacity-60 text-center mt-3 max-w-lg mx-auto">{c.description}</div>}
        </div>
      );
    case "PRODUCTS":
      return (
        <div style={bgStyle} className="w-full py-8 px-6">
          <div style={{ color: s.textColor || "#fff" }} className="text-base font-bold text-center mb-2">{c.title}</div>
          <div style={{ color: s.textColor || "#fff" }} className="text-sm opacity-50 text-center mb-5">{c.subtitle}</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min((c.items||[]).length, s.columns||3)}, 1fr)` }}>
            {(c.items || []).slice(0, 6).map((p: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition">
                <div className="h-28 bg-white/4 flex items-center justify-center border-b border-white/5">
                  {p.image ? <img src={p.image} className="w-full h-full object-cover" /> : <ShoppingBag size={24} className="text-white/15" />}
                </div>
                <div className="p-3">
                  {p.badge && <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full font-semibold mb-2 inline-block">{p.badge}</span>}
                  <div style={{ color: s.textColor || "#fff" }} className="text-sm font-semibold">{p.name}</div>
                  <div className="text-purple-400 font-bold text-base">{p.price}</div>
                  <div className="mt-2 text-xs py-1.5 bg-purple-600 text-white rounded-lg text-center font-semibold cursor-pointer">В корзину</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "CONTACTS":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-8">
          <div className="text-base font-bold mb-2">{c.title}</div>
          <div className="text-sm opacity-50 mb-5">{c.subtitle}</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              {c.email && <div className="flex items-center gap-2 text-sm"><span className="text-purple-400">✉</span>{c.email}</div>}
              {c.phone && <div className="flex items-center gap-2 text-sm"><span className="text-purple-400">☎</span>{c.phone}</div>}
              {c.address && <div className="flex items-center gap-2 text-sm"><span className="text-purple-400">📍</span>{c.address}</div>}
              {c.telegram && <div className="flex items-center gap-2 text-sm"><span className="text-purple-400">✈</span>{c.telegram}</div>}
            </div>
          </div>
        </div>
      );
    case "FORM":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-8">
          <div className="text-base font-bold mb-5">{c.title}</div>
          <div className="space-y-3">
            {(c.fields || []).slice(0, 3).map((f: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl px-4 py-2.5 text-sm opacity-50 border border-white/8">{f.placeholder || f.label}</div>
            ))}
            <div className="text-sm text-center py-2.5 rounded-xl font-semibold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.ctaLabel}</div>
          </div>
        </div>
      );
    case "HEADER_MENU":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full px-8 py-4 flex items-center justify-between border-b border-white/5">
          <div className="text-base font-bold">{c.logo}</div>
          <div className="flex gap-5">
            {(c.links || []).slice(0, 6).map((l: any, i: number) => (
              <span key={i} className={`text-sm ${l.active ? "text-purple-400 font-semibold" : "opacity-60 hover:opacity-100"} cursor-pointer transition`}>{l.label}</span>
            ))}
          </div>
          {!c.hideCta && <span className="text-sm px-4 py-1.5 rounded-lg font-semibold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.cta}</span>}
        </div>
      );
    case "FOOTER":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#475569" }} className="w-full py-8 px-8">
          <div className="flex flex-col sm:flex-row justify-between gap-6 mb-6">
            <div>
              <div className="text-sm font-bold text-white/60 mb-1">{c.company}</div>
              <div className="text-xs opacity-50">{c.slogan}</div>
            </div>
            <div className="flex gap-4 flex-wrap">
              {(c.links || []).map((l: any, i: number) => <span key={i} className="text-xs hover:text-white/70 cursor-pointer transition">{l.label}</span>)}
            </div>
          </div>
          <div className="border-t border-white/5 pt-4 text-xs opacity-40">{c.copyright}</div>
        </div>
      );
    case "SCHEDULE":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-8">
          <div className="text-base font-bold mb-5">{c.title}</div>
          <div className="space-y-2">
            {(c.items || []).map((it: any, i: number) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-white/8">
                <div className="text-sm font-semibold">{it.type}</div>
                <div className="text-xs opacity-50">{it.trainer}</div>
                <div className="text-xs opacity-60">{it.day}</div>
                <div className="text-xs text-purple-400 font-semibold">{it.time}</div>
                <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-0.5 rounded-full">Записаться</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "BLOG":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-6">
          <div className="text-base font-bold mb-2">{c.title}</div>
          <div className="text-sm opacity-50 mb-5">{c.subtitle}</div>
          <div className="grid grid-cols-2 gap-3">
            {(c.items || []).slice(0, 4).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl overflow-hidden border border-white/5">
                <div className="h-24 bg-white/4 border-b border-white/5 flex items-center justify-center overflow-hidden">
                  {it.image ? (
                    <img src={it.image} className="w-full h-full object-cover" />
                  ) : (
                    <FileText size={20} className="text-white/15" />
                  )}
                </div>
                <div className="p-3">
                  <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-0.5 rounded-full font-semibold">{it.tag}</span>
                  <div className="text-xs font-bold mt-2">{it.title}</div>
                  {it.preview && <div className="text-xs opacity-40 mt-1 line-clamp-2">{it.preview}</div>}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs opacity-40">{it.date}</span>
                    <span className="text-xs text-purple-400 font-semibold">Читать →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "MUSIC_PLAYER":
      const mp = c;
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#f1f5f9" }} className="w-full py-8 px-8 flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl flex items-center justify-center flex-shrink-0">
            <Music size={28} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="text-base font-bold">{mp.title}</div>
            <div className="text-sm opacity-60">{mp.artist} · {mp.album}</div>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-1 flex-1 bg-white/10 rounded-full"><div className="h-full w-1/3 bg-purple-400 rounded-full" /></div>
              <span className="text-xs opacity-40">1:23</span>
            </div>
            <div className="flex gap-2 mt-3">
              {mp.spotifyUrl && <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg">Spotify</span>}
              {mp.youtubeUrl && <span className="text-xs bg-red-600 text-white px-2 py-1 rounded-lg">YouTube</span>}
            </div>
          </div>
        </div>
      );
    case "DISCOGRAPHY":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-6">
          <div className="text-base font-bold mb-5">{c.title}</div>
          <div className="grid grid-cols-3 gap-3">
            {(c.albums || []).map((a: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-xl overflow-hidden">
                <div className="h-24 bg-gradient-to-br from-purple-800 to-indigo-900 flex items-center justify-center">
                  {a.cover ? <img src={a.cover} className="w-full h-full object-cover" /> : <Music size={24} className="text-white/30" />}
                </div>
                <div className="p-2">
                  <div className="text-xs font-bold">{a.title}</div>
                  <div className="text-xs opacity-40">{a.year} · {a.tracks} треков</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "COACHES":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-8 px-6">
          <div className="text-base font-bold text-center mb-5">{c.title}</div>
          <div className="grid grid-cols-3 gap-3">
            {(c.members || []).map((m: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-xl p-4 text-center">
                {m.avatar ? (
                  <img src={m.avatar} className="w-14 h-14 rounded-full object-cover mx-auto mb-3" />
                ) : (
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-lg font-bold">{(m.name || "?")[0]}</div>
                )}
                <div className="text-sm font-bold">{m.name}</div>
                <div className="text-xs opacity-50">{m.role}</div>
                <div className="text-xs opacity-40 mt-1">{m.bio}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "MAP":
      return (
        <div style={bgStyle} className="w-full py-8 px-6">
          {c.title && <div style={{ color: s.textColor || "#fff" }} className="text-base font-bold text-center mb-3">{c.title}</div>}
          <div className="bg-black/30 rounded-xl overflow-hidden" style={{ height: c.height || "300px" }}>
            {c.embedUrl ? (
              <iframe src={c.embedUrl} className="w-full h-full border-0" allowFullScreen loading="lazy" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/20 gap-2">
                <MapPin size={32} />
                <span className="text-xs">Вставьте URL карты (Google Maps / Yandex)</span>
              </div>
            )}
          </div>
        </div>
      );
    case "ZERO_BLOCK":
      return (
        <div style={{ ...bgStyle, minHeight: c.height || "400px" }} className="w-full relative">
          {c.html ? (
            <iframe
              srcDoc={`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:sans-serif;color:#fff;background:transparent}</style></head><body>${c.html}</body></html>`}
              sandbox="allow-same-origin"
              className="w-full border-0"
              style={{ minHeight: c.height || "400px" }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-white/20 gap-2">
              <Code2 size={32} />
              <span className="text-sm">Zero Block — свободный HTML</span>
              <span className="text-xs opacity-50">Вставьте HTML-код в настройках</span>
            </div>
          )}
        </div>
      );
    default:
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-8 px-6 text-center">
          <div className="text-sm opacity-40">{block.type}</div>
        </div>
      );
  }
}

// ─── Settings Panel ────────────────────────────────

const BLOCK_LABEL: Record<string, string> = {
  HERO: "Главный экран", CTA: "Призыв к действию", TEXT: "Текстовый блок", HEADER_MENU: "Шапка сайта",
  FOOTER: "Подвал", FEATURES: "Преимущества", STATS: "Статистика", TESTIMONIALS: "Отзывы",
  FAQ: "FAQ", TEAM: "Команда", PRICING: "Тарифы", PRODUCTS: "Товары", GALLERY: "Галерея",
  VIDEO: "Видео", MUSIC_PLAYER: "Плеер", DISCOGRAPHY: "Дискография", SCHEDULE: "Расписание",
  COACHES: "Тренеры", CONTACTS: "Контакты", FORM: "Форма заявки", BLOG: "Блог",
  ZERO_BLOCK: "Zero Block", MAP: "Карта",
};

function SettingsPanel({ block, siteId, onUpdate, onDelete, onMoveUp, onMoveDown, onAddColumn, blocks, pages }: {
  block: Block; siteId: string;
  onUpdate: (b: Block) => void; onDelete: () => void;
  onMoveUp: () => void; onMoveDown: () => void; onAddColumn: () => void;
  blocks: Block[]; pages: Page[];
}) {
  const [c, setC_] = useState(() => parseContent(block));
  const [s, setS_] = useState(() => parseStyles(block));
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const cRef = useRef(c);
  const sRef = useRef(s);

  useEffect(() => {
    const nc = parseContent(block); const ns = parseStyles(block);
    cRef.current = nc; sRef.current = ns;
    setC_(nc); setS_(ns); setDirty(false);
  }, [block.id]);

  const setC = (v: any) => { cRef.current = v; setC_(v); setDirty(true); };
  const setS = (v: any) => { sRef.current = v; setS_(v); setDirty(true); };
  const uc = (k: string, v: any) => setC({ ...cRef.current, [k]: v });
  const us = (k: string, v: any) => setS({ ...sRef.current, [k]: v });

  const setWidth = async (w: number) => {
    onUpdate({ ...block, width: w });
    await sitesApi.updateBlock(siteId, block.id, { width: w });
  };

  const save = async () => {
    setSaving(true);
    try {
      const updated = await sitesApi.updateBlock(siteId, block.id, { content: JSON.stringify(cRef.current), styles: JSON.stringify(sRef.current), width: block.width });
      onUpdate(updated); setDirty(false);
    } finally { setSaving(false); }
  };

  const blocksInRow = block.rowId ? blocks.filter(b => b.rowId === block.rowId) : [block];
  const canAdd = blocksInRow.length < 4;

  // ── Field helpers ──────────────────────────────────────────────────
  const F = (label: string, val: any, onChange: (v: any) => void, type = "text") => (
    <div>
      <label className="text-[11px] text-muted-foreground font-medium block mb-1">{label}</label>
      {type === "textarea"
        ? <textarea value={val || ""} onChange={e => onChange(e.target.value)} rows={3}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:border-primary" />
        : <input type={type} value={val || ""} onChange={e => onChange(e.target.value)}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary" />
      }
    </div>
  );

  const CF = (label: string, val: any, onChange: (v: any) => void) => (
    <div>
      <label className="text-[11px] text-muted-foreground font-medium block mb-1">{label}</label>
      <div className="flex gap-2 items-center">
        <input type="color" value={val && !val.startsWith("linear") ? val : "#1a1a2e"} onChange={e => onChange(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-border flex-shrink-0" />
        <input type="text" value={val || ""} onChange={e => onChange(e.target.value)} className="flex-1 bg-secondary border border-border rounded-lg px-2 py-1.5 text-xs text-foreground focus:outline-none" />
      </div>
    </div>
  );

  const PP = (label: string, val: any, onChange: (v: any) => void) => (
    <div>
      <label className="text-[11px] text-muted-foreground font-medium block mb-1">{label}</label>
      <div className="flex gap-1">
        <input type="text" value={val || ""} onChange={e => onChange(e.target.value)}
          className="flex-1 bg-secondary border border-border rounded-lg px-2.5 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary" placeholder="https://" />
        {pages.length > 0 && (
          <select onChange={e => { if (e.target.value) onChange(e.target.value); e.target.value = ""; }}
            className="bg-secondary border border-border rounded-lg px-1 py-1.5 text-xs text-foreground cursor-pointer" defaultValue="">
            <option value="" disabled>📄</option>
            {pages.map(p => <option key={p.id} value={"/" + (p.slug || p.id)}>{p.name}</option>)}
          </select>
        )}
      </div>
    </div>
  );

  // ── Generic items list editor ──────────────────────────────────────
  const Items = (key: string, label: string, emptyItem: any, fields: [string, string, string?][]) => {
    const items: any[] = c[key] || [];
    const upd = (next: any[]) => uc(key, next);
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] text-muted-foreground font-medium">{label}</label>
          <button onClick={() => upd([...items, { ...emptyItem }])}
            className="text-xs text-primary px-2 py-0.5 rounded border border-primary/30 hover:bg-primary/10 transition">+ Добавить</button>
        </div>
        {items.map((item, idx) => (
          <div key={idx} className="bg-secondary/40 border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-2.5 py-1.5 bg-secondary/60 border-b border-border">
              <span className="text-[11px] font-semibold text-foreground">{label} {idx + 1}</span>
              <button onClick={() => upd(items.filter((_, i) => i !== idx))} className="text-red-400 text-xs hover:text-red-300 leading-none">✕</button>
            </div>
            <div className="p-2.5 space-y-2">
              {fields.map(([fk, fl, ft = "text"]) => (
                <div key={fk}>
                  <label className="text-[10px] text-muted-foreground block mb-0.5">{fl}</label>
                  {ft === "textarea"
                    ? <textarea value={item[fk] || ""} onChange={e => { const n = [...items]; n[idx] = { ...n[idx], [fk]: e.target.value }; upd(n); }} rows={2}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground resize-none focus:outline-none focus:border-primary" />
                    : ft === "checkbox"
                    ? <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!item[fk]} onChange={e => { const n = [...items]; n[idx] = { ...n[idx], [fk]: e.target.checked }; upd(n); }} className="rounded" />
                        <span className="text-xs text-muted-foreground">Включить</span>
                      </label>
                    : <input type={ft} value={item[fk] || ""} onChange={e => { const n = [...items]; n[idx] = { ...n[idx], [fk]: e.target.value }; upd(n); }}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:border-primary" />
                  }
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border flex-shrink-0">
        <span className="text-sm font-bold text-foreground">{BLOCK_LABEL[block.type] || block.type}</span>
        {dirty
          ? <span className="text-[11px] text-amber-400 font-medium flex items-center gap-1">● Не сохранено</span>
          : <span className="text-[11px] text-green-400 flex items-center gap-1"><Check size={11} /> Сохранено</span>
        }
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Width grid - hide for full-width structure blocks */}
        {block.type !== "HEADER_MENU" && block.type !== "FOOTER" && (
          <>
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1.5">Ширина колонки</label>
              <div className="grid grid-cols-3 gap-1">
                {WIDTH_OPTIONS.map(o => (
                  <button key={o.v} onClick={() => setWidth(o.v)}
                    className={`text-xs py-1.5 rounded-lg border transition font-mono font-semibold ${block.width === o.v ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={onAddColumn} disabled={!canAdd}
              className="w-full flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg border border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition disabled:opacity-30 disabled:cursor-not-allowed">
              <SplitSquareHorizontal size={12} /> Добавить колонку рядом
            </button>
          </>
        )}

        {/* Block anchor ID */}
        <div>
          <label className="text-[11px] text-muted-foreground font-medium block mb-1 flex items-center gap-1"><Hash size={10} /> Якорь (ID блока)</label>
          <input value={s.anchorId || ""} onChange={e => us("anchorId", e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-mono"
            placeholder="например: about-us" />
          {s.anchorId && <p className="text-[10px] text-muted-foreground mt-1">Ссылка: #{s.anchorId}</p>}
        </div>

        {/* ═══ CONTENT ═══ */}
        <div className="border-t border-border pt-3 space-y-3">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Контент</p>

          {/* HERO / CTA */}
          {(block.type === "HERO" || block.type === "CTA") && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v), "textarea")}
            {F("Текст кнопки 1", c.cta, v => uc("cta", v))}
            {PP("Ссылка кнопки 1", c.ctaUrl, v => uc("ctaUrl", v))}
            {F("Текст кнопки 2", c.ctaSecondary, v => uc("ctaSecondary", v))}
            {PP("Ссылка кнопки 2", c.ctaSecondaryUrl, v => uc("ctaSecondaryUrl", v))}
          </>}

          {/* TEXT */}
          {block.type === "TEXT" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Текст", c.body, v => uc("body", v), "textarea")}
            {F("Текст ссылки", c.linkLabel, v => uc("linkLabel", v))}
            {PP("URL ссылки", c.link, v => uc("link", v))}
          </>}

          {/* HEADER_MENU */}
          {block.type === "HEADER_MENU" && <>
            {F("Логотип / название", c.logo, v => uc("logo", v))}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] text-muted-foreground font-medium">Пункты меню</label>
                <button onClick={() => uc("links", [...(c.links||[]), { label: "Страница", url: "#", active: false }])}
                  className="text-xs text-primary px-2 py-0.5 rounded border border-primary/30 hover:bg-primary/10 transition">+ Добавить</button>
              </div>
              {(c.links || []).map((link: any, idx: number) => (
                <div key={idx} className="bg-secondary/40 border border-border rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-secondary/60 border-b border-border">
                    <span className="text-[11px] font-semibold text-foreground">{link.label || `Пункт ${idx+1}`}</span>
                    <button onClick={() => { const n=[...(c.links||[])]; n.splice(idx,1); uc("links",n); }} className="text-red-400 text-xs hover:text-red-300">✕</button>
                  </div>
                  <div className="p-2.5 space-y-2">
                    <div>
                      <label className="text-[10px] text-muted-foreground block mb-0.5">Название</label>
                      <input value={link.label||""} onChange={e => { const n=[...(c.links||[])]; n[idx]={...n[idx], label: e.target.value}; uc("links",n); }}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="text-[10px] text-muted-foreground block mb-0.5">Ссылка</label>
                      <div className="flex gap-1">
                        <input value={link.url||""} onChange={e => { const n=[...(c.links||[])]; n[idx]={...n[idx], url: e.target.value}; uc("links",n); }}
                          className="flex-1 bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:border-primary" placeholder="https:// или #anchor" />
                        {pages.length > 0 && (
                          <select onChange={e => { if (!e.target.value) return; const n=[...(c.links||[])]; n[idx]={...n[idx], url: e.target.value}; uc("links",n); e.target.value=""; }}
                            className="bg-secondary border border-border rounded-lg px-1 py-1 text-xs text-foreground cursor-pointer" defaultValue="">
                            <option value="" disabled>📄</option>
                            {pages.map(p => <option key={p.id} value={"/" + (p.slug || p.id)}>{p.name}</option>)}
                            {blocks.filter(b => { const bs = parseStyles(b); return bs.anchorId; }).map(b => {
                              const bs = parseStyles(b);
                              return <option key={b.id} value={`#${bs.anchorId}`}>#{bs.anchorId}</option>;
                            })}
                          </select>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {F("Кнопка CTA", c.cta, v => uc("cta", v))}
            {PP("Ссылка CTA", c.ctaUrl, v => uc("ctaUrl", v))}
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={c.hideCta === true} onChange={e => uc("hideCta", e.target.checked)} className="rounded" />
              <span className="text-xs text-muted-foreground">Скрыть кнопку CTA</span>
            </label>
          </>}

          {/* FOOTER */}
          {block.type === "FOOTER" && <>
            {F("Название компании", c.company, v => uc("company", v))}
            {F("Слоган", c.slogan, v => uc("slogan", v))}
            {F("Copyright", c.copyright, v => uc("copyright", v))}
            {Items("links", "Ссылки в подвале", { label: "Страница", url: "#" },
              [["label", "Название"], ["url", "URL"]]
            )}
          </>}

          {/* FEATURES */}
          {block.type === "FEATURES" && <>
            {F("Заголовок секции", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Преимущества", { icon: "⭐", title: "Преимущество", desc: "Описание", iconUrl: "" },
              [["icon", "Иконка (emoji)"], ["iconUrl", "Или URL картинки"], ["title", "Заголовок"], ["desc", "Описание", "textarea"]]
            )}
          </>}

          {/* STATS */}
          {block.type === "STATS" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Показатели", { value: "100+", label: "Клиентов" },
              [["value", "Значение (100+, 99%)"], ["label", "Подпись"]]
            )}
          </>}

          {/* TESTIMONIALS */}
          {block.type === "TESTIMONIALS" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Отзывы", { text: "Отличный сервис!", author: "Имя Фамилия", role: "Должность, Компания", avatar: "" },
              [["text", "Текст отзыва", "textarea"], ["author", "Автор"], ["role", "Должность / компания"], ["avatar", "Фото (URL)"]]
            )}
          </>}

          {/* FAQ */}
          {block.type === "FAQ" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Вопросы и ответы", { q: "Вопрос?", a: "Ответ" },
              [["q", "Вопрос"], ["a", "Ответ", "textarea"]]
            )}
          </>}

          {/* TEAM */}
          {block.type === "TEAM" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("members", "Участники команды", { name: "Имя", role: "Должность", bio: "О сотруднике", avatar: "", linkedin: "" },
              [["name", "Имя"], ["role", "Должность"], ["bio", "О сотруднике", "textarea"], ["avatar", "Фото (URL)"], ["linkedin", "LinkedIn URL"]]
            )}
          </>}

          {/* PRICING */}
          {block.type === "PRICING" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] text-muted-foreground font-medium">Тарифные планы</label>
                <button onClick={() => uc("plans", [...(c.plans||[]), { name: "Новый", price: "0₽", period: "мес", cta: "Выбрать", features: ["Функция 1"], highlighted: false }])}
                  className="text-xs text-primary px-2 py-0.5 rounded border border-primary/30 hover:bg-primary/10 transition">+ Добавить</button>
              </div>
              {(c.plans || []).map((plan: any, idx: number) => (
                <div key={idx} className="bg-secondary/40 border border-border rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-secondary/60 border-b border-border">
                    <span className="text-[11px] font-semibold text-foreground">{plan.name || `Тариф ${idx+1}`}</span>
                    <button onClick={() => { const p=[...(c.plans||[])]; p.splice(idx,1); uc("plans",p); }} className="text-red-400 text-xs hover:text-red-300">✕</button>
                  </div>
                  <div className="p-2.5 space-y-2">
                    {[["name","Название"],["price","Цена (1990₽)"],["period","Период (мес)"],["cta","Кнопка"]].map(([fk,fl])=>(
                      <div key={fk}>
                        <label className="text-[10px] text-muted-foreground block mb-0.5">{fl}</label>
                        <input value={plan[fk]||""} onChange={e=>{const p=[...(c.plans||[])];p[idx]={...p[idx],[fk]:e.target.value};uc("plans",p);}}
                          className="w-full bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:border-primary"/>
                      </div>
                    ))}
                    <div>
                      <label className="text-[10px] text-muted-foreground block mb-0.5">Функции (каждая с новой строки)</label>
                      <textarea value={(plan.features||[]).join("\n")} onChange={e=>{const p=[...(c.plans||[])];p[idx]={...p[idx],features:e.target.value.split("\n")};uc("plans",p);}} rows={3}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1 text-xs text-foreground resize-none focus:outline-none focus:border-primary"/>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={!!plan.highlighted} onChange={e=>{const p=[...(c.plans||[])];p[idx]={...p[idx],highlighted:e.target.checked};uc("plans",p);}} className="rounded"/>
                      <span className="text-xs text-muted-foreground">Выделить (рекомендуемый)</span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </>}

          {/* PRODUCTS */}
          {block.type === "PRODUCTS" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Товары", { name: "Новый товар", price: "0₽", image: "", badge: "", description: "" },
              [["name","Название"],["price","Цена"],["description","Описание","textarea"],["image","URL изображения"],["badge","Бейдж (Хит, Новинка)"]]
            )}
          </>}

          {/* GALLERY */}
          {block.type === "GALLERY" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("galleryItems", "Изображения", { url: "", caption: "" },
              [["url", "URL изображения"], ["caption", "Подпись (необязательно)"]]
            )}
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Или вставьте URL (каждый с новой строки)</label>
              <textarea value={(c.images || []).join("\n")} onChange={e => uc("images", e.target.value.split("\n").filter(Boolean))} rows={3}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:border-primary"
                placeholder="https://example.com/photo1.jpg" />
            </div>
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Колонок в сетке</label>
              <div className="flex gap-1">
                {[2,3,4,5].map(n => (
                  <button key={n} onClick={() => uc("columns", n)}
                    className={`flex-1 text-xs py-1.5 rounded-lg border transition font-mono ${(c.columns||3)===n?"border-primary bg-primary/15 text-primary":"border-border text-muted-foreground"}`}>{n}</button>
                ))}
              </div>
            </div>
          </>}

          {/* VIDEO */}
          {block.type === "VIDEO" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("YouTube / Vimeo Embed URL", c.url, v => uc("url", v))}
            {F("Описание под видео", c.description, v => uc("description", v), "textarea")}
          </>}

          {/* MUSIC_PLAYER */}
          {block.type === "MUSIC_PLAYER" && <>
            {F("Название трека", c.title, v => uc("title", v))}
            {F("Исполнитель", c.artist, v => uc("artist", v))}
            {F("Альбом", c.album, v => uc("album", v))}
            {F("Обложка (URL)", c.coverUrl, v => uc("coverUrl", v))}
            {F("Spotify URL", c.spotifyUrl, v => uc("spotifyUrl", v))}
            {F("YouTube URL", c.youtubeUrl, v => uc("youtubeUrl", v))}
            {F("Apple Music URL", c.appleUrl, v => uc("appleUrl", v))}
          </>}

          {/* DISCOGRAPHY */}
          {block.type === "DISCOGRAPHY" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {Items("albums", "Альбомы", { title: "Новый альбом", year: "2025", cover: "", tracks: "10", spotifyUrl: "" },
              [["title","Название альбома"],["year","Год"],["tracks","Кол-во треков"],["cover","Обложка (URL)"],["spotifyUrl","Spotify URL"]]
            )}
          </>}

          {/* SCHEDULE */}
          {block.type === "SCHEDULE" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Занятия", { day: "Пн, Ср, Пт", time: "10:00–12:00", type: "Занятие", trainer: "Тренер", ctaUrl: "#" },
              [["type","Тип занятия"],["day","Дни"],["time","Время"],["trainer","Тренер"],["ctaUrl","Ссылка для записи"]]
            )}
          </>}

          {/* COACHES */}
          {block.type === "COACHES" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("members", "Тренеры", { name: "Тренер", role: "Специализация", bio: "О тренере", avatar: "", instagram: "" },
              [["name","Имя"],["role","Специализация"],["bio","Краткое bio","textarea"],["avatar","Фото (URL)"],["instagram","Instagram"]]
            )}
          </>}

          {/* CONTACTS */}
          {block.type === "CONTACTS" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v), "textarea")}
            {F("Email", c.email, v => uc("email", v))}
            {F("Телефон", c.phone, v => uc("phone", v))}
            {F("Адрес", c.address, v => uc("address", v))}
            {F("Telegram", c.telegram, v => uc("telegram", v))}
            {F("WhatsApp", c.whatsapp, v => uc("whatsapp", v))}
          </>}

          {/* FORM */}
          {block.type === "FORM" && <>
            {F("Заголовок формы", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("fields", "Поля формы", { label: "Поле", type: "text", placeholder: "Введите...", required: false },
              [["label","Название поля"],["placeholder","Placeholder"],["type","Тип (text, email, tel, textarea)"]]
            )}
            {F("Текст кнопки", c.ctaLabel, v => uc("ctaLabel", v))}
            {F("Сообщение при успехе", c.successText, v => uc("successText", v))}
          </>}

          {/* BLOG */}
          {block.type === "BLOG" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Подзаголовок", c.subtitle, v => uc("subtitle", v))}
            {Items("items", "Статьи", { title: "Заголовок статьи", date: "01.01.2025", tag: "Категория", preview: "Описание...", image: "", url: "#" },
              [["title","Заголовок"],["date","Дата"],["tag","Тег/категория"],["preview","Краткое описание","textarea"],["image","Фото (URL)"],["url","Ссылка"]]
            )}
          </>}

          {/* MAP */}
          {block.type === "MAP" && <>
            {F("Заголовок", c.title, v => uc("title", v))}
            {F("Embed URL карты", c.embedUrl, v => uc("embedUrl", v))}
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Высота карты</label>
              <div className="flex gap-1">
                {["200px","300px","400px","500px"].map(h => (
                  <button key={h} onClick={() => uc("height", h)}
                    className={`flex-1 text-xs py-1.5 rounded-lg border transition ${(c.height||"300px")===h ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>{h}</button>
                ))}
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground">Откройте Google Maps → Поделиться → Встроить карту → скопируйте URL из src=""</p>
          </>}

          {/* ZERO BLOCK */}
          {block.type === "ZERO_BLOCK" && <>
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">HTML-код</label>
              <textarea value={c.html || ""} onChange={e => uc("html", e.target.value)} rows={12}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground font-mono resize-none focus:outline-none focus:border-primary"
                placeholder="<div style='padding:40px;text-align:center'>&#10;  <h2>Заголовок</h2>&#10;  <p>Текст</p>&#10;</div>" />
            </div>
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Высота блока</label>
              <input value={c.height || "400px"} onChange={e => uc("height", e.target.value)}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                placeholder="400px" />
            </div>
          </>}
        </div>

        {/* ═══ STYLES ═══ */}
        <div className="border-t border-border pt-3 space-y-3">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Стили</p>
          {CF("Цвет фона", s.bg, v => us("bg", v))}
          {F("Фоновое изображение (URL)", s.bgImage, v => us("bgImage", v))}
          {s.bgImage && (
            <div className="flex items-center gap-2">
              <input type="range" min={0} max={100} value={s.bgOverlay ?? 50} onChange={e => us("bgOverlay", parseInt(e.target.value))} className="flex-1" />
              <span className="text-[10px] text-muted-foreground w-14">Затемн. {s.bgOverlay ?? 50}%</span>
            </div>
          )}
          {CF("Цвет текста", s.textColor, v => us("textColor", v))}
          {(block.type === "HERO" || block.type === "CTA" || block.type === "HEADER_MENU" || block.type === "FORM") && CF("Цвет кнопки", s.ctaColor, v => us("ctaColor", v))}
          {(block.type === "FEATURES" || block.type === "PRODUCTS") && (
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Колонок в сетке</label>
              <div className="flex gap-1">
                {[2,3,4].map(n => (
                  <button key={n} onClick={() => us("columns", n)}
                    className={`flex-1 text-xs py-1.5 rounded-lg border transition font-mono ${s.columns===n?"border-primary bg-primary/15 text-primary":"border-border text-muted-foreground"}`}>{n}</button>
                ))}
              </div>
            </div>
          )}
          {block.type === "TEXT" && (
            <div>
              <label className="text-[11px] text-muted-foreground font-medium block mb-1">Выравнивание текста</label>
              <div className="flex gap-1">
                {[["left","←"],["center","↔"],["right","→"]].map(([a,icon]) => (
                  <button key={a} onClick={() => us("align", a)}
                    className={`flex-1 text-xs py-1.5 rounded-lg border transition ${s.align === a ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Border radius */}
          <div>
            <label className="text-[11px] text-muted-foreground font-medium block mb-1">Скругление углов</label>
            <div className="flex items-center gap-2">
              <input type="range" min={0} max={32} value={s.borderRadius ?? 0} onChange={e => us("borderRadius", parseInt(e.target.value))} className="flex-1" />
              <span className="text-[10px] text-muted-foreground w-10 text-right">{s.borderRadius ?? 0}px</span>
            </div>
          </div>

          {/* Opacity */}
          <div>
            <label className="text-[11px] text-muted-foreground font-medium block mb-1">Прозрачность</label>
            <div className="flex items-center gap-2">
              <input type="range" min={20} max={100} value={s.opacity ?? 100} onChange={e => us("opacity", parseInt(e.target.value))} className="flex-1" />
              <span className="text-[10px] text-muted-foreground w-10 text-right">{s.opacity ?? 100}%</span>
            </div>
          </div>

          {/* Min height */}
          <div>
            <label className="text-[11px] text-muted-foreground font-medium block mb-1">Мин. высота</label>
            <div className="flex gap-1">
              {["auto","200px","400px","600px","100vh"].map(h => (
                <button key={h} onClick={() => us("minHeight", h === "auto" ? undefined : h)}
                  className={`flex-1 text-[10px] py-1.5 rounded-lg border transition ${(s.minHeight || "auto") === (h === "auto" ? undefined : h) || (!s.minHeight && h === "auto") ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>
                  {h}
                </button>
              ))}
            </div>
          </div>

          {/* Animation */}
          <div>
            <label className="text-[11px] text-muted-foreground font-medium block mb-1">Анимация при появлении</label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { v: "", label: "Нет" },
                { v: "fade-up", label: "↑ Снизу" },
                { v: "fade-down", label: "↓ Сверху" },
                { v: "fade-left", label: "← Слева" },
                { v: "fade-right", label: "→ Справа" },
                { v: "zoom-in", label: "🔍 Зум" },
              ].map(a => (
                <button key={a.v} onClick={() => us("animation", a.v || undefined)}
                  className={`text-[10px] py-1.5 rounded-lg border transition ${(s.animation || "") === a.v ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom: Save + Actions ── */}
      <div className="border-t border-border flex-shrink-0 p-3 space-y-2">
        <button onClick={save} disabled={saving || !dirty}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition ${dirty ? "gradient-purple text-white hover:opacity-90 shadow-lg shadow-purple-500/20" : "bg-secondary text-muted-foreground cursor-not-allowed opacity-60"}`}>
          {saving ? "Сохранение..." : dirty ? "💾 Сохранить изменения" : "✓ Сохранено"}
        </button>
        <div className="flex gap-1.5">
          <button onClick={onMoveUp} className="flex-1 flex items-center justify-center py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition text-xs gap-1"><ChevronUp size={12} /> Вверх</button>
          <button onClick={onMoveDown} className="flex-1 flex items-center justify-center py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition text-xs gap-1"><ChevronDown size={12} /> Вниз</button>
          <button onClick={onDelete} className="flex items-center justify-center py-1.5 px-3 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"><Trash2 size={12} /></button>
        </div>
      </div>
    </div>
  );
}

// ─── Main BuilderPage ────────────────────────────────

export default function BuilderPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const [, nav] = useLocation();
  const [site, setSite] = useState<Site | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<"blocks" | "pages">("blocks");
  const [openCategory, setOpenCategory] = useState("hero");
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState<string | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [addingPage, setAddingPage] = useState(false);
  const [newPageName, setNewPageName] = useState("");
  const [dragSrcIdx, setDragSrcIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!siteId) return;
    sitesApi.get(siteId).then(s => {
      setSite(s);
      const pg = s.pages || [];
      setPages(pg);
      setActivePageId(pg[0]?.id || null);
      setBlocks(s.blocks || []);
      setLoading(false);
    }).catch(() => nav("/dashboard"));
  }, [siteId]);

  const pageBlocks = blocks.filter(b =>
    b.pageId === activePageId || (!b.pageId && activePageId === pages[0]?.id)
  );

  const rows = (() => {
    const seen = new Set<string>();
    const result: { rowId: string | null; blocks: Block[] }[] = [];
    for (const b of [...pageBlocks].sort((a, b2) => a.position - b2.position)) {
      if (b.rowId) {
        if (seen.has(b.rowId)) { result.find(r => r.rowId === b.rowId)?.blocks.push(b); }
        else { seen.add(b.rowId); result.push({ rowId: b.rowId, blocks: [b] }); }
      } else { result.push({ rowId: null, blocks: [b] }); }
    }
    return result;
  })();

  const selectedBlock = blocks.find(b => b.id === selectedId) ?? null;

  const addBlock = async (type: string) => {
    if (!siteId || !activePageId) return;
    const nb = await sitesApi.addBlock(siteId, { type, position: pageBlocks.length, pageId: activePageId });
    setBlocks(prev => [...prev, nb]);
    setSelectedId(nb.id);
  };

  const addColumn = async (toBlock: Block) => {
    if (!siteId || !activePageId) return;
    const rowId = toBlock.rowId || genRowId();
    if (!toBlock.rowId) {
      await sitesApi.updateBlock(siteId, toBlock.id, { rowId });
      setBlocks(prev => prev.map(b => b.id === toBlock.id ? { ...b, rowId } : b));
    }
    const nb = await sitesApi.addBlock(siteId, { type: toBlock.type, position: pageBlocks.length, pageId: activePageId, rowId });
    const inRow = blocks.filter(b => b.rowId === rowId).concat(nb);
    const w = inRow.length >= 3 ? 33 : 50;
    await Promise.all(inRow.map(b => sitesApi.updateBlock(siteId, b.id, { width: w })));
    setBlocks(prev => [
      ...prev.map(b => (b.rowId === rowId || b.id === toBlock.id) ? { ...b, rowId, width: w } : b),
      { ...nb, rowId, width: w }
    ]);
    setSelectedId(nb.id);
  };

  const deleteBlock = async (bid: string) => {
    await sitesApi.deleteBlock(siteId!, bid);
    setBlocks(prev => prev.filter(b => b.id !== bid));
    if (selectedId === bid) setSelectedId(null);
  };

  const moveBlock = async (bid: string, dir: "up" | "down") => {
    const sorted = [...pageBlocks].sort((a, b) => a.position - b.position);
    const idx = sorted.findIndex(b => b.id === bid);
    const ti = dir === "up" ? idx - 1 : idx + 1;
    if (ti < 0 || ti >= sorted.length) return;
    const [a, bt] = [sorted[idx], sorted[ti]];
    await Promise.all([
      sitesApi.updateBlock(siteId!, a.id, { position: bt.position }),
      sitesApi.updateBlock(siteId!, bt.id, { position: a.position }),
    ]);
    setBlocks(prev => prev.map(b => b.id === a.id ? { ...b, position: bt.position } : b.id === bt.id ? { ...b, position: a.position } : b));
  };

  const moveRow = async (srcIdx: number, dstIdx: number) => {
    if (srcIdx === dstIdx) return;
    const newRows = [...rows];
    const [moved] = newRows.splice(srcIdx, 1);
    newRows.splice(dstIdx, 0, moved);
    const updates: Promise<any>[] = [];
    let pos = 0;
    for (const row of newRows) {
      for (const block of row.blocks) {
        if (block.position !== pos) updates.push(sitesApi.updateBlock(siteId!, block.id, { position: pos }));
        pos++;
      }
    }
    await Promise.all(updates);
    const flat = newRows.flatMap(r => r.blocks);
    setBlocks(prev => prev.map(b => {
      const idx2 = flat.findIndex(f => f.id === b.id);
      return idx2 !== -1 ? { ...b, position: idx2 } : b;
    }));
  };

  const addPage = async () => {
    if (!newPageName.trim() || !siteId) return;
    const page = await sitesApi.addPage(siteId, { name: newPageName });
    setPages(prev => [...prev, page]);
    setActivePageId(page.id);
    setNewPageName(""); setAddingPage(false);
  };

  const deletePage = async (pid: string) => {
    if (pages.length <= 1) return;
    await sitesApi.deletePage(siteId!, pid);
    const rem = pages.filter(p => p.id !== pid);
    setPages(rem);
    if (activePageId === pid) setActivePageId(rem[0]?.id || null);
    setBlocks(prev => prev.filter(b => b.pageId !== pid));
  };

  const publish = async () => {
    setPublishing(true);
    try { const r = await sitesApi.publish(siteId!); setPublished(r.url); setSite(s => s ? { ...s, ...r.site } : s); }
    finally { setPublishing(false); }
  };

  const viewW = { desktop: "100%", tablet: "768px", mobile: "390px" };

  if (loading) return (
    <div className="h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-muted-foreground text-sm">Загружаем редактор...</p>
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="h-12 flex items-center px-3 border-b border-border bg-card flex-shrink-0 gap-2">
        <button onClick={() => nav("/dashboard")} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-white/5 transition text-sm">
          <ArrowLeft size={15} /><span className="hidden sm:inline">Назад</span>
        </button>
        <div className="w-px h-5 bg-border" />
        <span className="text-foreground font-bold text-sm truncate max-w-[120px]">{site?.name}</span>

        {/* Page tabs */}
        <div className="flex items-center gap-0.5 ml-2 flex-1 overflow-x-auto hide-scroll">
          {pages.map(page => (
            <div key={page.id} className="flex items-center flex-shrink-0 group">
              <button onClick={() => setActivePageId(page.id)}
                className={`text-xs px-3 py-1.5 rounded-lg transition font-medium whitespace-nowrap ${activePageId === page.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}>
                {page.name}
              </button>
              {pages.length > 1 && (
                <button onClick={() => deletePage(page.id)} className="opacity-0 group-hover:opacity-100 transition p-0.5 text-muted-foreground hover:text-red-400 rounded ml-0.5">
                  <X size={10} />
                </button>
              )}
            </div>
          ))}
          <button onClick={() => { setAddingPage(true); setNewPageName(""); }} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-white/5 transition ml-1 flex-shrink-0">
            <Plus size={11} /> Страница
          </button>
        </div>

        {/* Viewport */}
        <div className="flex items-center gap-0.5 border border-border rounded-lg p-0.5">
          {([["desktop", Monitor], ["tablet", Tablet], ["mobile", Smartphone]] as const).map(([v, Icon]) => (
            <button key={v} onClick={() => setViewport(v)} className={`p-1.5 rounded-md transition ${viewport === v ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <Icon size={13} />
            </button>
          ))}
        </div>

        {(published || site?.status === "PUBLISHED") && (
          <button onClick={() => nav(`/preview/${siteId}`)} className="hidden sm:flex items-center gap-1 text-xs text-green-400 px-2 py-1 border border-green-500/30 rounded-lg hover:bg-green-500/8 transition">
            <Eye size={12} /> Предпросмотр
          </button>
        )}
        <button onClick={publish} disabled={publishing}
          className="flex items-center gap-1.5 gradient-purple text-white text-xs font-bold px-4 py-1.5 rounded-lg hover:opacity-90 transition disabled:opacity-60 flex-shrink-0">
          {publishing ? <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin" /> : <Globe size={13} />}
          {publishing ? "Публикация..." : site?.status === "PUBLISHED" ? "Обновить" : "Опубликовать"}
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel */}
        <div className="w-60 border-r border-border bg-card flex flex-col overflow-hidden flex-shrink-0">
          <div className="flex border-b border-border">
            {([["blocks", "Блоки"], ["pages", "Страницы"]] as const).map(([t, l]) => (
              <button key={t} onClick={() => setLeftTab(t)} className={`flex-1 text-xs py-2.5 font-semibold transition border-b-2 ${leftTab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{l}</button>
            ))}
          </div>
          {leftTab === "pages" ? (
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {pages.map(page => (
                <div key={page.id} onClick={() => setActivePageId(page.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition border ${activePageId === page.id ? "border-primary/30 bg-primary/10" : "border-border hover:bg-white/4"}`}>
                  <div>
                    <p className={`text-sm font-semibold ${activePageId === page.id ? "text-primary" : "text-foreground"}`}>{page.name}</p>
                    <p className="text-xs text-muted-foreground">/{page.slug} · {blocks.filter(b => b.pageId === page.id || (!b.pageId && page.id === pages[0]?.id)).length} бл.</p>
                  </div>
                  {pages.length > 1 && <button onClick={e => { e.stopPropagation(); deletePage(page.id); }} className="p-1 text-muted-foreground hover:text-red-400 transition rounded-md hover:bg-red-500/10"><Trash2 size={12} /></button>}
                </div>
              ))}
              <button onClick={() => { setAddingPage(true); setLeftTab("blocks"); }} className="w-full flex items-center justify-center gap-1.5 text-xs text-muted-foreground border border-dashed border-border rounded-xl py-2.5 hover:border-primary/40 hover:text-foreground transition">
                <Plus size={12} /> Новая страница
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto">
              {BLOCK_CATEGORIES.map(cat => {
                const CIcon = cat.icon;
                return (
                  <div key={cat.id}>
                    <button onClick={() => setOpenCategory(openCategory === cat.id ? "" : cat.id)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-white/3 transition border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <CIcon size={12} className="text-muted-foreground" />
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{cat.label}</span>
                      </div>
                      <ChevronRight size={12} className={`text-muted-foreground transition-transform ${openCategory === cat.id ? "rotate-90" : ""}`} />
                    </button>
                    {openCategory === cat.id && (
                      <div className="py-1 px-2 border-b border-border/30">
                        {cat.blocks.map(bt => {
                          const BIcon = bt.icon;
                          return (
                            <button key={bt.type} onClick={() => addBlock(bt.type)}
                              className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-primary/10 transition group/btn text-left">
                              <div className="w-7 h-7 rounded-lg bg-white/5 group-hover/btn:bg-primary/15 flex items-center justify-center flex-shrink-0 transition">
                                <BIcon size={13} className="text-muted-foreground group-hover/btn:text-primary transition" />
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-foreground group-hover/btn:text-primary transition leading-tight">{bt.label}</p>
                                <p className="text-xs text-muted-foreground leading-tight">{bt.desc}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-auto canvas-bg flex flex-col items-center py-6 px-4">
          <div className="transition-all duration-300 w-full" style={{ maxWidth: viewW[viewport] }}>
            {rows.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-white/10 flex items-center justify-center mb-4 bg-white/2">
                  <Layers size={24} className="text-white/20" />
                </div>
                <p className="text-muted-foreground font-semibold">Страница пустая</p>
                <p className="text-muted-foreground text-sm mt-1 opacity-60">Добавьте блок из левой панели</p>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/40">
                {rows.map((row, ri) => (
                  <div key={row.rowId || `row-${ri}`}
                    className={`flex relative group/row transition-all ${dragOverIdx === ri && dragSrcIdx !== ri ? "ring-2 ring-inset ring-primary/60" : ""} ${dragSrcIdx === ri ? "opacity-40" : ""}`}
                    draggable
                    onDragStart={e => { e.dataTransfer.effectAllowed = "move"; setDragSrcIdx(ri); }}
                    onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; setDragOverIdx(ri); }}
                    onDragEnd={() => { setDragSrcIdx(null); setDragOverIdx(null); }}
                    onDrop={e => { e.preventDefault(); if (dragSrcIdx !== null && dragSrcIdx !== ri) moveRow(dragSrcIdx, ri); setDragSrcIdx(null); setDragOverIdx(null); }}
                  >
                    {/* Drag handle */}
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 z-30 opacity-0 group-hover/row:opacity-100 transition cursor-grab active:cursor-grabbing"
                      title="Перетащите для перестановки">
                      <div className="bg-black/60 backdrop-blur rounded-md p-1">
                        <GripVertical size={12} className="text-white/70" />
                      </div>
                    </div>
                    {row.blocks.map(block => (
                      <div key={block.id}
                        onClick={e => { e.stopPropagation(); setSelectedId(selectedId === block.id ? null : block.id); }}
                        style={{ width: `${block.width}%` }}
                        className={`relative cursor-pointer transition-all group/block ${selectedId === block.id ? "ring-2 ring-inset ring-primary" : "hover:ring-1 hover:ring-inset hover:ring-primary/30"}`}>
                        <BlockPreview block={block} />
                        <div className="absolute top-1.5 right-1.5 hidden group-hover/block:flex items-center gap-1 z-20">
                          <button onClick={e => { e.stopPropagation(); moveBlock(block.id, "up"); }} className="w-6 h-6 bg-black/70 backdrop-blur rounded-md flex items-center justify-center text-white/70 hover:text-white hover:bg-primary/70 transition"><ChevronUp size={11} /></button>
                          <button onClick={e => { e.stopPropagation(); moveBlock(block.id, "down"); }} className="w-6 h-6 bg-black/70 backdrop-blur rounded-md flex items-center justify-center text-white/70 hover:text-white hover:bg-primary/70 transition"><ChevronDown size={11} /></button>
                          <button onClick={e => { e.stopPropagation(); deleteBlock(block.id); }} className="w-6 h-6 bg-black/70 backdrop-blur rounded-md flex items-center justify-center text-red-400 hover:bg-red-500/60 transition"><Trash2 size={11} /></button>
                        </div>
                        {selectedId === block.id && (
                          <div className="absolute bottom-0 left-0 bg-primary text-white text-xs px-2 py-0.5 font-bold z-20 rounded-tr-lg">
                            {BLOCK_LABEL[block.type] || block.type} · {block.width}%
                          </div>
                        )}
                      </div>
                    ))}
                    {/* Insert row below on hover */}
                    <button onClick={() => addBlock("TEXT")}
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 hidden group-hover/row:flex items-center gap-1 text-xs bg-primary text-white px-3 py-0.5 rounded-full z-30 shadow-lg shadow-purple-500/30 whitespace-nowrap">
                      <Plus size={10} /> добавить блок
                    </button>
                  </div>
                ))}
                <div className="border-t border-dashed border-white/8 py-6 flex items-center justify-center bg-white/1">
                  <button onClick={() => { setLeftTab("blocks"); setOpenCategory("hero"); }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground border border-dashed border-white/12 rounded-xl px-6 py-3 hover:border-primary/40 transition group">
                    <Plus size={16} className="group-hover:text-primary transition" /> Добавить блок
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right panel */}
        {selectedBlock ? (
          <div className="w-72 border-l border-border bg-card flex-shrink-0 overflow-hidden flex flex-col">
            <SettingsPanel
              block={selectedBlock} siteId={siteId!} blocks={pageBlocks} pages={pages}
              onUpdate={u => setBlocks(prev => prev.map(b => b.id === u.id ? u : b))}
              onDelete={() => deleteBlock(selectedBlock.id)}
              onMoveUp={() => moveBlock(selectedBlock.id, "up")}
              onMoveDown={() => moveBlock(selectedBlock.id, "down")}
              onAddColumn={() => addColumn(selectedBlock)}
            />
          </div>
        ) : (
          <div className="w-72 border-l border-border bg-card flex-shrink-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-3"><Settings2 size={20} className="text-white/20" /></div>
            <p className="text-muted-foreground text-sm font-semibold">Настройки блока</p>
            <p className="text-muted-foreground text-xs mt-1 leading-relaxed">Кликните на блок на холсте, чтобы изменить его содержимое и стили</p>
          </div>
        )}
      </div>

      {/* Add page modal */}
      {addingPage && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setAddingPage(false)}>
          <div className="glass border border-white/10 rounded-2xl p-7 w-full max-w-sm shadow-2xl">
            <div className="text-center mb-5">
              <div className="text-4xl mb-3">📄</div>
              <h3 className="text-foreground font-black text-xl mb-1">Новая страница</h3>
              <p className="text-muted-foreground text-sm">Введите название для новой страницы вашего сайта</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block font-medium">Название страницы</label>
                <input autoFocus value={newPageName} onChange={e => setNewPageName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addPage()}
                  className="w-full bg-secondary/40 border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                  placeholder="Например: О нас, Контакты, Блог..." />
              </div>
              <div className="bg-primary/5 border border-primary/15 rounded-xl p-3 text-xs text-muted-foreground">
                💡 URL страницы будет автоматически сгенерирован из названия. Например: «О нас» → <span className="text-primary font-mono">/o-nas</span>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setAddingPage(false)}
                  className="flex-1 bg-secondary/60 text-foreground font-medium py-2.5 rounded-xl hover:bg-secondary transition text-sm">
                  Отмена
                </button>
                <button onClick={addPage} disabled={!newPageName.trim()}
                  className="flex-1 gradient-purple text-white font-bold py-2.5 rounded-xl hover:opacity-90 transition disabled:opacity-40 text-sm">
                  Создать страницу
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
