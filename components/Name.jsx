"use client";
import { useEffect, useState } from "react";
import Ball from "../src/animations/Ball";
const Name = ({ load }) => {
  const [moved, setMoved] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  useEffect(() => {
    let timer;
    let textTimer;
    if (!load) {
      textTimer = setTimeout(() => {
        setTextVisible(true);
      }, 100);
      timer = setTimeout(() => {
        setMoved(true);
      }, 2000);
    } else {
      setMoved(false);
      setTextVisible(false);
    }
    return () => {
      clearTimeout(timer);
      clearTimeout(textTimer);
    };
  }, [load]);
  return (
    <div className="mb-8 mt-25 sm:mt-4">
      <h1
        className={`text-4xl sm:text-6xl md:text-8xl mb-4 font-bold leading-tight transition-all duration-1000 ${
          textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <span className="gradient-text">H</span>
        <span className="relative inline-block gradient-text">
          I
          <Ball moved={moved} />
        </span>
        <span className="gradient-text">, I am </span>
        <span className="relative gradient-text">
          Legend
          <div className="absolute inset-0 gradient-text blur-sm opacity-30 animate-glow"></div>
        </span>
      </h1>
    </div>
  );
};
export default Name;