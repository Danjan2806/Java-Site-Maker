import { useCallback, useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext, DragEndEvent, DragStartEvent,
  PointerSensor, useSensor, useSensors, closestCenter,
  DragOverlay,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { sitesApi, type Block, type Site } from "@/lib/api";
import { useBuilderStore, useAuthStore } from "@/lib/store";

const BLOCK_PALETTE: Record<string, { label: string; icon: string; types: { type: string; label: string; icon: string }[] }> = {
  LANDING: {
    label: "Лендинг",
    icon: "🚀",
    types: [
      { type: "HERO", label: "Главный экран", icon: "⚡" },
      { type: "FEATURES", label: "Возможности", icon: "✨" },
      { type: "PRICING", label: "Тарифы", icon: "💎" },
      { type: "TESTIMONIALS", label: "Отзывы", icon: "💬" },
      { type: "CTA", label: "Призыв к действию", icon: "🎯" },
      { type: "FOOTER", label: "Подвал", icon: "📄" },
    ],
  },
  ECOMMERCE: {
    label: "Магазин",
    icon: "🛒",
    types: [
      { type: "HERO", label: "Баннер", icon: "⚡" },
      { type: "PRODUCTS", label: "Каталог товаров", icon: "📦" },
      { type: "FEATURES", label: "Преимущества", icon: "✨" },
      { type: "TESTIMONIALS", label: "Отзывы", icon: "💬" },
      { type: "CTA", label: "Акция", icon: "🎯" },
      { type: "FOOTER", label: "Подвал", icon: "📄" },
    ],
  },
  MUSIC_LABEL: {
    label: "Музыка",
    icon: "🎵",
    types: [
      { type: "HERO", label: "Обложка", icon: "🎤" },
      { type: "MUSIC_PLAYER", label: "Плеер", icon: "🎵" },
      { type: "FEATURES", label: "О лейбле", icon: "✨" },
      { type: "TESTIMONIALS", label: "Прресса", icon: "📰" },
      { type: "CTA", label: "Контакт", icon: "📩" },
      { type: "FOOTER", label: "Подвал", icon: "📄" },
    ],
  },
  FITNESS: {
    label: "Фитнес",
    icon: "💪",
    types: [
      { type: "HERO", label: "Главный экран", icon: "🏃" },
      { type: "FEATURES", label: "Программы", icon: "💪" },
      { type: "SCHEDULE", label: "Расписание", icon: "📅" },
      { type: "PRICING", label: "Абонементы", icon: "💎" },
      { type: "TESTIMONIALS", label: "Результаты", icon: "🏆" },
      { type: "FOOTER", label: "Подвал", icon: "📄" },
    ],
  },
};

function BlockPreview({ block }: { block: Block }) {
  let content: Record<string, any> = {};
  try { content = JSON.parse(block.content); } catch {}
  let styles: Record<string, any> = {};
  try { styles = JSON.parse(block.styles); } catch {}

  const bg = styles.bg || "#1a1a2e";
  const textColor = styles.textColor || "#ffffff";

  switch (block.type) {
    case "HERO":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">{content.title || "Заголовок"}</h2>
          <p className="opacity-70 mb-4">{content.subtitle || "Подзаголовок"}</p>
          {content.cta && (
            <span className="inline-block gradient-purple text-white px-5 py-2 rounded-full text-sm font-semibold">
              {content.cta}
            </span>
          )}
        </div>
      );
    case "FEATURES":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">{content.title || "Возможности"}</h3>
          <div className="flex flex-wrap gap-2">
            {(content.items || []).map((item: string, i: number) => (
              <span key={i} className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(124,58,237,0.3)" }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      );
    case "PRICING":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">{content.title || "Тарифы"}</h3>
          <div className="flex gap-3">
            {(content.plans || []).map((p: any, i: number) => (
              <div key={i} className="border border-white/10 rounded-lg p-3 text-center flex-1">
                <div className="font-semibold text-sm">{p.name}</div>
                <div className="text-xl font-bold mt-1" style={{ color: "#7C3AED" }}>{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "CTA":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-8 text-center">
          <h3 className="font-bold text-xl mb-1">{content.title || "Готовы?"}</h3>
          <p className="opacity-70 text-sm mb-4">{content.subtitle}</p>
          {content.cta && (
            <span className="inline-block bg-white text-purple-700 px-6 py-2 rounded-full text-sm font-bold">
              {content.cta}
            </span>
          )}
        </div>
      );
    case "TESTIMONIALS":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">{content.title || "Отзывы"}</h3>
          {(content.items || []).map((t: any, i: number) => (
            <div key={i} className="border border-white/10 rounded-lg p-3 mb-2">
              <p className="text-sm opacity-80 italic">"{t.text}"</p>
              <p className="text-xs mt-1 opacity-50">— {t.author}</p>
            </div>
          ))}
        </div>
      );
    case "FOOTER":
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="font-semibold">{content.company || "Компания"}</span>
            <div className="flex gap-4">
              {(content.links || []).map((l: string, i: number) => (
                <span key={i} className="text-xs opacity-50 hover:opacity-80 cursor-pointer">{l}</span>
              ))}
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div style={{ background: bg, color: textColor }} className="rounded-lg p-6">
          <p className="font-semibold">{block.type}</p>
          <p className="text-sm opacity-60 mt-1">Содержимое блока</p>
        </div>
      );
  }
}

function SortableBlock({
  block, selected, onSelect, onDelete, onToggle, preview
}: {
  block: Block; selected: boolean; onSelect: () => void;
  onDelete: () => void; onToggle: () => void; preview: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style} {...attributes}
      className={`relative group rounded-xl border-2 transition-all ${
        selected ? "border-primary/60 shadow-lg shadow-primary/10" : "border-transparent"
      } ${!block.visible ? "opacity-40" : ""}`}
      onClick={onSelect}
    >
      {!preview && (
        <div className="absolute top-2 right-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button {...listeners} className="bg-secondary/90 text-muted-foreground hover:text-foreground px-2 py-1 rounded text-xs cursor-grab active:cursor-grabbing" onClick={(e) => e.stopPropagation()}>⠿</button>
          <button onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className="bg-secondary/90 text-muted-foreground hover:text-foreground px-2 py-1 rounded text-xs">
            {block.visible ? "👁" : "🚫"}
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-2 py-1 rounded text-xs">
            ✕
          </button>
        </div>
      )}
      <BlockPreview block={block} />
    </div>
  );
}

export default function BuilderPage() {
  const [, params] = useRoute("/builder/:siteId");
  const siteId = params?.siteId || "";
  const [, navigate] = useLocation();
  const { user } = useAuthStore();
  const { selectedBlockId, previewMode, sidebarOpen, setSelectedBlock, togglePreview, toggleSidebar } = useBuilderStore();
  const qc = useQueryClient();
  const [publishUrl, setPublishUrl] = useState("");

  useEffect(() => { if (!user) navigate("/auth"); }, [user]);

  const { data: site, isLoading } = useQuery<Site>({
    queryKey: ["site", siteId],
    queryFn: () => sitesApi.get(siteId),
    enabled: !!siteId,
  });

  const [blocks, setBlocks] = useState<Block[]>([]);
  useEffect(() => {
    if (site?.blocks) {
      setBlocks([...site.blocks].sort((a, b) => a.position - b.position));
    }
  }, [site?.blocks]);

  const addBlock = useMutation({
    mutationFn: (data: { type: string; position: number }) => sitesApi.addBlock(siteId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["site", siteId] }),
  });

  const updateBlock = useMutation({
    mutationFn: ({ id, ...data }: Partial<Block> & { id: string }) =>
      sitesApi.updateBlock(siteId, id, data),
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
    const oldIdx = blocks.findIndex((b) => b.id === active.id);
    const newIdx = blocks.findIndex((b) => b.id === over.id);
    const newBlocks = arrayMove(blocks, oldIdx, newIdx);
    setBlocks(newBlocks);
    await reorderMutation.mutateAsync(newBlocks.map((b) => b.id));
  }, [blocks, reorderMutation]);

  const palette = BLOCK_PALETTE[site?.businessType || "LANDING"];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 gradient-purple rounded-xl mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Загрузка редактора...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 border-b border-border px-4 flex items-center gap-3 glass z-50 flex-shrink-0">
        <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground transition p-1.5 rounded-lg hover:bg-secondary">
          ← Назад
        </button>
        <div className="w-px h-5 bg-border" />
        <button onClick={toggleSidebar} className={`p-1.5 rounded-lg transition text-sm ${sidebarOpen ? "bg-primary/20 text-primary" : "hover:bg-secondary text-muted-foreground"}`}>
          ☰
        </button>
        <div className="w-6 h-6 gradient-purple rounded-md flex items-center justify-center text-white text-xs font-bold">S</div>
        <div className="flex-1 min-w-0">
          <span className="text-foreground font-semibold truncate text-sm">{site?.name}</span>
          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
            site?.status === "PUBLISHED" ? "bg-green-500/15 text-green-400" : "bg-amber-500/15 text-amber-400"
          }`}>{site?.status === "PUBLISHED" ? "Опубликован" : "Черновик"}</span>
        </div>
        <span className="text-muted-foreground text-xs">{blocks.length} блоков</span>
        <button onClick={togglePreview}
          className={`px-3 py-1.5 rounded-lg text-sm transition ${previewMode ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary"}`}>
          {previewMode ? "✏ Редактировать" : "👁 Превью"}
        </button>
        <button
          onClick={() => publishMutation.mutate()}
          disabled={publishMutation.isPending}
          className="gradient-purple text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:opacity-90 transition disabled:opacity-50"
        >
          {publishMutation.isPending ? "..." : "↑ Опубликовать"}
        </button>
      </div>

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left palette */}
        <AnimatePresence>
          {sidebarOpen && !previewMode && (
            <motion.div
              initial={{ x: -260, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -260, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-64 border-r border-border flex flex-col flex-shrink-0 bg-card overflow-hidden"
            >
              <div className="p-4 border-b border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Блоки · {palette?.label}</p>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {palette?.types.map((bt) => (
                  <button
                    key={bt.type}
                    onClick={() => addBlock.mutate({ type: bt.type, position: blocks.length })}
                    disabled={addBlock.isPending}
                    className="block-card w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border glass"
                  >
                    <span className="text-xl flex-shrink-0">{bt.icon}</span>
                    <span className="text-foreground text-sm font-medium">{bt.label}</span>
                    <span className="ml-auto text-muted-foreground text-lg opacity-50">+</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#070711]">
          <div className="max-w-3xl mx-auto space-y-3">
            {blocks.length === 0 ? (
              <div className="border-2 border-dashed border-border/50 rounded-2xl p-20 text-center">
                <p className="text-4xl mb-3">🧩</p>
                <p className="text-foreground font-semibold">Холст пуст</p>
                <p className="text-muted-foreground text-sm mt-1">Добавьте блоки из левой панели</p>
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={(e) => setActiveId(e.active.id as string)}
                onDragEnd={handleDragEnd}
              >
                <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                  {blocks.map((block) => (
                    <SortableBlock
                      key={block.id}
                      block={block}
                      selected={selectedBlockId === block.id}
                      preview={previewMode}
                      onSelect={() => setSelectedBlock(block.id === selectedBlockId ? null : block.id)}
                      onDelete={() => deleteBlock.mutate(block.id)}
                      onToggle={() => updateBlock.mutate({ id: block.id, visible: !block.visible })}
                    />
                  ))}
                </SortableContext>
                <DragOverlay>
                  {activeId && (
                    <div className="opacity-80 rounded-xl overflow-hidden pointer-events-none shadow-2xl">
                      <BlockPreview block={blocks.find((b) => b.id === activeId)!} />
                    </div>
                  )}
                </DragOverlay>
              </DndContext>
            )}
          </div>
        </div>

        {/* Right panel — block editor */}
        <AnimatePresence>
          {!previewMode && selectedBlockId && (
            <motion.div
              initial={{ x: 280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 280, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-72 border-l border-border bg-card overflow-y-auto flex-shrink-0"
            >
              {(() => {
                const block = blocks.find((b) => b.id === selectedBlockId);
                if (!block) return null;
                let content: Record<string, any> = {};
                try { content = JSON.parse(block.content); } catch {}

                return (
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Редактор блока</p>
                      <button onClick={() => setSelectedBlock(null)} className="text-muted-foreground hover:text-foreground text-lg">×</button>
                    </div>
                    <p className="text-foreground font-semibold mb-4">{block.type}</p>
                    <div className="space-y-3">
                      {Object.entries(content).map(([key, val]) => (
                        typeof val === "string" ? (
                          <div key={key}>
                            <label className="text-xs text-muted-foreground mb-1 block capitalize">{key}</label>
                            <input
                              className="w-full bg-secondary/50 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:border-primary/50 transition"
                              value={val}
                              onChange={(e) => {
                                const nc = { ...content, [key]: e.target.value };
                                updateBlock.mutate({ id: block.id, content: JSON.stringify(nc) });
                              }}
                            />
                          </div>
                        ) : null
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <button
                        onClick={() => deleteBlock.mutate(block.id)}
                        className="w-full bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 rounded-lg py-2 text-sm transition"
                      >
                        Удалить блок
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Publish success banner */}
      <AnimatePresence>
        {publishUrl && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 glass border border-green-500/30 bg-green-500/10 rounded-xl px-6 py-3 flex items-center gap-4"
          >
            <span className="text-green-400 font-medium text-sm">✓ Сайт опубликован:</span>
            <span className="text-foreground text-sm font-mono">{publishUrl}</span>
            <button onClick={() => setPublishUrl("")} className="text-muted-foreground hover:text-foreground">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
