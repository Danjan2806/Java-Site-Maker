import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { sitesApi, Block, Site, Page } from "@/lib/api";
import {
  ArrowLeft, Globe, Eye, Monitor, Tablet, Smartphone,
  Image, Video, Music, ShoppingBag, FileText, Phone,
  MapPin, Code2
} from "@/lib/icons";

function parseContent(block: Block) { try { return JSON.parse(block.content); } catch { return {}; } }
function parseStyles(block: Block) { try { return JSON.parse(block.styles); } catch { return {}; } }

function AnimWrap({ animation, children }: { animation?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!animation);
  useEffect(() => {
    if (!animation || !ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [animation]);
  if (!animation) return <>{children}</>;
  return <div ref={ref} data-anim={animation} className={`block-anim${visible ? " block-anim-visible" : ""}`}>{children}</div>;
}

function LiveBlock({ block }: { block: Block }) {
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

  const anchorId = s.anchorId || undefined;

  switch (block.type) {
    case "HERO":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#fff", minHeight: s.minHeight || "80vh" }} className="w-full py-20 px-8 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-black mb-4 leading-tight max-w-3xl">{c.title || "Заголовок"}</h1>
          <p className="text-lg opacity-60 mb-8 max-w-xl">{c.subtitle || "Подзаголовок"}</p>
          <div className="flex gap-4">
            <a href={c.ctaUrl || "#"} className="text-base px-8 py-3 rounded-xl font-bold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.cta || "Начать"}</a>
            {c.ctaSecondary && <a href={c.ctaSecondaryUrl || "#"} className="text-base px-8 py-3 rounded-xl border border-white/20 font-medium">{c.ctaSecondary}</a>}
          </div>
        </div>
      );
    case "FEATURES":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-3">{c.title}</h2>
          <p className="text-base opacity-50 text-center mb-10 max-w-lg mx-auto">{c.subtitle}</p>
          <div className="grid gap-6 max-w-5xl mx-auto" style={{ gridTemplateColumns: `repeat(${Math.min((c.items || []).length || 1, s.columns || 3)}, 1fr)` }}>
            {(c.items || []).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-2xl p-6 text-center">
                {it.iconUrl ? (
                  <img src={it.iconUrl} className="w-12 h-12 mx-auto mb-4 object-contain" />
                ) : (
                  <div className="w-12 h-12 bg-purple-600/30 rounded-xl mx-auto mb-4 flex items-center justify-center text-purple-400 text-xl">{it.icon || "◆"}</div>
                )}
                <h3 className="text-base font-bold mb-2">{it.title}</h3>
                <p className="text-sm opacity-50">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case "PRICING":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-2">{c.title}</h2>
          <p className="text-base opacity-50 text-center mb-10">{c.subtitle}</p>
          <div className="grid gap-6 max-w-4xl mx-auto" style={{ gridTemplateColumns: `repeat(${(c.plans || []).length}, 1fr)` }}>
            {(c.plans || []).map((p: any, i: number) => (
              <div key={i} className={`rounded-2xl p-6 ${p.highlighted ? "bg-purple-600 ring-2 ring-purple-400 shadow-lg shadow-purple-500/20" : "bg-white/6"}`}>
                <p className="text-sm font-semibold opacity-60 mb-2">{p.name}</p>
                <p className="text-4xl font-black">{p.price}</p>
                <p className="text-sm opacity-40">/{p.period}</p>
                <div className="mt-4 space-y-2">
                  {(p.features || []).map((f: string, j: number) => <p key={j} className="text-sm opacity-70">✓ {f}</p>)}
                </div>
                <a href={p.ctaUrl || "#"} className={`block mt-5 text-sm text-center py-2.5 rounded-xl font-bold ${p.highlighted ? "bg-white text-purple-700" : "bg-white/10 hover:bg-white/15"} transition`}>{p.cta}</a>
              </div>
            ))}
          </div>
        </div>
      );
    case "TESTIMONIALS":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#cbd5e1" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-2">{c.title}</h2>
          {c.subtitle && <p className="text-base opacity-50 text-center mb-8">{c.subtitle}</p>}
          <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto mt-6">
            {(c.items || []).map((it: any, i: number) => (
              <div key={i} className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <div className="text-yellow-400 text-sm mb-3">★★★★★</div>
                <p className="text-sm italic mb-4 opacity-80">"{it.text}"</p>
                <div className="flex items-center gap-3 mt-3">
                  {it.avatar ? (
                    <img src={it.avatar} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-purple-600/30 flex items-center justify-center text-sm font-bold text-purple-300 flex-shrink-0">{(it.author || "?")[0]}</div>
                  )}
                  <div>
                    <p className="text-sm font-semibold">{it.author}</p>
                    <p className="text-xs opacity-40">{it.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "STATS":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          <div className="grid grid-cols-4 gap-6 max-w-4xl mx-auto">
            {(c.items || []).map((it: any, i: number) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-black text-purple-400 mb-2">{it.value}</p>
                <p className="text-sm opacity-50">{it.label}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case "TEAM":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          <div className="flex gap-6 justify-center max-w-4xl mx-auto">
            {(c.members || []).map((m: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-2xl p-6 text-center flex-1 max-w-[200px]">
                {m.avatar ? (
                  <img src={m.avatar} className="w-16 h-16 rounded-full object-cover mx-auto mb-3" />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-xl font-bold">{(m.name || "?")[0]}</div>
                )}
                <p className="text-sm font-bold">{m.name}</p>
                <p className="text-xs opacity-40 mt-1">{m.role}</p>
                {m.bio && <p className="text-xs opacity-30 mt-2">{m.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      );
    case "FAQ":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          <div className="space-y-3 max-w-2xl mx-auto">
            {(c.items || []).map((it: any, i: number) => (
              <details key={i} className="border border-white/8 rounded-2xl overflow-hidden group">
                <summary className="p-5 cursor-pointer text-base font-semibold flex justify-between items-center hover:bg-white/3 transition">
                  {it.q}<span className="text-purple-400 text-lg group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm opacity-60 leading-relaxed">{it.a}</div>
              </details>
            ))}
          </div>
        </div>
      );
    case "CTA":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-20 px-8 flex flex-col items-center text-center">
          <h2 className="text-4xl font-black mb-3 max-w-2xl">{c.title}</h2>
          <p className="text-base opacity-60 mb-8">{c.subtitle}</p>
          <div className="flex gap-4">
            <a href={c.ctaUrl || "#"} className="text-base px-8 py-3 bg-white text-purple-700 rounded-xl font-bold">{c.cta}</a>
            {c.ctaSecondary && <a href={c.ctaSecondaryUrl || "#"} className="text-base px-8 py-3 border border-white/40 rounded-xl">{c.ctaSecondary}</a>}
          </div>
        </div>
      );
    case "TEXT":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0", textAlign: (s.align as any) || "left" }} className="w-full py-16 px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{c.title}</h2>
            <div className="text-base opacity-60 leading-relaxed whitespace-pre-wrap">{c.body}</div>
            {c.link && <a href={c.link} className="text-base text-purple-400 mt-4 inline-flex items-center gap-1 font-semibold">{c.linkLabel || "Подробнее"} →</a>}
          </div>
        </div>
      );
    case "GALLERY": {
      const allImgs: { url: string; caption?: string }[] = [
        ...(c.galleryItems || []).filter((g: any) => g.url),
        ...(c.images || []).map((url: string) => ({ url })),
      ];
      const galCols = c.columns || 3;
      return (
        <div id={anchorId} style={bgStyle} className="w-full py-16 px-8">
          <h2 style={{ color: s.textColor || "#fff" }} className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          {allImgs.length > 0 ? (
            <div className="grid gap-4 max-w-5xl mx-auto" style={{ gridTemplateColumns: `repeat(${galCols}, 1fr)` }}>
              {allImgs.map((img, i: number) => (
                <div key={i}>
                  <img src={img.url} className="w-full h-48 object-cover rounded-xl" />
                  {img.caption && <p style={{ color: s.textColor || "#fff" }} className="text-sm opacity-50 text-center mt-2">{img.caption}</p>}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 max-w-5xl mx-auto" style={{ gridTemplateColumns: `repeat(${galCols}, 1fr)` }}>
              {Array.from({ length: galCols }).map((_, i) => (
                <div key={i} className="h-48 bg-white/5 rounded-xl border border-dashed border-white/10 flex items-center justify-center">
                  <Image size={32} className="text-white/15" />
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    case "VIDEO":
      return (
        <div id={anchorId} style={bgStyle} className="w-full py-16 px-8">
          <h2 style={{ color: s.textColor || "#fff" }} className="text-3xl font-bold text-center mb-6">{c.title}</h2>
          <div className="max-w-3xl mx-auto bg-black/50 rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9", position: "relative" }}>
            {c.url
              ? <iframe src={c.url} className="absolute inset-0 w-full h-full" allowFullScreen />
              : <div className="w-full h-full flex items-center justify-center text-white/20"><Video size={48} /></div>
            }
          </div>
          {c.description && <p style={{ color: s.textColor || "#fff" }} className="text-base opacity-60 text-center mt-4 max-w-xl mx-auto">{c.description}</p>}
        </div>
      );
    case "PRODUCTS":
      return (
        <div style={bgStyle} className="w-full py-16 px-8">
          <h2 style={{ color: s.textColor || "#fff" }} className="text-3xl font-bold text-center mb-3">{c.title}</h2>
          <p style={{ color: s.textColor || "#fff" }} className="text-base opacity-50 text-center mb-10">{c.subtitle}</p>
          <div className="grid gap-6 max-w-5xl mx-auto" style={{ gridTemplateColumns: `repeat(${Math.min((c.items||[]).length, s.columns||3)}, 1fr)` }}>
            {(c.items || []).map((p: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-2xl overflow-hidden border border-white/5">
                <div className="h-48 bg-white/4 flex items-center justify-center">
                  {p.image ? <img src={p.image} className="w-full h-full object-cover" /> : <ShoppingBag size={32} className="text-white/15" />}
                </div>
                <div className="p-5">
                  {p.badge && <span className="text-xs bg-purple-600 text-white px-2.5 py-0.5 rounded-full font-semibold mb-2 inline-block">{p.badge}</span>}
                  <p style={{ color: s.textColor || "#fff" }} className="text-base font-semibold">{p.name}</p>
                  <p className="text-purple-400 font-bold text-xl mt-1">{p.price}</p>
                  <button className="mt-3 w-full text-sm py-2.5 bg-purple-600 text-white rounded-xl text-center font-semibold">В корзину</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "CONTACTS":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">{c.title}</h2>
            <p className="text-base opacity-50 mb-8">{c.subtitle}</p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                {c.email && <div className="flex items-center gap-3 text-base"><span className="text-purple-400">✉</span>{c.email}</div>}
                {c.phone && <div className="flex items-center gap-3 text-base"><span className="text-purple-400">☎</span>{c.phone}</div>}
                {c.address && <div className="flex items-center gap-3 text-base"><span className="text-purple-400">📍</span>{c.address}</div>}
                {c.telegram && <div className="flex items-center gap-3 text-base"><span className="text-purple-400">✈</span>{c.telegram}</div>}
              </div>
            </div>
          </div>
        </div>
      );
    case "FORM":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <div className="max-w-md mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">{c.title}</h2>
            <div className="space-y-4">
              {(c.fields || []).map((f: any, i: number) => (
                <div key={i}>
                  <label className="text-sm opacity-60 mb-1 block">{f.label}</label>
                  {f.type === "textarea"
                    ? <textarea className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm border border-white/8" placeholder={f.placeholder} rows={3} />
                    : <input className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm border border-white/8" placeholder={f.placeholder || f.label} type={f.type || "text"} />
                  }
                </div>
              ))}
              <button className="w-full text-base text-center py-3 rounded-xl font-bold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.ctaLabel || "Отправить"}</button>
            </div>
          </div>
        </div>
      );
    case "HEADER_MENU":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full px-8 py-4 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl">
          <span className="text-lg font-bold">{c.logo}</span>
          <div className="flex gap-8">
            {(c.links || []).map((l: any, i: number) => (
              <a key={i} href={l.url || "#"} className={`text-sm ${l.active ? "text-purple-400 font-semibold" : "opacity-60 hover:opacity-100"} transition`}>{l.label}</a>
            ))}
          </div>
          {!c.hideCta && <a href={c.ctaUrl || "#"} className="text-sm px-5 py-2 rounded-xl font-semibold" style={{ backgroundColor: s.ctaColor || "#7C3AED", color: "#fff" }}>{c.cta}</a>}
        </div>
      );
    case "FOOTER":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#475569" }} className="w-full py-12 px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between gap-6 mb-8">
              <div>
                <p className="text-base font-bold text-white/60 mb-1">{c.company}</p>
                <p className="text-sm opacity-50">{c.slogan}</p>
              </div>
              <div className="flex gap-6 flex-wrap">
                {(c.links || []).map((l: any, i: number) => <a key={i} href={l.url || "#"} className="text-sm hover:text-white/70 transition">{l.label}</a>)}
              </div>
            </div>
            <div className="border-t border-white/5 pt-6 text-sm opacity-40">{c.copyright}</div>
          </div>
        </div>
      );
    case "SCHEDULE":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">{c.title}</h2>
            <div className="space-y-3">
              {(c.items || []).map((it: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-white/8">
                  <p className="text-base font-semibold">{it.type}</p>
                  <p className="text-sm opacity-50">{it.trainer}</p>
                  <p className="text-sm opacity-60">{it.day}</p>
                  <p className="text-sm text-purple-400 font-semibold">{it.time}</p>
                  <a href={it.ctaUrl || "#"} className="text-sm bg-purple-600/20 text-purple-400 px-4 py-1.5 rounded-full font-semibold">Записаться</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "COACHES":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#fff" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          <div className="flex gap-6 justify-center max-w-4xl mx-auto">
            {(c.members || []).map((m: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-2xl p-6 text-center flex-1 max-w-[220px]">
                {m.avatar ? (
                  <img src={m.avatar} className="w-20 h-20 rounded-full object-cover mx-auto mb-4" />
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">{(m.name || "?")[0]}</div>
                )}
                <p className="text-base font-bold">{m.name}</p>
                <p className="text-sm opacity-40 mt-1">{m.role}</p>
                {m.bio && <p className="text-xs opacity-30 mt-2">{m.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      );
    case "BLOG":
      return (
        <div id={anchorId} style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold mb-3">{c.title}</h2>
          <p className="text-base opacity-50 mb-10">{c.subtitle}</p>
          <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
            {(c.items || []).map((it: any, i: number) => (
              <a key={i} href={it.url || "#"} className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition block">
                <div className="h-32 bg-white/4 border-b border-white/5 flex items-center justify-center overflow-hidden">
                  {it.image ? (
                    <img src={it.image} className="w-full h-full object-cover" />
                  ) : (
                    <FileText size={28} className="text-white/15" />
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs bg-purple-600/20 text-purple-400 px-2.5 py-0.5 rounded-full font-semibold">{it.tag}</span>
                  <p className="text-base font-bold mt-3">{it.title}</p>
                  {it.preview && <p className="text-sm opacity-50 mt-2 line-clamp-2">{it.preview}</p>}
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm opacity-40">{it.date}</span>
                    <span className="text-sm text-purple-400 font-semibold">Читать →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      );
    case "MUSIC_PLAYER":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#f1f5f9" }} className="w-full py-16 px-8 flex items-center gap-8 justify-center">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl flex items-center justify-center flex-shrink-0">
            {c.coverUrl ? <img src={c.coverUrl} className="w-full h-full object-cover rounded-2xl" /> : <Music size={40} className="text-white" />}
          </div>
          <div>
            <h3 className="text-2xl font-bold">{c.title}</h3>
            <p className="text-base opacity-60">{c.artist} · {c.album}</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 w-48 bg-white/10 rounded-full"><div className="h-full w-1/3 bg-purple-400 rounded-full" /></div>
              <span className="text-xs opacity-40">0:00</span>
            </div>
            <div className="flex gap-3 mt-4">
              {c.spotifyUrl && <a href={c.spotifyUrl} className="text-sm bg-green-600 text-white px-4 py-1.5 rounded-lg font-semibold">Spotify</a>}
              {c.appleUrl && <a href={c.appleUrl} className="text-sm bg-pink-600 text-white px-4 py-1.5 rounded-lg font-semibold">Apple Music</a>}
              {c.youtubeUrl && <a href={c.youtubeUrl} className="text-sm bg-red-600 text-white px-4 py-1.5 rounded-lg font-semibold">YouTube</a>}
            </div>
          </div>
        </div>
      );
    case "DISCOGRAPHY":
      return (
        <div style={{ ...bgStyle, color: s.textColor || "#e2e8f0" }} className="w-full py-16 px-8">
          <h2 className="text-3xl font-bold text-center mb-10">{c.title}</h2>
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
            {(c.albums || []).map((a: any, i: number) => (
              <div key={i} className="bg-white/6 rounded-2xl overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-purple-800 to-indigo-900 flex items-center justify-center">
                  {a.cover ? <img src={a.cover} className="w-full h-full object-cover" /> : <Music size={32} className="text-white/30" />}
                </div>
                <div className="p-4">
                  <p className="text-base font-bold">{a.title}</p>
                  <p className="text-sm opacity-40">{a.year} · {a.tracks} треков</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "MAP":
      return (
        <div id={anchorId} style={bgStyle} className="w-full py-16 px-8">
          {c.title && <h2 style={{ color: s.textColor || "#fff" }} className="text-3xl font-bold text-center mb-6">{c.title}</h2>}
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden" style={{ height: c.height || "400px" }}>
            {c.embedUrl ? (
              <iframe src={c.embedUrl} className="w-full h-full border-0" allowFullScreen loading="lazy" />
            ) : (
              <div className="w-full h-full bg-white/5 flex flex-col items-center justify-center text-white/20 gap-2">
                <MapPin size={48} />
                <span className="text-sm">Карта не настроена</span>
              </div>
            )}
          </div>
        </div>
      );
    case "ZERO_BLOCK":
      return (
        <div id={anchorId} style={{ ...bgStyle, minHeight: c.height || "400px" }} className="w-full relative">
          {c.html ? (
            <iframe
              srcDoc={`<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:sans-serif;color:#fff;background:transparent}</style></head><body>${c.html}</body></html>`}
              sandbox="allow-same-origin"
              className="w-full border-0"
              style={{ minHeight: c.height || "400px" }}
            />
          ) : (
            <div className="flex items-center justify-center h-full min-h-[200px] text-white/20">
              <span className="text-sm">Zero Block</span>
            </div>
          )}
        </div>
      );
    default:
      return (
        <div className="w-full py-8 px-8 bg-white/3 text-center text-sm text-white/30">
          Блок: {block.type}
        </div>
      );
  }
}

export default function PreviewPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const [, nav] = useLocation();
  const [site, setSite] = useState<Site | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [pages, setPages] = useState<Page[]>([]);
  const [activePage, setActivePage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [siteState, setSiteState] = useState<"ok" | "frozen" | "draft" | "notfound">("ok");
  const [frozenReason, setFrozenReason] = useState("");
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    if (!siteId) return;
    setLoading(true);
    sitesApi.getPublic(siteId).then(data => {
      setSite(data.site);
      setBlocks(data.blocks);
      setPages(data.pages);
      setActivePage(data.pages[0]?.id || null);
      setSiteState("ok");
    }).catch((err: any) => {
      const status = err?.response?.status;
      const msg = err?.response?.data?.message;
      if (status === 403 && msg === "frozen") {
        setSiteState("frozen");
        setFrozenReason(err?.response?.data?.frozenReason || "Нарушение пользовательского соглашения");
      } else if (status === 404 && msg === "draft") {
        setSiteState("draft");
      } else {
        setSiteState("notfound");
        setError("Сайт не найден или был удалён");
      }
    }).finally(() => setLoading(false));
  }, [siteId]);

  const filteredBlocks = activePage
    ? blocks.filter(b => b.pageId === activePage || !b.pageId)
    : blocks;

  const viewWidths = { desktop: "100%", tablet: "768px", mobile: "375px" };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070711] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!loading && siteState === "frozen") {
    return (
      <div className="min-h-screen bg-[#070711] flex items-center justify-center text-white p-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">❄</span>
          </div>
          <h2 className="text-2xl font-black mb-3 text-white">Сайт заморожен</h2>
          <p className="text-white/50 text-sm mb-4 leading-relaxed">
            Этот сайт временно недоступен по решению модерации.
          </p>
          <div className="bg-blue-500/8 border border-blue-500/20 rounded-xl p-4 mb-6 text-left">
            <p className="text-xs text-blue-400/70 font-semibold uppercase tracking-wider mb-1">Причина</p>
            <p className="text-blue-300 text-sm">{frozenReason}</p>
          </div>
          <div className="text-white/30 text-xs leading-relaxed">
            Если вы являетесь владельцем этого сайта, обратитесь в поддержку:{" "}
            <a href="mailto:support@lilluucore.com" className="text-purple-400 hover:underline">support@lilluucore.com</a>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5">
            <span className="text-xs text-white/15">Создано с помощью </span>
            <span className="text-xs text-purple-400/50 font-semibold">lilluucore</span>
          </div>
        </div>
      </div>
    );
  }

  if (!loading && siteState === "draft") {
    return (
      <div className="min-h-screen bg-[#070711] flex items-center justify-center text-white p-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
            <Globe size={36} className="text-white/20" />
          </div>
          <h2 className="text-2xl font-black mb-3 text-white">Сайт не опубликован</h2>
          <p className="text-white/40 text-sm mb-6 leading-relaxed">
            Этот сайт ещё не был опубликован. Возможно, ссылка устарела или сайт был переведён в режим черновика.
          </p>
          <button onClick={() => nav("/dashboard")} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition text-sm">
            На дашборд
          </button>
          <div className="mt-6 pt-4 border-t border-white/5">
            <span className="text-xs text-white/15">Создано с помощью </span>
            <span className="text-xs text-purple-400/50 font-semibold">lilluucore</span>
          </div>
        </div>
      </div>
    );
  }

  if (!loading && (siteState === "notfound" || !site)) {
    return (
      <div className="min-h-screen bg-[#070711] flex items-center justify-center text-white">
        <div className="text-center">
          <Globe size={48} className="text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Сайт не найден</h2>
          <p className="text-white/50 mb-6">{error || "Этот сайт не существует или был удалён"}</p>
          <button onClick={() => nav("/dashboard")} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl font-semibold">
            На дашборд
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070711] flex flex-col">
      <div className="sticky top-0 z-50 bg-[#0a0a1a]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center gap-4">
          <button onClick={() => nav("/dashboard")} className="flex items-center gap-1.5 text-white/50 hover:text-white transition text-sm">
            <ArrowLeft size={14} /> Назад
          </button>
          <div className="w-px h-5 bg-white/10" />
          <div className="flex items-center gap-2">
            <Eye size={14} className="text-purple-400" />
            <span className="text-sm font-semibold text-white">{site?.name}</span>
            <span className="text-xs text-white/30 font-mono">{site?.subdomain}</span>
          </div>

          {pages.length > 1 && (
            <>
              <div className="w-px h-5 bg-white/10" />
              <div className="flex gap-1">
                {pages.map(p => (
                  <button key={p.id} onClick={() => setActivePage(p.id)}
                    className={`text-xs px-3 py-1 rounded-lg transition ${activePage === p.id ? "bg-purple-600 text-white" : "text-white/40 hover:text-white/70"}`}>
                    {p.name}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="ml-auto flex items-center gap-1 bg-white/5 rounded-lg p-0.5">
            {([["desktop", Monitor], ["tablet", Tablet], ["mobile", Smartphone]] as const).map(([mode, Icon]) => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className={`p-1.5 rounded-md transition ${viewMode === mode ? "bg-purple-600 text-white" : "text-white/30 hover:text-white/60"}`}>
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-start justify-center py-6 px-4 overflow-auto">
        <div className="transition-all duration-300" style={{ width: viewWidths[viewMode], maxWidth: "100%" }}>
          <div className="bg-[#0a0a14] rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5">
            {filteredBlocks.map(block => {
              const st = parseStyles(block);
              return (
                <AnimWrap key={block.id} animation={st.animation}>
                  <LiveBlock block={block} />
                </AnimWrap>
              );
            })}
            {filteredBlocks.length === 0 && (
              <div className="py-20 text-center text-white/20">
                <p className="text-base">На этой странице пока нет блоков</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-3 text-center">
        <span className="text-xs text-white/20">Создано с помощью </span>
        <span className="text-xs text-purple-400 font-semibold">lilluucore</span>
      </div>
    </div>
  );
}
