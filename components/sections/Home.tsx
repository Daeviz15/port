"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Sparkles, Code, Palette } from "lucide-react";
import Name from "../Name";

type HomeProps = {
  load: boolean;
};

const Home = ({ load }: HomeProps) => {
  const [button, showButton] = useState(false);
  const [buttonTwo, showButtonTwo] = useState(false);
  const [subtitle, showSubtitle] = useState(false);

  useEffect(() => {
    let timerOne: string | number | NodeJS.Timeout | undefined;
    let timerTwo: string | number | NodeJS.Timeout | undefined;
    let timerThree: string | number | NodeJS.Timeout | undefined;
    if (!load) {
      timerThree = setTimeout(() => {
        showSubtitle(true);
      }, 300);
      timerOne = setTimeout(() => {
        showButton(true);
      }, 800);
      timerTwo = setTimeout(() => {
        showButtonTwo(true);
      }, 1200);
    } else {
      showButton(false);
      showButtonTwo(false);
      showSubtitle(false);
    }
    return () => {
      clearTimeout(timerOne);
      clearTimeout(timerTwo);
      clearTimeout(timerThree);
    };
  }, [load]);

  return (
    <section
      id="home"
      className="min-h-screen flex justify-center items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Floating particles */}
        <div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-60"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-3/4 left-3/4 w-1 h-1 bg-secondary rounded-full animate-float opacity-40"
          style={{ animationDelay: "3s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-accent rounded-full animate-float opacity-50"
          style={{ animationDelay: "5s" }}
        ></div>
      </div>

      <div className="text-center z-10 px-4 max-w-4xl mx-auto">
        <Name load={load} />

        <div
          className={`transition-all duration-1000 ${
            subtitle ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-4 mx-auto leading-relaxed">
             Web dev enthusiast, Flutter app developer, and forex market
            explorer... turning ideas into beautiful digital realities.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-full">
              <Code size={16} className="text-primary" />
              <span>Full-Stack Development</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-full">
              <Palette size={16} className="text-secondary" />
              <span>UI/UX Design</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-full">
              <Sparkles size={16} className="text-accent" />
              <span>Innovation</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#projects"
            className={`group relative bg-gradient-to-r from-primary to-secondary text-primary-foreground py-4 px-8 rounded-xl font-semibold transition-all duration-700 hover-lift animate-glow overflow-hidden ${
              button ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="relative z-10 flex items-center transition duration-300 gap-2">
              View Projects
              <ChevronDown
                size={18}
                className="group-hover:translate-y-1 transition duration-300"
              />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>

          <a
            href="#contact"
            className={`group glass-effect border border-primary/30 text-foreground py-4 px-8 rounded-xl font-semibold transition-all duration-700 hover-lift hover:border-primary/50 hover:bg-primary/10 ${
              buttonTwo
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <span className="flex items-center gap-2 transition duration-300">
              Contact Me
              <ChevronDown
                size={18}
                className="group-hover:translate-y-1 transition duration-300"
              />
            </span>
          </a>
        </div>

        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
            buttonTwo ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground animate-float">
            <span className="text-xs font-medium">Scroll to explore</span>
            <ChevronDown size={20} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
