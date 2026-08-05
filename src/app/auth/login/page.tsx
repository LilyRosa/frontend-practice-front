"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./style.css";
import { useState } from "react";
import { login } from "@/src/api/auth/service/auth.service";
import { setToken } from "@/src/api/common/jwt";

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-100 via-pink-50 to-pink-100 px-4">
      <div className="glassmorphism-panel max-w-md w-full p-10 rounded-3xl border border-white/30 shadow-lg backdrop-blur-md space-y-8">
        <h1 className="text-pink-600 font-bold text-4xl text-center">
          Iniciar Sesión
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-8">
          <div className="flex flex-col">
            <label htmlFor="user" className="text-pink-600 font-semibold mb-2">
              Usuario
            </label>
            <InputText
              id="user"
              type="text"
              placeholder="Ingrese el usuario"
              className="glassmorphism-input"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-pink-600 font-semibold mb-2"
            >
              Contraseña
            </label>
            <InputText
              id="password"
              type="password"
              placeholder="Ingrese la contraseña"
              className="glassmorphism-input"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              label="Ingresar"
              className="p-button w-full py-3"
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
