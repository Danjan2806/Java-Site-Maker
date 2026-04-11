import { useLocation } from "wouter";

export default function NotFound() {
  const [, nav] = useLocation();
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="text-7xl mb-4">🔍</div>
        <h1 className="text-3xl font-black text-foreground mb-2">404</h1>
        <p className="text-muted-foreground mb-6">Страница не найдена</p>
        <button onClick={() => nav("/")} className="gradient-purple text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition">
          На главную
        </button>
      </div>
    </div>
  );
}
