"use client"

import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Shield,
  Brain,
  Leaf,
  GraduationCap,
  Video,
  FileText,
  Users,
  Smartphone,
} from "lucide-react"
import RevealOnScroll from "../RevealOnScroll"

const Project = () => {
  const featuredProjects = [
    {
      title: "Pharma Track Bayelsa",
      description:
        "A comprehensive platform that enables seamless tracking of drug administration and distribution across healthcare facilities in Bayelsa State, ensuring transparency and efficient pharmaceutical supply chain management.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase"],
      liveUrl: "https://pharma-track-bayelsa.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/pharma-track-bayelsa.git",
      category: "Healthcare",
      icon: Shield,
    },
    {
      title: "Justice Access Portal",
      description:
        "A digital secured role-based prison management system that streamlines inmate management, visitor scheduling, staff coordination, and administrative processes with advanced security protocols and real-time monitoring capabilities.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase", "Security"],
      liveUrl: "https://justice-access-portal.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/justice-access-portal.git",
      category: "Security & Justice",
      icon: Shield,
    },
    {
      title: "Roomwise Fair",
      description:
        "An intelligent hostel allocation platform built for Federal University of Otuoke, providing students with a seamless, fair, and transparent room assignment system with real-time availability tracking.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase"],
      liveUrl: "https://roomwise-fair.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/roomwise-fair.git",
      category: "Education",
      icon: GraduationCap,
    },
    {
      title: "Tweet Boost Insight",
      description:
        "An AI-powered analytics platform that predicts tweet engagement rates and provides actionable insights and recommendations to boost social media performance and maximize reach.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase", "AI/ML"],
      liveUrl: "https://tweet-boost-insight-qn9h.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/tweet-boost-insight.git",
      category: "AI & Analytics",
      icon: Brain,
    },
    {
      title: "Future Climate AI",
      description:
        "An advanced AI-powered platform that analyzes environmental data to predict climate change patterns, providing valuable insights for researchers, policymakers, and environmental organizations.",
      technologies: ["Python", "React", "TailwindCSS", "Supabase", "AI/ML"],
      liveUrl: "https://future-climate-ai.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/future-climate-ai.git",
      category: "AI & Climate",
      icon: Leaf,
    },
    {
      title: "NewLabel Hub",
      description:
        "A comprehensive digital platform for video streaming, podcast hosting, and digital course marketplace, offering creators and learners a unified space for content consumption and education.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase"],
      liveUrl: "https://newlabel-hub.vercel.app/",
      githubUrl: "https://github.com/Daeviz15/newlabel-hub.git",
      category: "Media & Education",
      icon: Video,
    },
    {
      title: "Academic Oasis Forge",
      description:
        "A professional academic writing platform offering comprehensive content creation services including essays, theses, dissertations, and project writing with expert quality assurance.",
      technologies: ["TypeScript", "React", "TailwindCSS", "Supabase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Daeviz15/academic-oasis-forge.git",
      category: "Academic Services",
      icon: FileText,
    },
    {
      title: "Digital Skill Exchange Platform",
      description:
        "A web platform that connects learners and experts, enabling users to exchange digital skills, book sessions, and grow their professional network.",
      technologies: ["Flutter", "Dart", "Firebase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Daeviz15/skill-app.git",
      category: "Education",
      icon: Users,
    },
    {
      title: "Wildlife Tracker",
      description:
        "A mobile application for capturing and reporting wildlife sightings in your surrounding area, contributing to conservation efforts through community-driven data collection and real-time reporting.",
      technologies: ["Flutter", "Dart", "Supabase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Daeviz15/wildlife.git",
      category: "Mobile & Conservation",
      icon: Smartphone,
    },
  ]

  const categories = [
    "Healthcare",
    "Security & Justice",
    "Education",
    "AI & Analytics",
    "Mobile & Conservation",
    "AI & Climate",
    "Media & Education",
    "Academic Services",
  ] as const

  type Category = typeof categories[number]

  const getCategoryColor = (category: string) => {
    const colors: Record<Category, string> = {
      Healthcare: "blue",
      "Security & Justice": "red",
      Education: "blue",
      "AI & Analytics": "purple",
      "Mobile & Conservation": "green",
      "AI & Climate": "orange",
      "Media & Education": "blue",
      "Academic Services": "purple",
    }
    return colors[category as Category] || "blue"
  }

  return (
    <section id="projects" className="min-h-screen flex justify-center items-center py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              A showcase of innovative solutions spanning healthcare, education, AI analytics, and digital platforms
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => {
            const IconComponent = project.icon
            const categoryColor = getCategoryColor(project.category)
            return (
              <RevealOnScroll key={index}>
                <div className="group skill-card">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        categoryColor === "blue"
                          ? "bg-blue-500/10 text-blue-500"
                          : categoryColor === "green"
                            ? "bg-green-500/10 text-green-500"
                            : categoryColor === "purple"
                              ? "bg-purple-500/10 text-purple-500"
                              : categoryColor === "orange"
                                ? "bg-orange-500/10 text-orange-500"
                                : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      <IconComponent size={14} className="mr-1" />
                      {project.category}
                    </div>
                  </div>

                  <h3 className="text-2xl mb-4 font-bold tracking-tight text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed line-clamp-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-muted text-foreground border border-border rounded-lg py-2 px-3 text-xs font-medium hover:bg-border transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    <a
                      href={project.liveUrl}
                      className="flex items-center gap-2 text-foreground hover:text-muted-foreground text-sm font-semibold transition-all duration-300 group/link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={18} />
                      <span>View Project</span>
                      <ArrowUpRight
                        size={16}
                        className="transform transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </a>

                    <a
                      href={project.githubUrl}
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-semibold transition-all duration-300 group/link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={18} />
                      <span>Source</span>
                      <ArrowUpRight
                        size={16}
                        className="transform transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            )
          })}
        </div>

        <RevealOnScroll>
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">
              Interested in collaborating or learning more about these projects?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-muted text-foreground py-3 px-8 rounded-xl font-semibold transition-all duration-300 hover:bg-border"
            >
              Get In Touch
              <ArrowUpRight size={18} />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

export default Project
