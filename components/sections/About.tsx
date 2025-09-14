"use client";

import {
  Code,
  Smartphone,
  Database,
  Palette,
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  MapPin,
  TrendingUp,
} from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const About = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "TailwindCSS", level: 95 },
        { name: "Next.js", level: 85 },
      ],
      color: "blue",
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      skills: [
        { name: "Flutter", level: 88 },
        { name: "Dart", level: 85 },
        { name: "React Native", level: 75 },
      ],
      color: "green",
    },
    {
      title: "Backend & Database",
      icon: Database,
      skills: [
        { name: "Supabase", level: 90 },
        { name: "Firebase", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "FastAPI", level: 75 },
      ],
      color: "purple",
    },
    {
      title: "Design & Tools",
      icon: Palette,
      skills: [
        { name: "UI/UX Design", level: 85 },
        { name: "Figma", level: 80 },
        { name: "Git", level: 90 },
      ],
      color: "orange",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex justify-center items-center py-12 sm:py-16 md:py-20 bg-background relative px-4 sm:px-6"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-foreground">
              About Me
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance px-2">
              Passionate about creating digital experiences that make a
              difference
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="skill-card mb-8 sm:mb-10 md:mb-12">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-muted rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                <Palette className="w-8 h-8 sm:w-10 sm:h-10 text-foreground" />
              </div>
              <div className="text-center sm:text-left w-full">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-foreground">
                  Frontend Developer & Digital Innovator
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                  I am a passionate Frontend Web Developer and Flutter mobile
                  app specialist with a keen eye for design and a drive for
                  innovation. My expertise lies in building seamless, responsive
                  user interfaces and crafting engaging digital experiences
                  across platforms.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  With a strong foundation in modern web technologies and a
                  commitment to continuous learning, I transform complex ideas
                  into intuitive, user-friendly applications that solve
                  real-world problems.
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index} className="skill-card">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center ${
                        category.color === "blue"
                          ? "bg-blue-500/10"
                          : category.color === "green"
                          ? "bg-green-500/10"
                          : category.color === "purple"
                          ? "bg-purple-500/10"
                          : "bg-orange-500/10"
                      }`}
                    >
                      <IconComponent
                        className={`w-5 h-5 sm:w-6 sm:h-6 ${
                          category.color === "blue"
                            ? "text-blue-500"
                            : category.color === "green"
                            ? "text-green-500"
                            : category.color === "purple"
                            ? "text-purple-500"
                            : "text-orange-500"
                        }`}
                      />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-1 sm:mb-2">
                          <span className="text-xs sm:text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className={`progress-fill ${
                              category.color === "blue"
                                ? "bg-blue-500"
                                : category.color === "green"
                                ? "bg-green-500"
                                : category.color === "purple"
                                ? "bg-purple-500"
                                : "bg-orange-500"
                            }`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
            {/* Education */}
            <div className="skill-card">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  Education
                </h3>
              </div>
              <div className="space-y-4 sm:space-y-6">
                <div className="relative pl-4 sm:pl-6 border-l-2 border-primary/20">
                  <div className="absolute -left-1.5 sm:-left-2 top-0 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full"></div>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <Calendar
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      2020 - 2024
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm sm:text-base text-card-foreground mb-1 sm:mb-2">
                    B.S. in Computer Science
                  </h4>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <MapPin
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Federal University Otuoke
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Focused on software engineering, data structures,
                    algorithms, and web development. Graduated with honors and
                    completed multiple capstone projects.
                  </p>
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div className="skill-card">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500/10 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  Experience
                </h3>
              </div>
              <div className="space-y-4 sm:space-y-6">
                <div className="relative pl-4 sm:pl-6 border-l-2 border-primary/20">
                  <div className="absolute -left-1.5 sm:-left-2 top-0 w-3 h-3 sm:w-4 sm:h-4 bg-secondary rounded-full"></div>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <Calendar
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      2024 - Present
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm sm:text-base text-card-foreground mb-1 sm:mb-2">
                    Frontend Developer
                  </h4>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <MapPin
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      selSource Ltd
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 leading-relaxed">
                    Built and optimized responsive web applications with React
                    and Tailwind CSS. Collaborated with cross-functional teams
                    to deliver high-quality user experiences.
                  </p>
                  <div className="flex items-center gap-2">
                    <TrendingUp
                      size={14}
                      className="text-primary flex-shrink-0"
                    />
                    <span className="text-xs text-primary font-medium">
                      Current Position
                    </span>
                  </div>
                </div>

                <div className="relative pl-4 sm:pl-6 border-l-2 border-primary/20">
                  <div className="absolute -left-1.5 sm:-left-2 top-0 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full"></div>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <Calendar
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      2019
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm sm:text-base text-card-foreground mb-1 sm:mb-2">
                    Development Intern
                  </h4>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2 mb-2">
                    <MapPin
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      DevFoundation
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Assisted in building frontend components and integrating
                    REST APIs. Gained hands-on experience with modern
                    development workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="mt-8 sm:mt-10 md:mt-12 skill-card">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/10 rounded-lg sm:rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                Key Achievements
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center p-3 sm:p-4">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2">
                  50+
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Projects Completed
                </p>
              </div>
              <div className="text-center p-3 sm:p-4">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2">
                  2+
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>
              <div className="text-center p-3 sm:p-4">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2">
                  100%
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default About;
