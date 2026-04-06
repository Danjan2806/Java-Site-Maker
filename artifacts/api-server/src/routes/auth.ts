import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();
const JWT_SECRET = process.env.SESSION_SECRET || "saas-builder-dev-secret-key-2024";

interface User {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export const users = new Map<string, User>();

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

router.post("/auth/register", async (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ message: "Все поля обязательны" });
  }
  if ([...users.values()].find((u) => u.email === email)) {
    return res.status(409).json({ message: "Email уже зарегистрирован" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const id = generateId();
  const user: User = { id, email, passwordHash, firstName, lastName, createdAt: new Date().toISOString() };
  users.set(id, user);
  const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, userId: id, email, firstName, lastName });
});

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = [...users.values()].find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "Неверный email или пароль" });
  }
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, userId: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName });
});

router.get("/auth/me", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ message: "Unauthorized" });
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET) as { userId: string };
    const user = users.get(payload.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ userId: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName });
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
});

export { JWT_SECRET };
export default router;
