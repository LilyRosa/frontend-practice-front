"use client";
import { Slider } from "primereact/slider";
import { InputText } from "primereact/inputtext";
import "./styles.css";
import { useState } from "react";

export const ColorComponentView = () => {
  const [textValue, setTextValue] = useState("");
  const [sliderValue, setSliderValue] = useState(0);

  return (
    <div className="glassmorphism-panel m-20 p-20">
      <div className="flex flex-row gap-4 justify-between items-center">
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-red-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
            />
            <Slider
              value={sliderValue}
              onChange={(e) => setSliderValue(e.value)}
              className="custom-slider red"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-green-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
            />
            <Slider
              value={sliderValue}
              onChange={(e) => setSliderValue(e.value)}
              className="custom-slider green"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="w-40 h-40 bg-blue-600 rounded"></div>
          <div>
            <InputText
              className="w-40 h-10 bg-gray-300/50"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
            />
            <Slider
              value={sliderValue}
              onChange={(e) => setSliderValue(e.value)}
              className="custom-slider blue"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center p-10">
        <div className="w-50 h-50 border-2 border-gray-700 rounded"></div>
        <span></span>
      </div>
    </div>
  );
};
