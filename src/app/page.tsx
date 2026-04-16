"use client";

import { useRouter } from "next/navigation";
import "./styles.css";
import { Button } from "primereact/button";

export default function Home() {
  const router = useRouter();
  return (
    <div className="glassmorphism-panel p-10 m-5">
      <div>
        <h3>BIENVENIDO A MI PRACTICA DE DESARROLLO FRONTEND</h3>
        <span>
          Este proyecto ha sido desarrollado para practicar mis habilidades en
          el desarrollo web, especificamente en el desarrollo front con el
          framework de React Next.js.
        </span>
        <span>
          Cuenta con varias secciones de miniproyectos interesantes e
          interactivos que pueden ser de mucha ayuda. A continuación le muestro
          lo que puede encontrar y una breve explicación de su uso
        </span>

        <dl>
          <dt>Lista de Shopping</dt>
          <dd>
            En esta sección puede crear su propia lista de shopping y marcar o
            eliminar los productos que desee.
          </dd>

          <dt>Planificación diaria</dt>
          <dd>
            En esta sección puede crear listas de las tareas que necesita hacer
            en el día e irlas marcando en cuanto estén hechas.
          </dd>

          <dt>Resumen del día</dt>
          <dd>
            Aquí puedes marcar la emoción que ha prevalecido en tu día y una
            pequeña descripción de este
          </dd>

          <dt>Mis gatos</dt>
          <dd>
            Sección para registrar los gatos que he tenido y sus características
            y datos principales
          </dd>

          <dt>Pros y Contras</dt>
          <dd>
            Si tienes que tomar una decisión esta es la sección perfecta para
            definir lo que ganas y pierdes con ella
          </dd>

          <dt>Reloj Digital</dt>
          <dd>Permite ver la hora</dd>

          <dt>Lugares del mundo</dt>
          <dd>
            Sección para llevar un registro de todos los lugares del mundo que
            quieres conocer, poner el país en el que se encuentra y una breve
            descripción de las experiencias que quieres vivir ahí
          </dd>

          <dt>Formación de colores</dt>
          <dd>
            Sección ideal para crear colores y obtener su código en formato RGB
          </dd>
        </dl>
      </div>
      <div>
        <span>Si alguno de estos temas te interesan</span>
        <Button
          label="Iniciar sesión"
          onClick={() => router.push("/auth/login")}
        />
      </div>
    </div>
  );
}
