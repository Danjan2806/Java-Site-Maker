import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db, usersTable, userSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();
export const JWT_SECRET = process.env.SESSION_SECRET || "saas-builder-dev-secret-key-2024";

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function authUser(req: any, res: any): string | null {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) { res.status(401).json({ message: "Unauthorized" }); return null; }
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET) as { userId: string };
    return payload.userId;
  } catch { res.status(401).json({ message: "Invalid token" }); return null; }
}

router.post("/auth/register", async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    if (!email || !password || !firstName || !lastName)
      return res.status(400).json({ message: "Все поля обязательны" });

    const existing = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
    if (existing.length) return res.status(409).json({ message: "Email уже зарегистрирован" });

    const passwordHash = await bcrypt.hash(password, 10);
    const id = generateId();
    await db.insert(usersTable).values({ id, email, passwordHash, firstName, lastName, plan: "free" });
    await db.insert(userSettingsTable).values({ userId: id, theme: "dark", notifications: true });

    const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, userId: id, email, firstName, lastName, plan: "free" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ message: "Неверный email или пароль" });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, userId: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, plan: user.plan });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/auth/me", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ userId: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, plan: user.plan });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

router.get("/auth/settings", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const [s] = await db.select().from(userSettingsTable).where(eq(userSettingsTable.userId, userId)).limit(1);
    res.json(s || { theme: "dark", notifications: true });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

router.put("/auth/settings", async (req, res) => {
  const userId = authUser(req, res);
  if (!userId) return;
  try {
    const { theme, notifications } = req.body;
    await db.update(userSettingsTable)
      .set({ theme, notifications, updatedAt: new Date() })
      .where(eq(userSettingsTable.userId, userId));
    res.json({ theme, notifications });
  } catch (e) { res.status(500).json({ message: "Server error" }); }
});

export { authUser };
export default router;
