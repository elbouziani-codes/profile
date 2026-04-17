"use client";

import { motion, Variants } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Go (Golang)", "Java", "Rust", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend & Architecture",
    skills: ["REST APIs", "GraphQL", "WebSockets", "Auth (JWT/OAuth)", "Middleware", "Microservices", "Concurrent Systems"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQLite", "Redis"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Angular", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Docker", "Git", "Linux", "CI/CD", "Nginx"],
  },
];

export function Skills() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 100, staggerChildren: 0.1 } 
    },
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { type: "spring", stiffness: 200 } 
    },
  };

  return (
    <section id="skills" className="w-full py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight">Technical Arsenal</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
            Technologies and tools I use to build robust and scalable systems.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
        >
          {skillCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-semibold font-outfit border-b pb-2 inline-block">
                {category.title}
              </h3>
              <motion.div 
                className="flex flex-wrap gap-3"
                variants={itemVariants}
              >
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    variants={badgeVariants}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      whileTap={{ scale: 0.95 }}
                      animate={{ y: ["-3%", "3%"] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                      }}
                    >
                      <Badge variant="secondary" className="px-4 py-2 text-sm bg-secondary/50 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/20 transition-all cursor-default border border-border/50">
                        {skill}
                      </Badge>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
