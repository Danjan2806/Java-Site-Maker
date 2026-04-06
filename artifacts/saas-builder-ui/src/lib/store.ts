import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  userId: string; email: string; firstName: string; lastName: string; token: string;
}

interface AuthStore {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => {
        if (user) localStorage.setItem("sb_token", user.token);
        else localStorage.removeItem("sb_token");
        set({ user });
      },
      logout: () => {
        localStorage.removeItem("sb_token");
        set({ user: null });
      },
    }),
    { name: "sb-auth" }
  )
);

interface BuilderStore {
  selectedBlockId: string | null;
  previewMode: boolean;
  sidebarOpen: boolean;
  setSelectedBlock: (id: string | null) => void;
  togglePreview: () => void;
  toggleSidebar: () => void;
}

export const useBuilderStore = create<BuilderStore>((set) => ({
  selectedBlockId: null,
  previewMode: false,
  sidebarOpen: true,
  setSelectedBlock: (id) => set({ selectedBlockId: id }),
  togglePreview: () => set((s) => ({ previewMode: !s.previewMode, selectedBlockId: null })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
