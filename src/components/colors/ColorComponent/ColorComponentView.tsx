"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { Input } from "@/src/components/ui/Input";

export const ColorComponentView = () => {
  const [redValue, setRedValue] = useState(0);
  const [greenValue, setGreenValue] = useState(0);
  const [blueValue, setBlueValue] = useState(0);

  const handleRedTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numValue = Number(e.target.value);
    if (!isNaN(numValue)) {
      if (numValue >= 0 && numValue <= 255) setRedValue(numValue);
      else if (numValue < 0) setRedValue(0);
      else if (numValue > 255) setRedValue(255);
    }
  };

  const handleGreenTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numValue = Number(e.target.value);
    if (!isNaN(numValue)) {
      if (numValue >= 0 && numValue <= 255) setGreenValue(numValue);
      else if (numValue < 0) setGreenValue(0);
      else if (numValue > 255) setGreenValue(255);
    }
  };

  const handleBlueTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numValue = Number(e.target.value);
    if (!isNaN(numValue)) {
      if (numValue >= 0 && numValue <= 255) setBlueValue(numValue);
      else if (numValue < 0) setBlueValue(0);
      else if (numValue > 255) setBlueValue(255);
    }
  };

  const handleBlur = () => {
    if (typeof redValue === "string" && redValue === "") setRedValue(0);
    if (typeof greenValue === "string" && greenValue === "") setGreenValue(0);
    if (typeof blueValue === "string" && blueValue === "") setBlueValue(0);
  };

  const handleRedSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRedValue(Number(e.target.value));
  };
  const handleGreenSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGreenValue(Number(e.target.value));
  };
  const handleBlueSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBlueValue(Number(e.target.value));
  };

  const rgbColor = `rgb(${redValue}, ${greenValue}, ${blueValue})`;

  const [colorName, setColorName] = useState("");
  const [loadingColor, setLoadingColor] = useState(false);

  const getColorName = async (
    r: number,
    g: number,
    b: number
  ): Promise<string> => {
    try {
      const hex = ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      const response = await fetch(`https://api.color.pizza/v1/${hex}`);
      const data = await response.json();
      return data.colors[0].name;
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
      } catch {
        setColorName("Color");
      } finally {
        setLoadingColor(false);
      }
    };
    fetchColorName();
  }, [redValue, greenValue, blueValue]);

  return (
    <div className="mx-4 md:mx-10 my-10 md:my-20 p-4 md:p-10 w-full max-w-5xl rounded-3xl bg-surface/80 border border-primary/20 shadow-[0_0_24px_rgba(244,114,182,0.25)] backdrop-blur-md">
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center">
        {/* Rojo */}
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <div className="w-full md:w-40 h-24 md:h-40 bg-red-600 rounded-2xl" />
          <div className="space-y-2">
            <Input
              id="red"
              type="number"
              min={0}
              max={255}
              value={String(redValue)}
              onChange={handleRedTextChange}
              onBlur={handleBlur}
            />
            <input
              type="range"
              min={0}
              max={255}
              value={redValue}
              onChange={handleRedSliderChange}
              className="w-full md:w-40 h-2 rounded-full bg-surface accent-red-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Verde */}
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <div className="w-full md:w-40 h-24 md:h-40 bg-green-600 rounded-2xl" />
          <div className="space-y-2">
            <Input
              id="green"
              type="number"
              min={0}
              max={255}
              value={String(greenValue)}
              onChange={handleGreenTextChange}
            />
            <input
              type="range"
              min={0}
              max={255}
              value={greenValue}
              onChange={handleGreenSliderChange}
              className="w-full md:w-40 h-2 rounded-full bg-surface accent-green-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Azul */}
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <div className="w-full md:w-40 h-24 md:h-40 bg-blue-600 rounded-2xl" />
          <div className="space-y-2">
            <Input
              id="blue"
              type="number"
              min={0}
              max={255}
              value={String(blueValue)}
              onChange={handleBlueTextChange}
            />
            <input
              type="range"
              min={0}
              max={255}
              value={blueValue}
              onChange={handleBlueSliderChange}
              className="w-full md:w-40 h-2 rounded-full bg-surface accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Previsualización */}
      <div className="flex flex-col justify-center items-center p-4 md:p-10 gap-4">
        <div
          className="w-40 h-40 md:w-50 md:h-50 border-2 border-outline rounded-2xl"
          style={{ backgroundColor: rgbColor }}
        />
        <span className="text-body-medium text-on-surface text-center">
          {loadingColor
            ? "Cargando color..."
            : `${colorName}: rgb(${redValue}, ${greenValue}, ${blueValue})`}
        </span>
      </div>
    </div>
  );
};
