"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Server, Database, Zap } from "lucide-react";

const features = [
  {
    icon: <Server className="h-6 w-6 text-primary" />,
    title: "Scalable Architecture",
    description: "Designing backend systems that handle high traffic and concurrent operations effortlessly.",
  },
  {
    icon: <Zap className="h-6 w-6 text-primary" />,
    title: "Real-Time Systems",
    description: "Building low-latency, real-time communication protocols using WebSockets and GraphQL subscriptions.",
  },
  {
    icon: <Database className="h-6 w-6 text-primary" />,
    title: "Database Optimization",
    description: "Structuring and optimizing complex relational databases for maximum performance.",
  },
];

export function About() {
  return (
    <section id="about" className="w-full py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight">About Me</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a Backend Engineer with strong project-based experience in building scalable systems primarily using <span className="text-foreground font-semibold">Go (Golang)</span> and <span className="text-foreground font-semibold">Java</span>.
              </p>
              <p>
                I specialize in crafting robust REST APIs, developing real-time applications, and designing highly efficient database-driven architectures. My experience involves handling complex concurrent systems and maintaining a clean, easily extensible backend architecture.
              </p>
              <p>
                Whether it&apos;s managing thousands of active WebSocket connections, or optimizing database transactions, my goal is always to create performant and reliable software.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="border-none shadow-md bg-background/50 backdrop-blur-sm hover:shadow-lg transition-all">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl mb-2 font-outfit text-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
