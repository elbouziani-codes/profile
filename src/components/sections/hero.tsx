"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";

const TypewriterText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [text]);

  return (
    <span className="border-r-2 border-primary pr-1 animate-pulse">
      {displayedText}
    </span>
  );
};

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
      </div>

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 max-w-3xl"
        >
          <h2 className="text-primary font-medium tracking-wide uppercase text-sm md:text-base">
            Hello World, I&apos;m
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter font-outfit">
            Mohammed Amine <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
              El Bouziani
            </span>
          </h1>
          <div className="text-xl md:text-2xl text-muted-foreground font-medium h-8">
            <TypewriterText text="Backend Engineer (Golang & Java)" />
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
            Building scalable systems, robust REST APIs, and high-performance real-time applications.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link href="#projects" className={`${buttonVariants({ size: "lg" })} rounded-full group`}>
              View My Work
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="https://github.com/elbouziani-codes" target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "outline", size: "lg" })} rounded-full`}>
              <FaGithub className="mr-2 h-4 w-4" />
              GitHub
            </Link>
            <Link href="mailto:mehemmedamineelbouziani@gmail.com" className={`${buttonVariants({ variant: "ghost", size: "icon" })} rounded-full`}>
              <Mail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
