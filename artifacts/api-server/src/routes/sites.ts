import { Router } from "express";
import { db, sitesTable, blocksTable, siteAnalyticsTable } from "@workspace/db";
import { eq, and, desc, asc } from "drizzle-orm";
import { authUser } from "./auth";

const router = Router();

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function makeStats(days: number) {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(Date.now() - (days - 1 - i) * 86400000);
    const label = d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" });
    const views = Math.floor(Math.random() * 500) + 50;
    const visitors = Math.floor(views * 0.7);
    return {
      date: label,
      views,
      clicks: Math.floor(views * 0.3),
      visitors,
      newRegistrations: Math.floor(Math.random() * 20),
      avgSessionSec: Math.floor(Math.random() * 180) + 60,
    };
  });
}

const BLOCK_DEFAULTS: Record<string, { content: string; styles: string }> = {
  HERO: { content: JSON.stringify({ title: "Добро пожаловать", subtitle: "Опишите ваш продукт", cta: "Начать", bgImage: "" }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff", ctaColor: "#7C3AED", align: "center" }) },
  FEATURES: { content: JSON.stringify({ title: "Возможности", items: [{ icon: "⚡", title: "Быстро", desc: "Мгновенная загрузка" }, { icon: "🔒", title: "Надёжно", desc: "99.9% uptime" }, { icon: "🎨", title: "Красиво", desc: "Современный дизайн" }] }), styles: JSON.stringify({ bg: "#16213e", textColor: "#e2e8f0", columns: 3 }) },
  PRICING: { content: JSON.stringify({ title: "Тарифы", plans: [{ name: "Free", price: "$0", period: "мес", features: ["1 сайт", "5 страниц", "Базовые блоки"] }, { name: "Pro", price: "$19", period: "мес", features: ["10 сайтов", "∞ страниц", "Все блоки", "Аналитика"], highlighted: true }, { name: "Business", price: "$49", period: "мес", features: ["∞ сайтов", "Командный доступ", "Приоритет. поддержка", "API доступ"] }] }), styles: JSON.stringify({ bg: "#0f1923", textColor: "#ffffff" }) },
  TESTIMONIALS: { content: JSON.stringify({ title: "Отзывы", items: [{ text: "Лучший конструктор!", author: "Иван И.", role: "CEO", avatar: "" }, { text: "Сделал сайт за час", author: "Мария П.", role: "Designer", avatar: "" }] }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#cbd5e1" }) },
  CTA: { content: JSON.stringify({ title: "Готовы начать?", subtitle: "Присоединяйтесь к тысячам пользователей", cta: "Попробовать бесплатно", ctaSecondary: "Узнать больше" }), styles: JSON.stringify({ bg: "#7C3AED", textColor: "#ffffff" }) },
  FOOTER: { content: JSON.stringify({ company: "Моя Компания", slogan: "Строим будущее вместе", links: [{ label: "О нас", url: "#" }, { label: "Контакты", url: "#" }, { label: "Политика", url: "#" }], socials: ["twitter", "instagram", "linkedin"] }), styles: JSON.stringify({ bg: "#0a0a0f", textColor: "#64748b" }) },
  PRODUCTS: { content: JSON.stringify({ title: "Каталог", items: [{ name: "Товар 1", price: "1 000₽", image: "", badge: "Новинка" }, { name: "Товар 2", price: "2 500₽", image: "", badge: "" }] }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff", columns: 3 }) },
  GALLERY: { content: JSON.stringify({ title: "Галерея", images: [], columns: 3 }), styles: JSON.stringify({ bg: "#0f1923", textColor: "#ffffff" }) },
  VIDEO: { content: JSON.stringify({ title: "Видео", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", description: "Посмотрите наше видео" }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff" }) },
  TEXT: { content: JSON.stringify({ title: "Заголовок", body: "Здесь будет ваш текст. Расскажите о себе, своей компании или продукте." }), styles: JSON.stringify({ bg: "#16213e", textColor: "#e2e8f0", align: "left" }) },
  STATS: { content: JSON.stringify({ title: "Наши результаты", items: [{ value: "10K+", label: "Клиентов" }, { value: "99%", label: "Довольны" }, { value: "24/7", label: "Поддержка" }, { value: "150+", label: "Стран" }] }), styles: JSON.stringify({ bg: "#0f3460", textColor: "#ffffff" }) },
  TEAM: { content: JSON.stringify({ title: "Команда", members: [{ name: "Алексей К.", role: "CEO", avatar: "" }, { name: "Светлана М.", role: "CTO", avatar: "" }] }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff" }) },
  FAQ: { content: JSON.stringify({ title: "Вопросы и ответы", items: [{ q: "Как начать?", a: "Просто зарегистрируйтесь и создайте сайт." }, { q: "Есть ли бесплатный план?", a: "Да! Бесплатный план всегда доступен." }] }), styles: JSON.stringify({ bg: "#16213e", textColor: "#e2e8f0" }) },
  CONTACTS: { content: JSON.stringify({ title: "Контакты", email: "hello@company.com", phone: "+7 (999) 123-45-67", address: "Москва, ул. Примерная, 1", mapUrl: "" }), styles: JSON.stringify({ bg: "#0f1923", textColor: "#e2e8f0" }) },
  MUSIC_PLAYER: { content: JSON.stringify({ title: "Новый трек", artist: "Исполнитель", album: "Альбом", coverUrl: "", trackUrl: "" }), styles: JSON.stringify({ bg: "#0f172a", textColor: "#f1f5f9" }) },
  DISCOGRAPHY: { content: JSON.stringify({ title: "Дискография", albums: [{ title: "Альбом 1", year: "2024", cover: "" }] }), styles: JSON.stringify({ bg: "#1e293b", textColor: "#e2e8f0" }) },
  SCHEDULE: { content: JSON.stringify({ title: "Расписание", items: [{ day: "Пн-Пт", time: "09:00–22:00", type: "Тренировки" }, { day: "Сб-Вс", time: "10:00–20:00", type: "Открытый зал" }] }), styles: JSON.stringify({ bg: "#1e293b", textColor: "#e2e8f0" }) },
  COACHES: { content: JSON.stringify({ title: "Тренеры", members: [{ name: "Дмитрий С.", role: "Силовые тренировки", avatar: "" }, { name: "Анна В.", role: "Йога", avatar: "" }] }), styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff" }) },
};

// GET /api/sites
router.get("/sites", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const userSites = await db.select().from(sitesTable).where(eq(sitesTable.userId, userId)).orderBy(desc(sitesTable.createdAt));
    const sitesWithBlocks = await Promise.all(userSites.map(async (site) => {
      const blocks = await db.select().from(blocksTable).where(eq(blocksTable.siteId, site.id)).orderBy(asc(blocksTable.position));
      return { ...site, blocks };
    }));
    res.json(sitesWithBlocks);
  } catch (e) { console.error(e); res.status(500).json({ message: "Server error" }); }
});

// GET /api/sites/stats/all
router.get("/sites/stats/all", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  const days = req.query.period === "30d" ? 30 : req.query.period === "90d" ? 90 : 7;
  const chart = makeStats(days);
  const totals = chart.reduce((a, d) => ({
    views: a.views + d.views, clicks: a.clicks + d.clicks,
    visitors: a.visitors + d.visitors, newReg: a.newReg + d.newRegistrations,
  }), { views: 0, clicks: 0, visitors: 0, newReg: 0 });
  res.json({
    views: totals.views, uniqueVisitors: totals.visitors, clicks: totals.clicks,
    newRegistrations: totals.newReg, avgSessionSec: 142, bounceRate: 38,
    period: `${days}d`, dbUsedMb: 18, dbTotalMb: 512, chartData: chart,
  });
});

// POST /api/sites
router.post("/sites", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const { name, subdomain, businessType } = req.body;
    if (!name || !businessType) return res.status(400).json({ message: "name и businessType обязательны" });
    const id = generateId();
    const sub = (subdomain || name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")) + ".lilluucore.com";
    await db.insert(sitesTable).values({
      id, userId, name, subdomain: sub, businessType, status: "DRAFT",
      globalStyles: JSON.stringify({ fontFamily: "Inter", primaryColor: "#7C3AED" }),
    });
    const [site] = await db.select().from(sitesTable).where(eq(sitesTable.id, id)).limit(1);
    res.status(201).json({ ...site, blocks: [] });
  } catch (e) { console.error(e); res.status(500).json({ message: "Server error" }); }
});

// GET /api/sites/:id
router.get("/sites/:id", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const [site] = await db.select().from(sitesTable).where(and(eq(sitesTable.id, req.params.id), eq(sitesTable.userId, userId))).limit(1);
    if (!site) return res.status(404).json({ message: "Site not found" });
    const blocks = await db.select().from(blocksTable).where(eq(blocksTable.siteId, site.id)).orderBy(asc(blocksTable.position));
    res.json({ ...site, blocks });
  } catch (e) { console.error(e); res.status(500).json({ message: "Server error" }); }
});

// GET /api/sites/:id/stats
router.get("/sites/:id/stats", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  const [site] = await db.select().from(sitesTable).where(and(eq(sitesTable.id, req.params.id), eq(sitesTable.userId, userId))).limit(1);
  if (!site) return res.status(404).json({ message: "Site not found" });
  const days = req.query.period === "30d" ? 30 : req.query.period === "90d" ? 90 : 7;
  const chart = makeStats(days);
  const totals = chart.reduce((a, d) => ({ views: a.views + d.views, clicks: a.clicks + d.clicks, visitors: a.visitors + d.visitors, newReg: a.newReg + d.newRegistrations }), { views: 0, clicks: 0, visitors: 0, newReg: 0 });
  res.json({
    views: totals.views, uniqueVisitors: totals.visitors, clicks: totals.clicks,
    newRegistrations: totals.newReg, avgSessionSec: 142, bounceRate: 38,
    period: `${days}d`, dbUsedMb: 18, dbTotalMb: 512, chartData: chart,
  });
});

// DELETE /api/sites/:id
router.delete("/sites/:id", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    await db.delete(sitesTable).where(and(eq(sitesTable.id, req.params.id), eq(sitesTable.userId, userId)));
    res.status(204).send();
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

// POST /api/sites/:id/blocks
router.post("/sites/:id/blocks", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const [site] = await db.select().from(sitesTable).where(and(eq(sitesTable.id, req.params.id), eq(sitesTable.userId, userId))).limit(1);
    if (!site) return res.status(404).json({ message: "Site not found" });
    const { type, position, width } = req.body;
    const defaults = BLOCK_DEFAULTS[type] || { content: "{}", styles: "{}" };
    const id = generateId();
    await db.insert(blocksTable).values({
      id, siteId: site.id, type, position: position ?? 0,
      content: defaults.content, styles: defaults.styles,
      visible: true, width: width ?? 100,
    });
    const [block] = await db.select().from(blocksTable).where(eq(blocksTable.id, id)).limit(1);
    res.status(201).json(block);
  } catch (e) { console.error(e); res.status(500).json({ message: "Server error" }); }
});

// PUT /api/sites/:id/blocks/:blockId
router.put("/sites/:id/blocks/:blockId", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const { content, styles, visible, width } = req.body;
    const updates: any = {};
    if (content !== undefined) updates.content = content;
    if (styles !== undefined) updates.styles = styles;
    if (visible !== undefined) updates.visible = visible;
    if (width !== undefined) updates.width = width;
    await db.update(blocksTable).set(updates).where(eq(blocksTable.id, req.params.blockId));
    const [block] = await db.select().from(blocksTable).where(eq(blocksTable.id, req.params.blockId)).limit(1);
    res.json(block);
  } catch (e) { console.error(e); res.status(500).json({ message: "Server error" }); }
});

