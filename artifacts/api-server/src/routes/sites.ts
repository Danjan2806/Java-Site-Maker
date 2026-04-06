import { Router } from "express";
import jwt from "jsonwebtoken";
import { users, JWT_SECRET } from "./auth";

const router = Router();

interface Block {
  id: string;
  type: string;
  position: number;
  content: string;
  styles: string;
  visible: boolean;
  createdAt: string;
}

interface Site {
  id: string;
  userId: string;
  name: string;
  subdomain: string;
  businessType: string;
  status: string;
  publishedUrl: string | null;
  globalStyles: string;
  blocks: Block[];
  createdAt: string;
  updatedAt: string;
}

export const sites = new Map<string, Site>();

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function authMiddleware(req: any, res: any): string | null {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) { res.status(401).json({ message: "Unauthorized" }); return null; }
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET) as { userId: string };
    if (!users.has(payload.userId)) { res.status(401).json({ message: "User not found" }); return null; }
    return payload.userId;
  } catch {
    res.status(401).json({ message: "Invalid token" }); return null;
  }
}

const BLOCK_DEFAULTS: Record<string, { content: string; styles: string }> = {
  HERO: {
    content: JSON.stringify({ title: "Добро пожаловать", subtitle: "Опишите ваш продукт одной строкой", cta: "Начать" }),
    styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff", ctaColor: "#7C3AED" }),
  },
  FEATURES: {
    content: JSON.stringify({ title: "Возможности", items: ["Быстро", "Надёжно", "Удобно"] }),
    styles: JSON.stringify({ bg: "#16213e", textColor: "#e2e8f0" }),
  },
  PRICING: {
    content: JSON.stringify({ title: "Тарифы", plans: [{ name: "Старт", price: "0₽" }, { name: "Про", price: "990₽" }] }),
    styles: JSON.stringify({ bg: "#0f3460", textColor: "#ffffff" }),
  },
  TESTIMONIALS: {
    content: JSON.stringify({ title: "Отзывы", items: [{ text: "Отличный продукт!", author: "Иван И." }] }),
    styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#cbd5e1" }),
  },
  CTA: {
    content: JSON.stringify({ title: "Готовы начать?", subtitle: "Присоединяйтесь сейчас", cta: "Попробовать бесплатно" }),
    styles: JSON.stringify({ bg: "#7C3AED", textColor: "#ffffff" }),
  },
  FOOTER: {
    content: JSON.stringify({ company: "Моя Компания", links: ["О нас", "Контакты", "Политика"] }),
    styles: JSON.stringify({ bg: "#0a0a0f", textColor: "#64748b" }),
  },
  PRODUCTS: {
    content: JSON.stringify({ title: "Каталог", items: [{ name: "Товар 1", price: "1 000₽" }] }),
    styles: JSON.stringify({ bg: "#1a1a2e", textColor: "#ffffff" }),
  },
  MUSIC_PLAYER: {
    content: JSON.stringify({ title: "Новый трек", artist: "Исполнитель" }),
    styles: JSON.stringify({ bg: "#0f172a", textColor: "#f1f5f9" }),
  },
  SCHEDULE: {
    content: JSON.stringify({ title: "Расписание", days: ["Пн: 09:00-20:00", "Вт: 09:00-20:00"] }),
    styles: JSON.stringify({ bg: "#1e293b", textColor: "#e2e8f0" }),
  },
};

// GET /api/sites
router.get("/sites", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const userSites = [...sites.values()].filter((s) => s.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json(userSites);
});

// POST /api/sites
router.post("/sites", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const { name, subdomain, businessType } = req.body;
  if (!name || !businessType) return res.status(400).json({ message: "name и businessType обязательны" });
  const id = generateId();
  const site: Site = {
    id, userId, name,
    subdomain: subdomain || name.toLowerCase().replace(/\s+/g, "-"),
    businessType,
    status: "DRAFT",
    publishedUrl: null,
    globalStyles: JSON.stringify({ fontFamily: "Inter", primaryColor: "#7C3AED" }),
    blocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  sites.set(id, site);
  res.status(201).json(site);
});

// GET /api/sites/:id
router.get("/sites/:id", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  res.json(site);
});

// DELETE /api/sites/:id
router.delete("/sites/:id", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  sites.delete(req.params.id);
  res.status(204).send();
});

// POST /api/sites/:id/blocks
router.post("/sites/:id/blocks", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  const { type, position } = req.body;
  const defaults = BLOCK_DEFAULTS[type] || { content: "{}", styles: "{}" };
  const block: Block = {
    id: generateId(), type, position: position ?? site.blocks.length,
    content: defaults.content, styles: defaults.styles,
    visible: true, createdAt: new Date().toISOString(),
  };
  site.blocks.push(block);
  site.updatedAt = new Date().toISOString();
  res.status(201).json(block);
});

// PUT /api/sites/:id/blocks/:blockId
router.put("/sites/:id/blocks/:blockId", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  const block = site.blocks.find((b) => b.id === req.params.blockId);
  if (!block) return res.status(404).json({ message: "Block not found" });
  const { content, styles, visible } = req.body;
  if (content !== undefined) block.content = content;
  if (styles !== undefined) block.styles = styles;
  if (visible !== undefined) block.visible = visible;
  site.updatedAt = new Date().toISOString();
  res.json(block);
});

// DELETE /api/sites/:id/blocks/:blockId
router.delete("/sites/:id/blocks/:blockId", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  site.blocks = site.blocks.filter((b) => b.id !== req.params.blockId);
  site.updatedAt = new Date().toISOString();
  res.status(204).send();
});

// PUT /api/sites/:id/blocks/reorder
router.put("/sites/:id/blocks/reorder", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  const { ids } = req.body as { ids: string[] };
  ids.forEach((id, idx) => {
    const block = site.blocks.find((b) => b.id === id);
    if (block) block.position = idx;
  });
  site.updatedAt = new Date().toISOString();
  res.json(site.blocks);
});

// POST /api/sites/:id/publish
router.post("/sites/:id/publish", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  site.status = "PUBLISHED";
  site.publishedUrl = `https://${site.subdomain}.saas.demo`;
  site.updatedAt = new Date().toISOString();
  res.json({ url: site.publishedUrl, site });
});

// PUT /api/sites/:id/styles
router.put("/sites/:id/styles", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  site.globalStyles = req.body.styles || "{}";
  site.updatedAt = new Date().toISOString();
  res.json(site);
});

// GET /api/sites/:id/stats
router.get("/sites/:id/stats", (req, res) => {
  const userId = authMiddleware(req, res);
  if (!userId) return;
  const site = sites.get(req.params.id);
  if (!site || site.userId !== userId) return res.status(404).json({ message: "Site not found" });
  res.json({
    views: Math.floor(Math.random() * 5000) + 100,
    uniqueVisitors: Math.floor(Math.random() * 2000) + 50,
    bounceRate: Math.floor(Math.random() * 40) + 30,
    avgSession: `${Math.floor(Math.random() * 4) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
    chartData: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString("ru-RU", { weekday: "short" }),
      views: Math.floor(Math.random() * 500) + 50,
    })),
  });
});

export default router;
