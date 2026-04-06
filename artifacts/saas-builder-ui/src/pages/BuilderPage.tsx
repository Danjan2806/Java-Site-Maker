import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useLocation } from "wouter";
import { sitesApi, Block, Page, Site } from "@/lib/api";
import {
  ArrowLeft, Eye, Globe, Plus, Settings2, Trash2, ChevronUp, ChevronDown,
  GripVertical, Type, Image, ShoppingBag, Zap, BarChart2, Users,
  MessageSquare, Video, Music, Calendar, Phone, FileText, HelpCircle,
  Star, Layout, Layers, Check, Monitor, Tablet, Smartphone,
  ChevronRight, LayoutTemplate, SplitSquareHorizontal, Rows, Maximize2, X
} from "lucide-react";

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
  const bgStyle: React.CSSProperties = s.bgImage
    ? { backgroundImage: `url(${s.bgImage})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }
    : s.bg
      ? s.bg.startsWith("linear") ? { background: s.bg } : { backgroundColor: s.bg }
      : { backgroundColor: "#0f0f23" };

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
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min((c.items || []).length, s.columns || 3)}, 1fr)` }}>
            {(c.items || []).slice(0, 6).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 text-center">
                <div className="w-8 h-8 bg-purple-600/30 rounded-lg mx-auto mb-2 flex items-center justify-center text-purple-400 text-sm">◆</div>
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
          <div className="text-base font-bold text-center mb-5">{c.title}</div>
          <div className="grid grid-cols-2 gap-3">
            {(c.items || []).slice(0, 2).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="text-yellow-400 text-xs mb-2">★★★★★</div>
                <div className="text-sm italic mb-3 opacity-80">"{it.text}"</div>
                <div className="text-xs font-semibold">{it.author}</div>
                <div className="text-xs opacity-40">{it.role}</div>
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
          <div className="text-base font-bold text-center mb-5">{c.title}</div>
          <div className="flex gap-3 justify-center">
            {(c.members || []).slice(0, 4).map((m: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-xl p-4 text-center flex-1 max-w-[150px]">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">{m.name[0]}</div>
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
    case "GALLERY":
      return (
        <div style={bgStyle} className="w-full py-8 px-6">
          <div style={{ color: s.textColor || "#fff" }} className="text-base font-bold text-center mb-5">{c.title}</div>
          {c.images && c.images.length > 0 ? (
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${c.columns || 3}, 1fr)` }}>
              {c.images.slice(0, 9).map((img: string, i: number) => (
                <img key={i} src={img} className="w-full h-24 object-cover rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid gap-2 grid-cols-3">
              {[1,2,3].map(i => (
                <div key={i} className="h-24 bg-white/5 rounded-xl border border-dashed border-white/10 flex flex-col items-center justify-center gap-1">
                  <Image size={18} className="text-white/20" />
                  <span className="text-xs text-white/20">Изображение</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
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
            {(c.links || []).slice(0, 5).map((l: any, i: number) => (
              <span key={i} className={`text-sm ${l.active ? "text-purple-400 font-semibold" : "opacity-60 hover:opacity-100"} cursor-pointer transition`}>{l.label}</span>
            ))}
          </div>
          <span className="text-sm px-4 py-1.5 rounded-lg font-semibold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.cta}</span>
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
                <div className="h-20 bg-white/4 border-b border-white/5 flex items-center justify-center">
                  <FileText size={20} className="text-white/15" />
                </div>
                <div className="p-3">
                  <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-0.5 rounded-full font-semibold">{it.tag}</span>
                  <div className="text-xs font-bold mt-2">{it.title}</div>
                  <div className="text-xs opacity-40 mt-1">{it.date}</div>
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
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-lg font-bold">{m.name[0]}</div>
                <div className="text-sm font-bold">{m.name}</div>
                <div className="text-xs opacity-50">{m.role}</div>
                <div className="text-xs opacity-40 mt-1">{m.bio}</div>
              </div>
            ))}
          </div>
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

function SettingsPanel({ block, siteId, onUpdate, onDelete, onMoveUp, onMoveDown, onAddColumn, blocks, pages }: {
  block: Block; siteId: string;
  onUpdate: (b: Block) => void; onDelete: () => void;
  onMoveUp: () => void; onMoveDown: () => void; onAddColumn: () => void;
  blocks: Block[]; pages: Page[];
}) {
  const [c, setC] = useState(() => parseContent(block));
  const [s, setS] = useState(() => parseStyles(block));
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setC(parseContent(block)); setS(parseStyles(block)); }, [block.id]);

  const save = useCallback((nc: any, ns: any) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      setSaving(true);
      try {
        const updated = await sitesApi.updateBlock(siteId, block.id, { content: JSON.stringify(nc), styles: JSON.stringify(ns), width: block.width });
        onUpdate(updated);
      } finally { setSaving(false); }
    }, 600);
  }, [siteId, block.id, block.width]);

  const uc = (k: string, v: any) => { const n = { ...c, [k]: v }; setC(n); save(n, s); };
  const us = (k: string, v: any) => { const n = { ...s, [k]: v }; setS(n); save(c, n); };

  const setWidth = async (w: number) => {
    onUpdate({ ...block, width: w });
    await sitesApi.updateBlock(siteId, block.id, { width: w });
  };

  const blocksInRow = block.rowId ? blocks.filter(b => b.rowId === block.rowId) : [block];
  const canAdd = blocksInRow.length < 4;

  const PagePicker = ({ label, val, onChange }: { label: string; val: string; onChange: (v: string) => void }) => (
    <div>
      <label className="text-xs text-muted-foreground font-medium block mb-1">{label}</label>
      <div className="flex gap-1">
        <input type="text" value={val || ""} onChange={e => onChange(e.target.value)}
          className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary" />
        {pages.length > 0 && (
          <select onChange={e => { if (e.target.value) onChange(e.target.value); e.target.value = ""; }}
            className="bg-secondary border border-border rounded-lg px-1 py-2 text-xs text-foreground cursor-pointer max-w-[80px]" defaultValue="">
            <option value="" disabled>📄</option>
            {pages.map(p => <option key={p.id} value={"/" + (p.slug || p.id)}>{p.name}</option>)}
          </select>
        )}
      </div>
    </div>
  );

  const F = ({ label, val, onChange, type = "text" }: any) => (
    <div>
      <label className="text-xs text-muted-foreground font-medium block mb-1">{label}</label>
      {type === "textarea"
        ? <textarea value={val || ""} onChange={e => onChange(e.target.value)} rows={3} className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground resize-none focus:outline-none focus:border-primary" />
        : <input type={type} value={val || ""} onChange={e => onChange(e.target.value)} className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary" />
      }
    </div>
  );
  const CF = ({ label, val, onChange }: any) => (
    <div>
      <label className="text-xs text-muted-foreground font-medium block mb-1">{label}</label>
      <div className="flex gap-2 items-center">
        <input type="color" value={val && !val.startsWith("linear") ? val : "#1a1a2e"} onChange={e => onChange(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-border" />
        <input type="text" value={val || ""} onChange={e => onChange(e.target.value)} className="flex-1 bg-secondary border border-border rounded-lg px-2 py-1.5 text-xs text-foreground focus:outline-none" />
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
        <span className="text-sm font-bold text-foreground">{block.type}</span>
        {saving ? <span className="text-xs text-muted-foreground animate-pulse">Сохранение...</span> : <Check size={14} className="text-green-400" />}
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Width */}
        <div>
          <label className="text-xs text-muted-foreground font-medium block mb-2">Ширина колонки</label>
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
          className="w-full flex items-center justify-center gap-1.5 text-xs py-2 rounded-lg border border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition disabled:opacity-30 disabled:cursor-not-allowed">
          <SplitSquareHorizontal size={13} /> Добавить колонку рядом
        </button>
        <div className="border-t border-border pt-3 space-y-3">
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Контент</p>
          {(block.type === "HERO" || block.type === "CTA") && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Подзаголовок" val={c.subtitle} onChange={(v: string) => uc("subtitle", v)} type="textarea" />
            <F label="Кнопка 1" val={c.cta} onChange={(v: string) => uc("cta", v)} />
            <PagePicker label="Ссылка кнопки 1" val={c.ctaUrl} onChange={(v: string) => uc("ctaUrl", v)} />
            <F label="Кнопка 2" val={c.ctaSecondary} onChange={(v: string) => uc("ctaSecondary", v)} />
            <PagePicker label="Ссылка кнопки 2" val={c.ctaSecondaryUrl} onChange={(v: string) => uc("ctaSecondaryUrl", v)} />
          </>}
          {block.type === "TEXT" && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Текст" val={c.body} onChange={(v: string) => uc("body", v)} type="textarea" />
            <F label="Текст ссылки" val={c.linkLabel} onChange={(v: string) => uc("linkLabel", v)} />
            <F label="URL ссылки" val={c.link} onChange={(v: string) => uc("link", v)} />
          </>}
          {(block.type === "FEATURES" || block.type === "STATS" || block.type === "FAQ" || block.type === "TESTIMONIALS" || block.type === "BLOG" || block.type === "TEAM" || block.type === "PRICING" || block.type === "SCHEDULE" || block.type === "COACHES" || block.type === "DISCOGRAPHY") && <>
            <F label="Заголовок секции" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Подзаголовок" val={c.subtitle} onChange={(v: string) => uc("subtitle", v)} />
          </>}
          {block.type === "CONTACTS" && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Email" val={c.email} onChange={(v: string) => uc("email", v)} />
            <F label="Телефон" val={c.phone} onChange={(v: string) => uc("phone", v)} />
            <F label="Адрес" val={c.address} onChange={(v: string) => uc("address", v)} />
            <F label="Telegram" val={c.telegram} onChange={(v: string) => uc("telegram", v)} />
            <F label="WhatsApp" val={c.whatsapp} onChange={(v: string) => uc("whatsapp", v)} />
          </>}
          {block.type === "FORM" && <>
            <F label="Заголовок формы" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Текст кнопки" val={c.ctaLabel} onChange={(v: string) => uc("ctaLabel", v)} />
            <F label="Сообщение при успехе" val={c.successText} onChange={(v: string) => uc("successText", v)} />
          </>}
          {block.type === "VIDEO" && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="YouTube Embed URL" val={c.url} onChange={(v: string) => uc("url", v)} />
            <F label="Описание" val={c.description} onChange={(v: string) => uc("description", v)} />
          </>}
          {block.type === "GALLERY" && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <div>
              <label className="text-xs text-muted-foreground font-medium block mb-1">URL изображений (по одному)</label>
              <textarea value={(c.images || []).join("\n")} onChange={e => uc("images", e.target.value.split("\n").filter(Boolean))} rows={4}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:border-primary"
                placeholder="https://example.com/photo1.jpg" />
            </div>
          </>}
          {block.type === "PRODUCTS" && <>
            <F label="Заголовок" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Подзаголовок" val={c.subtitle} onChange={(v: string) => uc("subtitle", v)} />
            <div className="space-y-3">
              <label className="text-xs text-muted-foreground font-medium">Товары</label>
              {(c.items || []).map((item: any, idx: number) => (
                <div key={idx} className="bg-secondary/40 border border-border rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-foreground">Товар {idx + 1}</span>
                    <button onClick={() => { const items = [...(c.items||[])]; items.splice(idx,1); uc("items",items); }}
                      className="text-red-400 text-xs hover:text-red-300">✕</button>
                  </div>
                  <F label="Название" val={item.name} onChange={(v: string) => { const items=[...(c.items||[])]; items[idx]={...items[idx],name:v}; uc("items",items); }} />
                  <F label="Цена" val={item.price} onChange={(v: string) => { const items=[...(c.items||[])]; items[idx]={...items[idx],price:v}; uc("items",items); }} />
                  <F label="Описание" val={item.description} onChange={(v: string) => { const items=[...(c.items||[])]; items[idx]={...items[idx],description:v}; uc("items",items); }} />
                  <F label="URL изображения" val={item.image} onChange={(v: string) => { const items=[...(c.items||[])]; items[idx]={...items[idx],image:v}; uc("items",items); }} />
                  <F label="Бейдж (хит, новинка)" val={item.badge} onChange={(v: string) => { const items=[...(c.items||[])]; items[idx]={...items[idx],badge:v}; uc("items",items); }} />
                </div>
              ))}
              <button onClick={() => uc("items", [...(c.items||[]), { name:"Новый товар", price:"0₽", image:"", badge:"", description:"" }])}
                className="w-full text-xs py-2 rounded-lg border border-dashed border-primary/40 text-primary hover:border-primary transition">
                + Добавить товар
              </button>
            </div>
          </>}
          {block.type === "HEADER_MENU" && <>
            <F label="Логотип / название" val={c.logo} onChange={(v: string) => uc("logo", v)} />
            <F label="Кнопка CTA" val={c.cta} onChange={(v: string) => uc("cta", v)} />
            <PagePicker label="Ссылка CTA" val={c.ctaUrl} onChange={(v: string) => uc("ctaUrl", v)} />
          </>}
          {block.type === "FOOTER" && <>
            <F label="Название компании" val={c.company} onChange={(v: string) => uc("company", v)} />
            <F label="Слоган" val={c.slogan} onChange={(v: string) => uc("slogan", v)} />
            <F label="Copyright" val={c.copyright} onChange={(v: string) => uc("copyright", v)} />
          </>}
          {block.type === "MUSIC_PLAYER" && <>
            <F label="Название трека" val={c.title} onChange={(v: string) => uc("title", v)} />
            <F label="Исполнитель" val={c.artist} onChange={(v: string) => uc("artist", v)} />
            <F label="Альбом" val={c.album} onChange={(v: string) => uc("album", v)} />
            <F label="Spotify URL" val={c.spotifyUrl} onChange={(v: string) => uc("spotifyUrl", v)} />
            <F label="YouTube URL" val={c.youtubeUrl} onChange={(v: string) => uc("youtubeUrl", v)} />
            <F label="Apple Music URL" val={c.appleUrl} onChange={(v: string) => uc("appleUrl", v)} />
          </>}
        </div>
        <div className="border-t border-border pt-3 space-y-3">
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Стили</p>
          <CF label="Цвет фона" val={s.bg} onChange={(v: string) => us("bg", v)} />
          <F label="Фоновое изображение (URL)" val={s.bgImage} onChange={(v: string) => us("bgImage", v)} />
          {s.bgImage && (
            <div className="flex items-center gap-2">
              <input type="range" min={0} max={100} value={s.bgOverlay ?? 50} onChange={e => us("bgOverlay", parseInt(e.target.value))}
                className="flex-1" />
              <span className="text-xs text-muted-foreground w-12">Тень {s.bgOverlay ?? 50}%</span>
            </div>
          )}
          <CF label="Цвет текста" val={s.textColor} onChange={(v: string) => us("textColor", v)} />
          {(block.type === "HERO" || block.type === "HEADER_MENU" || block.type === "FORM") && (
            <CF label="Цвет кнопки" val={s.ctaColor} onChange={(v: string) => us("ctaColor", v)} />
          )}
          {block.type === "TEXT" && (
            <div>
              <label className="text-xs text-muted-foreground font-medium block mb-2">Выравнивание</label>
              <div className="flex gap-1">
                {["left", "center", "right"].map(a => (
                  <button key={a} onClick={() => us("align", a)}
                    className={`flex-1 text-xs py-1.5 rounded-lg border transition ${s.align === a ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>
                    {a === "left" ? "По левому" : a === "center" ? "По центру" : "По правому"}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-border p-3 flex gap-1.5 flex-shrink-0">
        <button onClick={onMoveUp} className="flex-1 flex items-center justify-center py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground transition text-xs gap-1"><ChevronUp size={13} /> Вверх</button>
        <button onClick={onMoveDown} className="flex-1 flex items-center justify-center py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground transition text-xs gap-1"><ChevronDown size={13} /> Вниз</button>
        <button onClick={onDelete} className="flex items-center justify-center py-2 px-3 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"><Trash2 size={13} /></button>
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
          {addingPage ? (
            <div className="flex items-center gap-1 ml-1">
              <input autoFocus value={newPageName} onChange={e => setNewPageName(e.target.value)} onKeyDown={e => e.key === "Enter" && addPage()}
                className="text-xs px-2 py-1 bg-secondary border border-border rounded-lg w-28 focus:outline-none focus:border-primary text-foreground" placeholder="Название" />
              <button onClick={addPage} className="text-xs px-2 py-1 bg-primary text-white rounded-lg">OK</button>
              <button onClick={() => setAddingPage(false)} className="text-xs text-muted-foreground hover:text-foreground">✕</button>
            </div>
          ) : (
            <button onClick={() => setAddingPage(true)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-white/5 transition ml-1 flex-shrink-0">
              <Plus size={11} /> Страница
            </button>
          )}
        </div>

        {/* Viewport */}
        <div className="flex items-center gap-0.5 border border-border rounded-lg p-0.5">
          {([["desktop", Monitor], ["tablet", Tablet], ["mobile", Smartphone]] as const).map(([v, Icon]) => (
            <button key={v} onClick={() => setViewport(v)} className={`p-1.5 rounded-md transition ${viewport === v ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <Icon size={13} />
            </button>
          ))}
        </div>

        {published && (
          <a href={published} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-1 text-xs text-green-400 px-2 py-1 border border-green-500/30 rounded-lg hover:bg-green-500/8 transition">
            <Globe size={12} /> Открыть сайт
          </a>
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
                  <div key={row.rowId || `row-${ri}`} className="flex relative group/row">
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
                            {block.type} · {block.width}%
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
    </div>
  );
}
