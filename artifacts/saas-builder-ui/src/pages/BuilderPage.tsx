import { useCallback, useEffect, useRef, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext, DragEndEvent, DragStartEvent,
  PointerSensor, useSensor, useSensors, closestCenter, DragOverlay,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { sitesApi, type Block, type Site } from "@/lib/api";
import { useBuilderStore, useAuthStore } from "@/lib/store";

const PALETTE: Record<string, { label: string; icon: string; types: { type: string; label: string; icon: string }[] }> = {
  LANDING: { label: "Лендинг", icon: "🚀", types: [
    { type: "HERO", label: "Главный экран", icon: "⚡" }, { type: "FEATURES", label: "Возможности", icon: "✨" },
    { type: "STATS", label: "Статистика", icon: "📊" }, { type: "PRICING", label: "Тарифы", icon: "💎" },
    { type: "TESTIMONIALS", label: "Отзывы", icon: "💬" }, { type: "TEAM", label: "Команда", icon: "👥" },
    { type: "FAQ", label: "FAQ", icon: "❓" }, { type: "GALLERY", label: "Галерея", icon: "🖼" },
    { type: "VIDEO", label: "Видео", icon: "▶" }, { type: "TEXT", label: "Текст", icon: "📝" },
    { type: "CONTACTS", label: "Контакты", icon: "📍" }, { type: "CTA", label: "Призыв к действию", icon: "🎯" },
    { type: "FOOTER", label: "Подвал", icon: "📄" },
  ]},
  ECOMMERCE: { label: "Магазин", icon: "🛒", types: [
    { type: "HERO", label: "Баннер", icon: "⚡" }, { type: "PRODUCTS", label: "Каталог", icon: "📦" },
    { type: "FEATURES", label: "Преимущества", icon: "✨" }, { type: "STATS", label: "Показатели", icon: "📊" },
    { type: "GALLERY", label: "Галерея товаров", icon: "🖼" }, { type: "TESTIMONIALS", label: "Отзывы", icon: "💬" },
    { type: "FAQ", label: "FAQ", icon: "❓" }, { type: "CONTACTS", label: "Контакты", icon: "📍" },
    { type: "CTA", label: "Акция", icon: "🎯" }, { type: "FOOTER", label: "Подвал", icon: "📄" },
  ]},
  MUSIC_LABEL: { label: "Музыка", icon: "🎵", types: [
    { type: "HERO", label: "Обложка", icon: "🎤" }, { type: "MUSIC_PLAYER", label: "Плеер", icon: "🎵" },
    { type: "DISCOGRAPHY", label: "Дискография", icon: "💿" }, { type: "GALLERY", label: "Фото", icon: "🖼" },
    { type: "VIDEO", label: "Клипы", icon: "▶" }, { type: "FEATURES", label: "О лейбле", icon: "✨" },
    { type: "TESTIMONIALS", label: "Пресса", icon: "📰" }, { type: "CONTACTS", label: "Буксинг", icon: "📍" },
    { type: "CTA", label: "Контакт", icon: "📩" }, { type: "FOOTER", label: "Подвал", icon: "📄" },
  ]},
  FITNESS: { label: "Фитнес", icon: "💪", types: [
    { type: "HERO", label: "Главный экран", icon: "🏃" }, { type: "FEATURES", label: "Программы", icon: "💪" },
    { type: "COACHES", label: "Тренеры", icon: "🏋" }, { type: "SCHEDULE", label: "Расписание", icon: "📅" },
    { type: "GALLERY", label: "Зал", icon: "🖼" }, { type: "PRICING", label: "Абонементы", icon: "💎" },
    { type: "TESTIMONIALS", label: "Результаты", icon: "🏆" }, { type: "FAQ", label: "FAQ", icon: "❓" },
    { type: "CONTACTS", label: "Адрес", icon: "📍" }, { type: "FOOTER", label: "Подвал", icon: "📄" },
  ]},
};

const WIDTH_OPTIONS = [
  { label: "25%", value: 25 }, { label: "33%", value: 33 }, { label: "50%", value: 50 },
  { label: "66%", value: 66 }, { label: "75%", value: 75 }, { label: "100%", value: 100 },
];

function BlockPreview({ block }: { block: Block }) {
  let c: any = {}; try { c = JSON.parse(block.content); } catch {}
  let s: any = {}; try { s = JSON.parse(block.styles); } catch {}
  const bg = s.bg || "#1a1a2e";
  const tc = s.textColor || "#ffffff";
  const acc = "#7C3AED";

  switch (block.type) {
    case "HERO": return (
      <div style={{ background: c.bgImage ? `url(${c.bgImage}) center/cover, ${bg}` : bg, color: tc, textAlign: s.align || "center" }} className="rounded-lg p-8">
        <h2 className="text-2xl font-black mb-2">{c.title || "Заголовок"}</h2>
        <p className="opacity-70 mb-4 text-sm">{c.subtitle}</p>
        {c.cta && <span className="inline-block bg-purple-600 text-white px-5 py-2 rounded-full text-sm font-bold mr-2">{c.cta}</span>}
        {c.ctaSecondary && <span className="inline-block border border-white/30 text-white px-5 py-2 rounded-full text-sm">{c.ctaSecondary}</span>}
      </div>
    );
    case "FEATURES": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "Возможности"}</h3>
        <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${Math.min(c.columns || 3, (c.items || []).length)}, 1fr)` }}>
          {(c.items || []).map((item: any, i: number) => (
            <div key={i} className="bg-white/5 rounded-lg p-3">
              <div className="text-xl mb-1">{typeof item === "string" ? "⚡" : item.icon}</div>
              <div className="font-semibold text-sm">{typeof item === "string" ? item : item.title}</div>
              {item.desc && <div className="text-xs opacity-60 mt-0.5">{item.desc}</div>}
            </div>
          ))}
        </div>
      </div>
    );
    case "STATS": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "Наши результаты"}</h3>
        <div className="grid grid-cols-4 gap-3">
          {(c.items || []).map((item: any, i: number) => (
            <div key={i} className="text-center bg-white/5 rounded-lg p-3">
              <div className="text-xl font-black" style={{ color: acc }}>{item.value}</div>
              <div className="text-xs opacity-60 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
    case "PRICING": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "Тарифы"}</h3>
        <div className="flex gap-3">
          {(c.plans || []).map((p: any, i: number) => (
            <div key={i} className={`border rounded-xl p-3 text-center flex-1 ${p.highlighted ? "border-purple-500/50 bg-purple-500/10" : "border-white/10"}`}>
              <div className="font-semibold text-sm">{p.name}</div>
              <div className="text-2xl font-black mt-1" style={{ color: acc }}>{p.price}</div>
              {p.period && <div className="text-xs opacity-50">/{p.period}</div>}
              {(p.features || []).map((f: string, j: number) => (
                <div key={j} className="text-xs mt-1 opacity-70">✓ {f}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
    case "TESTIMONIALS": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        <div className="flex gap-3 overflow-hidden">
          {(c.items || []).map((t: any, i: number) => (
            <div key={i} className="border border-white/10 rounded-xl p-3 flex-1">
              <p className="text-sm italic opacity-80">"{t.text}"</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-6 h-6 gradient-purple rounded-full flex items-center justify-center text-white text-xs">{(t.author || "?")[0]}</div>
                <div><div className="text-xs font-semibold">{t.author}</div><div className="text-xs opacity-50">{t.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
    case "GALLERY": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "Галерея"}</h3>
        <div className="grid grid-cols-3 gap-2">
          {c.images?.length ? c.images.map((url: string, i: number) => (
            <div key={i} className="aspect-square rounded-lg overflow-hidden"><img src={url} alt="" className="w-full h-full object-cover" /></div>
          )) : [1,2,3,4,5,6].map(i => <div key={i} className="aspect-square bg-white/5 rounded-lg flex items-center justify-center text-white/20 text-2xl">🖼</div>)}
        </div>
      </div>
    );
    case "VIDEO": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "Видео"}</h3>
        <div className="aspect-video bg-black/40 rounded-xl flex items-center justify-center">
          <span className="text-4xl opacity-50">▶</span>
        </div>
        {c.description && <p className="text-xs opacity-60 mt-2">{c.description}</p>}
      </div>
    );
    case "TEXT": return (
      <div style={{ background: bg, color: tc, textAlign: s.align || "left" }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-2">{c.title}</h3>
        <p className="text-sm opacity-75 leading-relaxed">{c.body}</p>
      </div>
    );
    case "FAQ": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title || "FAQ"}</h3>
        {(c.items || []).map((item: any, i: number) => (
          <div key={i} className="border-b border-white/8 py-2">
            <div className="font-medium text-sm">{item.q}</div>
            <div className="text-xs opacity-60 mt-1">{item.a}</div>
          </div>
        ))}
      </div>
    );
    case "TEAM": case "COACHES": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        <div className="flex gap-3">
          {(c.members || []).map((m: any, i: number) => (
            <div key={i} className="text-center flex-1">
              <div className="w-12 h-12 gradient-purple rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">{m.name[0]}</div>
              <div className="font-semibold text-sm">{m.name}</div>
              <div className="text-xs opacity-50">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    );
    case "CONTACTS": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        <div className="space-y-2 text-sm">
          {c.email && <div className="flex items-center gap-2"><span>✉</span><span className="opacity-80">{c.email}</span></div>}
          {c.phone && <div className="flex items-center gap-2"><span>📞</span><span className="opacity-80">{c.phone}</span></div>}
          {c.address && <div className="flex items-center gap-2"><span>📍</span><span className="opacity-80">{c.address}</span></div>}
        </div>
      </div>
    );
    case "PRODUCTS": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        <div className="grid grid-cols-3 gap-2">
          {(c.items || []).map((item: any, i: number) => (
            <div key={i} className="bg-white/5 rounded-lg p-2">
              <div className="aspect-square bg-white/5 rounded mb-2 flex items-center justify-center text-xl">📦</div>
              <div className="text-xs font-semibold">{item.name}</div>
              <div className="text-xs" style={{ color: acc }}>{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    );
    case "CTA": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-8 text-center">
        <h3 className="font-black text-xl mb-1">{c.title}</h3>
        <p className="opacity-70 text-sm mb-4">{c.subtitle}</p>
        <div className="flex justify-center gap-3">
          {c.cta && <span className="inline-block bg-white text-purple-700 px-6 py-2 rounded-full text-sm font-bold">{c.cta}</span>}
          {c.ctaSecondary && <span className="inline-block border border-white/30 text-white px-6 py-2 rounded-full text-sm">{c.ctaSecondary}</span>}
        </div>
      </div>
    );
    case "FOOTER": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div><div className="font-bold">{c.company}</div>{c.slogan && <div className="text-xs opacity-50">{c.slogan}</div>}</div>
            <div className="flex gap-4">{(c.links || []).map((l: any, i: number) => (<span key={i} className="text-xs opacity-50">{typeof l === "string" ? l : l.label}</span>))}</div>
          </div>
        </div>
      </div>
    );
    case "SCHEDULE": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        {(c.items || []).map((item: any, i: number) => (
          <div key={i} className="flex justify-between py-2 border-b border-white/8 text-sm">
            <span className="font-medium">{item.day}</span>
            <span className="opacity-70">{item.time}</span>
            <span className="text-xs opacity-50">{item.type}</span>
          </div>
        ))}
      </div>
    );
    case "MUSIC_PLAYER": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5 flex items-center gap-4">
        <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🎵</div>
        <div>
          <div className="font-bold">{c.title}</div>
          <div className="text-sm opacity-60">{c.artist}</div>
          <div className="flex gap-3 mt-2 text-xs">
            <button className="bg-white/10 rounded-full w-7 h-7 flex items-center justify-center">⏮</button>
            <button className="gradient-purple rounded-full w-7 h-7 flex items-center justify-center">▶</button>
            <button className="bg-white/10 rounded-full w-7 h-7 flex items-center justify-center">⏭</button>
          </div>
        </div>
      </div>
    );
    case "DISCOGRAPHY": return (
      <div style={{ background: bg, color: tc }} className="rounded-lg p-5">
        <h3 className="font-bold text-lg mb-3">{c.title}</h3>
        <div className="flex gap-3">
          {(c.albums || []).map((a: any, i: number) => (
            <div key={i} className="flex-1 bg-white/5 rounded-xl p-3 text-center">
              <div className="w-12 h-12 bg-white/10 rounded-lg mx-auto mb-2 flex items-center justify-center">💿</div>
              <div className="text-sm font-semibold">{a.title}</div>
              <div className="text-xs opacity-50">{a.year}</div>
            </div>
          ))}
        </div>
      </div>
    );
    default: return (
      <div style={{ background: "#1a1a2e", color: "#fff" }} className="rounded-lg p-5">
        <p className="font-bold">{block.type}</p>
      </div>
    );
  }
}

function SortableBlock({ block, selected, onSelect, onDelete, onToggle, preview }: {
  block: Block; selected: boolean; onSelect: () => void;
  onDelete: () => void; onToggle: () => void; preview: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.3 : 1, width: `${block.width || 100}%` };

  return (
    <div ref={setNodeRef} style={style} {...attributes}
      className={`relative group rounded-xl border-2 transition-all inline-block ${selected ? "border-primary/60 shadow-xl shadow-primary/10" : "border-transparent"} ${!block.visible ? "opacity-40" : ""}`}
      onClick={onSelect}
    >
      {!preview && (
        <div className="absolute top-2 right-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button {...listeners} className="bg-background/90 backdrop-blur-sm border border-white/10 text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg text-xs cursor-grab active:cursor-grabbing shadow-sm" onClick={(e) => e.stopPropagation()}>⠿</button>
          <button onClick={(e) => { e.stopPropagation(); onToggle(); }} className="bg-background/90 backdrop-blur-sm border border-white/10 text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg text-xs shadow-sm">{block.visible ? "👁" : "🚫"}</button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="bg-red-500/20 backdrop-blur-sm border border-red-500/20 text-red-400 hover:bg-red-500/30 px-2 py-1 rounded-lg text-xs shadow-sm">✕</button>
        </div>
      )}
      <BlockPreview block={block} />
    </div>
  );
}

export default function BuilderPage() {
  const [, params] = useRoute("/builder/:siteId");
  const siteId = params?.siteId || "";
  const [, nav] = useLocation();
  const { user } = useAuthStore();
  const { selectedBlockId, previewMode, sidebarOpen, setSelectedBlock, togglePreview, toggleSidebar } = useBuilderStore();
  const qc = useQueryClient();
  const [publishUrl, setPublishUrl] = useState("");
  const [tab, setTab] = useState<"blocks" | "global">("blocks");
  const imgRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (!user) nav("/auth"); }, [user]);

  const { data: site, isLoading } = useQuery<Site>({
    queryKey: ["site", siteId],
    queryFn: () => sitesApi.get(siteId),
    enabled: !!siteId,
  });

  const [blocks, setBlocks] = useState<Block[]>([]);
  useEffect(() => {
    if (site?.blocks) setBlocks([...site.blocks].sort((a, b) => a.position - b.position));
  }, [site?.blocks]);

  const addBlock = useMutation({
    mutationFn: (data: { type: string; position: number }) => sitesApi.addBlock(siteId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site", siteId] }),
  });

  const updateBlock = useMutation({
    mutationFn: ({ id, ...data }: Partial<Block> & { id: string }) => sitesApi.updateBlock(siteId, id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site", siteId] }),
  });

  const deleteBlock = useMutation({
    mutationFn: (id: string) => sitesApi.deleteBlock(siteId, id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["site", siteId] }); setSelectedBlock(null); },
  });

  const reorderMutation = useMutation({
    mutationFn: (ids: string[]) => sitesApi.reorderBlocks(siteId, ids),
  });

  const publishMutation = useMutation({
    mutationFn: () => sitesApi.publish(siteId),
    onSuccess: (data) => { setPublishUrl(data.url); qc.invalidateQueries({ queryKey: ["site", siteId] }); },
  });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragEnd = useCallback(async (e: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIdx = blocks.findIndex(b => b.id === active.id);
    const newIdx = blocks.findIndex(b => b.id === over.id);
    const newBlocks = arrayMove(blocks, oldIdx, newIdx);
    setBlocks(newBlocks);
    await reorderMutation.mutateAsync(newBlocks.map(b => b.id));
  }, [blocks, reorderMutation]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedBlockId) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const url = ev.target?.result as string;
      const block = blocks.find(b => b.id === selectedBlockId);
      if (!block) return;
      let content: any = {};
      try { content = JSON.parse(block.content); } catch {}
      if (block.type === "GALLERY") {
        content.images = [...(content.images || []), url];
      } else {
        content.bgImage = url;
      }
      updateBlock.mutate({ id: selectedBlockId, content: JSON.stringify(content) });
    };
    reader.readAsDataURL(file);
  };

  const palette = PALETTE[site?.businessType || "LANDING"];
  const selectedBlock = blocks.find(b => b.id === selectedBlockId);

  if (isLoading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center"><div className="w-12 h-12 gradient-purple rounded-xl mx-auto mb-4 animate-pulse" /><p className="text-muted-foreground">Загрузка редактора...</p></div>
    </div>
  );

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 border-b border-white/8 px-4 flex items-center gap-2 glass z-50 flex-shrink-0">
        <button onClick={() => nav("/dashboard")} className="text-muted-foreground hover:text-foreground transition p-2 rounded-lg hover:bg-white/5 text-sm">← Назад</button>
        <div className="w-px h-5 bg-white/8" />
        <button onClick={toggleSidebar} className={`p-2 rounded-lg transition text-sm ${sidebarOpen ? "bg-primary/15 text-primary" : "hover:bg-white/5 text-muted-foreground"}`}>☰</button>
        <div className="w-6 h-6 gradient-purple rounded-md flex items-center justify-center text-white text-xs font-black ml-1">S</div>
        <div className="flex-1 min-w-0 ml-1">
          <span className="text-white font-bold text-sm truncate">{site?.name}</span>
          {site?.subdomain && <span className="ml-2 text-xs text-primary/60 font-mono hidden md:inline">{site.subdomain}</span>}
          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${site?.status === "PUBLISHED" ? "bg-green-500/15 text-green-400" : "bg-amber-500/15 text-amber-400"}`}>
            {site?.status === "PUBLISHED" ? "Опубликован" : "Черновик"}
          </span>
        </div>
        <span className="text-muted-foreground text-xs hidden md:inline">{blocks.length} блоков</span>
        <button onClick={togglePreview} className={`px-3 py-1.5 rounded-lg text-sm transition ${previewMode ? "bg-white/10 text-foreground" : "text-muted-foreground hover:bg-white/5"}`}>
          {previewMode ? "✏ Ред." : "👁 Превью"}
        </button>
        <button onClick={() => publishMutation.mutate()} disabled={publishMutation.isPending}
          className="gradient-purple text-white text-sm font-bold px-4 py-1.5 rounded-xl hover:opacity-90 transition disabled:opacity-50 shadow-lg">
          {publishMutation.isPending ? "..." : "↑ Опубликовать"}
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left palette */}
        <AnimatePresence>
          {sidebarOpen && !previewMode && (
            <motion.div initial={{ x: -260, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -260, opacity: 0 }} transition={{ duration: 0.2 }}
              className="w-60 border-r border-white/8 flex flex-col flex-shrink-0 bg-card overflow-hidden">
              <div className="flex border-b border-white/8">
                <button onClick={() => setTab("blocks")} className={`flex-1 py-3 text-xs font-semibold transition ${tab === "blocks" ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}>Блоки</button>
                <button onClick={() => setTab("global")} className={`flex-1 py-3 text-xs font-semibold transition ${tab === "global" ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}>Глобальные стили</button>
              </div>
              {tab === "blocks" ? (
                <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                  {palette?.types.map((bt) => (
                    <button key={bt.type} onClick={() => addBlock.mutate({ type: bt.type, position: blocks.length })} disabled={addBlock.isPending}
                      className="block-card w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border border-white/6 glass hover:border-primary/30 transition-all group">
                      <span className="text-lg flex-shrink-0">{bt.icon}</span>
                      <span className="text-foreground text-sm font-medium flex-1">{bt.label}</span>
                      <span className="text-muted-foreground text-sm opacity-0 group-hover:opacity-100 transition">+</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <p className="text-xs text-muted-foreground">Глобальные стили применяются ко всему сайту</p>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Основной цвет</label>
                    <input type="color" defaultValue="#7C3AED" className="w-full h-9 rounded-lg cursor-pointer border border-border bg-secondary" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Шрифт</label>
                    <select className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none">
                      <option>Inter</option><option>Roboto</option><option>Open Sans</option><option>Montserrat</option>
                    </select>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#070711]">
          <div className="max-w-4xl mx-auto">
            {blocks.length === 0 ? (
              <div className="border-2 border-dashed border-white/10 rounded-2xl p-24 text-center">
                <p className="text-4xl mb-3">🧩</p>
                <p className="text-white font-semibold text-lg">Холст пуст</p>
                <p className="text-muted-foreground text-sm mt-1">Добавьте блоки из панели слева</p>
              </div>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter}
                onDragStart={(e) => setActiveId(e.active.id as string)} onDragEnd={handleDragEnd}>
                <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                  <div className="flex flex-wrap gap-3">
                    {blocks.map(block => (
                      <SortableBlock key={block.id} block={block} selected={selectedBlockId === block.id} preview={previewMode}
                        onSelect={() => setSelectedBlock(block.id === selectedBlockId ? null : block.id)}
                        onDelete={() => deleteBlock.mutate(block.id)}
                        onToggle={() => updateBlock.mutate({ id: block.id, visible: !block.visible })}
                      />
                    ))}
                  </div>
                </SortableContext>
                <DragOverlay>
                  {activeId && blocks.find(b => b.id === activeId) && (
                    <div className="opacity-80 rounded-xl overflow-hidden pointer-events-none shadow-2xl border-2 border-primary/50">
                      <BlockPreview block={blocks.find(b => b.id === activeId)!} />
                    </div>
                  )}
                </DragOverlay>
              </DndContext>
            )}
          </div>
        </div>

        {/* Right editor panel */}
        <AnimatePresence>
          {!previewMode && selectedBlock && (
            <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }} transition={{ duration: 0.2 }}
              className="w-72 border-l border-white/8 bg-card overflow-y-auto flex-shrink-0">
              <div className="p-4 border-b border-white/8 flex items-center justify-between">
                <div><p className="text-xs text-muted-foreground uppercase tracking-wider">Блок</p><p className="text-white font-bold">{selectedBlock.type}</p></div>
                <button onClick={() => setSelectedBlock(null)} className="text-muted-foreground hover:text-foreground w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/5">×</button>
              </div>

              <div className="p-4 space-y-4">
                {/* Width */}
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block font-medium">Ширина блока</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {WIDTH_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => updateBlock.mutate({ id: selectedBlock.id, width: opt.value })}
                        className={`py-1.5 rounded-lg text-xs font-semibold transition ${selectedBlock.width === opt.value ? "bg-primary text-white" : "bg-secondary/60 text-muted-foreground hover:bg-secondary"}`}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Image upload */}
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block font-medium">Изображение</label>
                  <button onClick={() => imgRef.current?.click()}
                    className="w-full border border-dashed border-white/15 rounded-xl py-3 text-sm text-muted-foreground hover:border-primary/30 hover:text-foreground transition flex items-center justify-center gap-2">
                    <span>🖼</span> Загрузить фото
                  </button>
                  <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </div>

                {/* Content fields */}
                {(() => {
                  let c: Record<string, any> = {};
                  try { c = JSON.parse(selectedBlock.content); } catch {}
                  return (
                    <div className="space-y-3">
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Содержимое</p>
                      {Object.entries(c).filter(([k, v]) => typeof v === "string" && k !== "bgImage").map(([key, val]) => (
                        <div key={key}>
                          <label className="text-xs text-muted-foreground mb-1 block capitalize">{key}</label>
                          <input className="w-full bg-secondary/40 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:border-primary/40 transition"
                            value={val as string}
                            onChange={(e) => { const nc = { ...c, [key]: e.target.value }; updateBlock.mutate({ id: selectedBlock.id, content: JSON.stringify(nc) }); }}
                          />
                        </div>
                      ))}
                    </div>
                  );
                })()}

                {/* Visibility */}
                <div className="flex items-center justify-between pt-2 border-t border-white/8">
                  <span className="text-sm text-muted-foreground">Видимость</span>
                  <button onClick={() => updateBlock.mutate({ id: selectedBlock.id, visible: !selectedBlock.visible })}
                    className={`relative w-10 h-5 rounded-full transition-colors ${selectedBlock.visible ? "bg-primary" : "bg-secondary"}`}>
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${selectedBlock.visible ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>

                {/* Delete */}
                <button onClick={() => deleteBlock.mutate(selectedBlock.id)}
                  className="w-full bg-red-500/8 text-red-400 hover:bg-red-500/15 border border-red-500/15 rounded-xl py-2.5 text-sm transition">
                  Удалить блок
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Publish success */}
      <AnimatePresence>
        {publishUrl && (
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass border border-green-500/25 bg-green-500/8 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-2xl">
            <span className="text-green-400 font-semibold text-sm">✓ Опубликовано!</span>
            <span className="text-foreground text-sm font-mono">{publishUrl}</span>
            <button onClick={() => setPublishUrl("")} className="text-muted-foreground hover:text-foreground w-6 h-6 flex items-center justify-center">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
