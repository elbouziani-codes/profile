"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    title: "Real-Time Forum",
    description: "A high-performance forum enabling real-time communication and live updates.",
    tech: ["Go", "WebSocket", "JavaScript", "HTML/CSS"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Social Network",
    description: "A scalable social networking platform with complex relationships and real-time feeds.",
    tech: ["Go", "GraphQL", "React", "PostgreSQL"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Forum System",
    description: "A structured discussion forum with secure authentication and robust session management.",
    tech: ["Go", "SQLite", "Docker"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "User Management System",
    description: "A secure and efficient CRUD system for user role and permission handling.",
    tech: ["Go", "REST API", "PostgreSQL"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Multiplayer Game",
    description: "A browser-based multiplayer game engine running at a smooth 60FPS.",
    tech: ["JavaScript", "Canvas API", "WebSocket"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Search Engine",
    description: "A custom search engine crawler and indexer built for speed.",
    tech: ["Go", "Algorithms"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Lem-in",
    description: "An algorithmic project finding the optimal paths for ants through an anthill network.",
    tech: ["Go", "Graph Theory", "Algorithms"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Mini Shell",
    description: "A custom Unix shell implementation parsing commands and managing processes.",
    tech: ["Rust", "Unix APIs"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Local Server",
    description: "A lightweight HTTP server built from scratch to handle standard web requests.",
    tech: ["Rust", "Networking"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Blog Platform",
    description: "A fully-featured blogging engine with content management capabilities.",
    tech: ["Java", "Spring Boot", "MySQL"],
    github: "https://github.com/elbouziani-codes",
  },
  {
    title: "Mini Frontend Framework",
    description: "A custom reactive UI library built from the ground up without external dependencies.",
    tech: ["JavaScript", "DOM Manipulation"],
    github: "https://github.com/elbouziani-codes",
  },
];

const ProjectCard = ({ project }: { project: any }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full perspective-1000"
    >
      <Card className="h-full flex flex-col bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors group overflow-hidden">
        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-500 bg-gradient-to-tr from-transparent via-white to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform" style={{ transitionDuration: '1.5s' }} />
        
        <CardHeader>
          <CardTitle className="text-xl font-outfit tracking-tight group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech: string, i: number) => (
              <Badge key={i} variant="outline" className="text-xs bg-background/50">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="pt-4 border-t border-border/30 flex justify-between">
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <FaGithub className="h-4 w-4" />
            Source Code
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export function Projects() {
  return (
    <section id="projects" className="w-full py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight">Featured Projects</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
            A showcase of my recent work in backend systems, algorithms, and full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
