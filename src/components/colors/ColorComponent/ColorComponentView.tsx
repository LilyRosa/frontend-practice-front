"use client";
import { Slider, SliderChangeEvent } from "primereact/slider";
import { InputText } from "primereact/inputtext";
import "./styles.css";
import { ChangeEvent, useEffect, useState } from "react";

export const ColorComponentView = () => {
  const [redValue, setRedValue] = useState(0);
  const [greenValue, setGreenValue] = useState(0);
  const [blueValue, setBlueValue] = useState(0);

  //Handlers para text
  const handleRedTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    const numValue = Number(newValue);
    if (!isNaN(numValue)) {
      // Limitar entre 0 y 255
      if (numValue >= 0 && numValue <= 255) {
        setRedValue(numValue);
      } else if (numValue < 0) {
        setRedValue(0);
      } else if (numValue > 255) {
        setRedValue(255);
      }
    }
  };

  const handleGreenTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    const numValue = Number(newValue);
    if (!isNaN(numValue)) {
      // Limitar entre 0 y 255
      if (numValue >= 0 && numValue <= 255) {
        setGreenValue(numValue);
      } else if (numValue < 0) {
        setGreenValue(0);
      } else if (numValue > 255) {
        setGreenValue(255);
      }
    }
  };

  const handleBlueTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    const numValue = Number(newValue);
    if (!isNaN(numValue)) {
      // Limitar entre 0 y 255
      if (numValue >= 0 && numValue <= 255) {
        setBlueValue(numValue);
      } else if (numValue < 0) {
        setBlueValue(0);
      } else if (numValue > 255) {
        setBlueValue(255);
      }
    }
  };

  const handleBlur = () => {
    if (typeof redValue === "string" && redValue === "") {
      setRedValue(0);
    }
    if (typeof greenValue === "string" && greenValue === "") {
      setGreenValue(0);
    }
    if (typeof blueValue === "string" && blueValue === "") {
      setBlueValue(0);
    }
  };

  //Handlers para sliders
  const handleRedSliderChange = (e: SliderChangeEvent) => {
    setRedValue(e.value as number);
  };

  const handleGreenSliderChange = (e: SliderChangeEvent) => {
    setGreenValue(e.value as number);
  };

  const handleBlueSliderChange = (e: SliderChangeEvent) => {
    setBlueValue(e.value as number);
  };

  //Obtención de colores
  const rgbColor = `rgb(${redValue}, ${greenValue}, ${blueValue})`;

  const [colorName, setColorName] = useState("");
  const [loadingColor, setLoadingColor] = useState(false);

  const getColorName = async (
    r: number,
    g: number,
    b: number
  ): Promise<string> => {
    try {
      // Convertir RGB a HEX (formato que acepta la API)
      const hex = ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);

      const response = await fetch(`https://api.color.pizza/v1/${hex}`);
      const data = await response.json();

      return data.colors[0].name; // Ej: "Neo Mint", "Peach Amber", etc.
    } catch (error) {
      console.error("Error obteniendo el nombre del color:", error);
      return "Color desconocido";
    }
  };

  useEffect(() => {
    const fetchColorName = async () => {
      setLoadingColor(true);
      try {
        const name = await getColorName(redValue, greenValue, blueValue);
        setColorName(name);
      } catch (error) {
        setColorName("Color");
      } finally {
        setLoadingColor(false);
      }
    };

    fetchColorName();
  }, [redValue, greenValue, blueValue]);

  return (
    <div className="glassmorphism-panel ml-90 mr-40 mt-20 mb-20 p-10 w-200">
      <div className="flex flex-row gap-10 justify-center items-center">
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-red-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              type="number"
              min={0}
              max={255}
              value={String(redValue)}
              onChange={handleRedTextChange}
              onBlur={handleBlur}
            />
            <Slider
              value={Number(redValue) || 0}
              onChange={handleRedSliderChange}
              className="custom-slider red"
              min={0}
              max={255}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-green-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              value={String(greenValue)}
              onChange={handleGreenTextChange}
              type="number"
              min={0}
              max={255}
            />
            <Slider
              value={Number(greenValue) || 0}
              onChange={handleGreenSliderChange}
              className="custom-slider green"
              min={0}
              max={255}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-blue-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              value={String(blueValue)}
              onChange={handleBlueTextChange}
              type="number"
              min={0}
              max={255}
            />
            <Slider
              value={Number(blueValue) || 0}
              onChange={handleBlueSliderChange}
              className="custom-slider blue"
              min={0}
              max={255}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center p-10">
        <div
          className="w-50 h-50 border-2 border-gray-700 rounded"
          style={{ backgroundColor: rgbColor }}
        ></div>
        <span>
          {" "}
          {loadingColor
            ? "Cargando color..."
            : `${colorName}: rgb(${redValue}, ${greenValue}, ${blueValue})`}
        </span>
      </div>
    </div>
  );
};