// DELETE /api/sites/:id/blocks/:blockId
router.delete("/sites/:id/blocks/:blockId", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    await db.delete(blocksTable).where(eq(blocksTable.id, req.params.blockId));
    res.status(204).send();
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

// PUT /api/sites/:id/blocks/reorder
router.put("/sites/:id/blocks/reorder", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const { ids } = req.body as { ids: string[] };
    await Promise.all(ids.map((id, idx) => db.update(blocksTable).set({ position: idx }).where(eq(blocksTable.id, id))));
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

// POST /api/sites/:id/publish
router.post("/sites/:id/publish", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const [site] = await db.select().from(sitesTable).where(and(eq(sitesTable.id, req.params.id), eq(sitesTable.userId, userId))).limit(1);
    if (!site) return res.status(404).json({ message: "Site not found" });
    const publishedUrl = `https://${site.subdomain}`;
    await db.update(sitesTable).set({ status: "PUBLISHED", publishedUrl, updatedAt: new Date() }).where(eq(sitesTable.id, site.id));
    res.json({ url: publishedUrl, site: { ...site, status: "PUBLISHED", publishedUrl } });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

// PUT /api/sites/:id/styles
router.put("/sites/:id/styles", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    await db.update(sitesTable).set({ globalStyles: req.body.styles || "{}", updatedAt: new Date() }).where(eq(sitesTable.id, req.params.id));
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

export default router;
