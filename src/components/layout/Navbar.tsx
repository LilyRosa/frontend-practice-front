"use client";

import { useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/Button";
import { useTheme } from "../ui/ThemeContext";

export function Navbar() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline">
      <div className="max-w-5xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo / nombre */}
        <button
          onClick={() => router.push("/")}
          className="text-title-medium text-primary font-bold hover:opacity-80 transition-opacity"
        >
          Miniproyectos
        </button>

        {/* Acciones */}
        <div className="flex items-center gap-2">
          {/* Iniciar sesión */}
          <button
            onClick={() => router.push("/auth/login")}
            className="px-3 py-2 rounded-xl text-label-large text-on-surface/70 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            Iniciar Sesión
          </button>

          {/* Registrarse */}
          <button
            onClick={() => router.push("/auth/register")}
            className="px-3 py-2 rounded-xl text-label-large text-on-surface/70 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            Registrarse
          </button>

          {/* Toggle de tema */}
          <Button
            variant="icon"
            icon={theme === "light" ? Moon : Sun}
            iconSize={20}
            onClick={toggleTheme}
          />
        </div>
      </div>
    </header>
  );
}
