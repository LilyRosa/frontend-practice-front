"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/src/api/auth/service/auth.service";
import { useToast } from "@/src/components/ui/ToastContext";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (password !== confirmPassword) {
      showToast("Las contraseñas no coinciden", "error");
      return;
    }

    setLoading(true);
    try {
      await register({ username, password });
      showToast("Registro exitoso. Inicia sesión.", "success");
      router.push("/auth/login");
    } catch (err: any) {
      const message = err?.response?.data?.message || "Error al registrarse";
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md p-8 md:p-10 rounded-3xl bg-surface border border-outline shadow-lg space-y-6">
        <h1 className="text-headline-large text-primary text-center font-bold">
          Crear cuenta
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            id="username"
            label="Usuario"
            placeholder="Elige un nombre de usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <Input
            id="password"
            label="Contraseña"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Input
            id="confirm"
            label="Confirmar contraseña"
            type="password"
            placeholder="Repite la contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <Button variant="primary" disabled={loading} onClick={handleSubmit}>
            {loading ? "Registrando..." : "Registrarse"}
          </Button>
        </form>

        <p className="text-body-medium text-on-surface/60 text-center">
          ¿Ya tienes cuenta?{" "}
          <a href="/auth/login" className="text-primary hover:underline">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}
