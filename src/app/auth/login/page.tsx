"use client";

import "./style.css";
import { useState } from "react";
import { login } from "@/src/api/auth/service/auth.service";
import { setToken } from "@/src/api/common/jwt";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  async function doLogin() {
    try {
      const data = await login({ username: user, password: password });
      console.log(data);

      setToken(data.accessToken);
      window.location.href = "/principal";
    } catch (error) {
      window.alert(error);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md p-8 md:p-10 rounded-3xl bg-surface shadow-lg space-y-8">
        <h1 className="text-primary font-bold text-3xl md:text-4xl text-center">
          Iniciar Sesión
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input
            id="user"
            type="text"
            label="Usuario"
            placeholder="Ingrese el usuario"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            required
          />

          <Input
            id="password"
            type="password"
            label="Contraseña"
            placeholder="Ingrese la contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button variant="primary" onClick={doLogin}>
            Ingresar
          </Button>
        </form>
      </div>
    </div>
  );
}
