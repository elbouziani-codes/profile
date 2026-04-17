"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Calendar } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="w-full py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight">Education & Journey</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="relative border-l-2 border-primary/30 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0">
          {/* Desktop central line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 transform -translate-x-1/2" />

          {/* Single Timeline Item for Zone01 */}
          <div className="relative mb-12 md:mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="absolute -left-12 md:left-1/2 md:-ml-6 top-0 w-12 h-12 bg-background border-4 border-primary rounded-full flex items-center justify-center z-10 shadow-lg"
            >
              <GraduationCap className="w-5 h-5 text-primary" />
            </motion.div>

            <div className="md:w-1/2 md:pr-12 md:text-right">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow relative"
              >
                <div className="flex items-center gap-2 mb-2 md:justify-end text-sm text-primary font-medium">
                  <Calendar className="w-4 h-4" />
                  <span>2025 – Present</span>
                </div>
                <h3 className="text-xl font-bold font-outfit text-foreground mb-1">Software Engineering</h3>
                <h4 className="text-muted-foreground font-medium mb-4">Zone01 Oujda</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Intensive peer-to-peer coding program focusing on advanced algorithms, low-level programming (Go, Rust), backend architecture, and problem-solving. Embracing a project-based learning methodology to build scalable software from scratch.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Another generic item to make it look like a timeline */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="absolute -left-12 md:left-1/2 md:-ml-6 top-0 w-12 h-12 bg-background border-4 border-secondary-foreground/20 rounded-full flex items-center justify-center z-10 shadow-lg"
            >
              <Briefcase className="w-5 h-5 text-muted-foreground" />
            </motion.div>

            <div className="md:w-1/2 md:ml-auto md:pl-12">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow relative opacity-80"
              >
                <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground font-medium">
                  <Calendar className="w-4 h-4" />
                  <span>Future</span>
                </div>
                <h3 className="text-xl font-bold font-outfit text-foreground mb-1">Backend Engineer</h3>
                <h4 className="text-muted-foreground font-medium mb-4">Looking for Opportunities</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ready to tackle complex challenges, design scalable APIs, and build robust microservices for forward-thinking companies worldwide. Open to remote work and freelance opportunities.
                </p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
