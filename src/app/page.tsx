"use client";

import { useRouter } from "next/navigation";
import "./styles.css";
import { Button } from "primereact/button";

export default function Home() {
  const router = useRouter();
  return (
    <div className="glassmorphism-panel p-10 m-5">
      <div className="">
        <div className="flex flex-col items-center justify-center">
          <h3 className="font-bold text-2xl text-pink-800 mb-8">
            BIENVENIDO A MI PRACTICA DE DESARROLLO FRONTEND
          </h3>
          <div className="main-panel p-10">
            <span className="text-xl text-gray-600">
              Este proyecto ha sido desarrollado para practicar mis habilidades
              en el desarrollo web, especificamente en el desarrollo front con
              el framework de React Next.js.
            </span>
            <span className="text-xl text-gray-600 mb-5">
              Cuenta con varias secciones de miniproyectos interesantes e
              interactivos que pueden ser de mucha ayuda. A continuación le
              muestro lo que puede encontrar y una breve explicación de su uso.
            </span>
          </div>
        </div>

        <dl className="p-5">
          <div className="target-container">
            <dt>Lista de Shopping</dt>
            <dd>
              En esta sección puede crear su propia lista de shopping y marcar o
              eliminar los productos que desee.
            </dd>
          </div>

          <div className="target-container">
            <dt>Planificación diaria</dt>
            <dd>
              En esta sección puede crear listas de las tareas que necesita
              hacer en el día e irlas marcando en cuanto estén hechas.
            </dd>
          </div>

          <div className="target-container">
            <dt>Resumen del día</dt>
            <dd>
              Aquí puedes marcar la emoción que ha prevalecido en tu día y una
              pequeña descripción de este
            </dd>
          </div>

          <div className="target-container">
            <dt>Mis gatos</dt>
            <dd>
              Sección para registrar los gatos que he tenido y sus
              características y datos principales
            </dd>
          </div>

          <div className="target-container">
            <dt>Pros y Contras</dt>
            <dd>
              Si tienes que tomar una decisión esta es la sección perfecta para
              definir lo que ganas y pierdes con ella
            </dd>
          </div>

          <div className="target-container">
            <dt>Reloj Digital</dt>
            <dd>Permite ver la hora</dd>
          </div>

          <div className="target-container">
            <dt>Lugares del mundo</dt>
            <dd>
              Sección para llevar un registro de todos los lugares del mundo que
              quieres conocer, poner el país en el que se encuentra y una breve
              descripción de las experiencias que quieres vivir ahí
            </dd>
          </div>

          <div className="target-container">
            <dt>Formación de colores</dt>
            <dd>
              Sección ideal para crear colores y obtener su código en formato
              RGB
            </dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-col justify-center items-center">
        <Button
          label="Iniciar sesión"
          onClick={() => router.push("/auth/login")}
          className="btn-inicio"
        />
      </div>
    </div>
  );
}
