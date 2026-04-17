"use client";

import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Send, MapPin, Phone, Globe, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";

const additionalInfo = [
  { icon: <Cpu className="w-4 h-4" />, text: "Problem-Solving Mindset" },
  { icon: <Globe className="w-4 h-4" />, text: "Remote-Ready" },
  { icon: <Server className="w-4 h-4" />, text: "DevOps Interest" },
];

// Reusing an icon internally since Server is not imported from lucide above.
function Server(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent successfully! (Simulation)");
    }, 1500);
  };

  return (
    <section id="contact" className="w-full py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight">Get In Touch</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
            Currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <Card className="bg-transparent border-none shadow-none">
              <CardHeader className="px-0">
                <CardTitle className="text-2xl font-outfit">Contact Information</CardTitle>
                <CardDescription className="text-base">
                  Feel free to reach out through any of these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0 space-y-6 text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <a href="mailto:mehemmedamineelbouziani@gmail.com" className="hover:text-primary transition-colors text-lg">
                    mehemmedamineelbouziani@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <a href="tel:+21290501239" className="hover:text-primary transition-colors text-lg">
                    +212 90501239
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-lg">Oujda, Morocco</span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4 pt-4 border-t border-border/50">
              <h3 className="text-lg font-medium">Quick Attributes</h3>
              <div className="flex flex-wrap gap-3">
                {additionalInfo.map((info, idx) => (
                  <span key={idx} className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-full text-sm text-secondary-foreground border border-border/50">
                    {info.icon}
                    {info.text}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="https://github.com/elbouziani-codes" target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "outline", size: "icon" })} rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all`}>
                <FaGithub className="w-5 h-5" />
              </Link>
              <Link href="https://www.linkedin.com/in/amine-el-bouziani-10733033b/" target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "outline", size: "icon" })} rounded-full hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all`}>
                <FaLinkedin className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-2 bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="font-outfit">Send a Message</CardTitle>
                <CardDescription>I will reply as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                      <Input id="name" required placeholder="John Doe" className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                      <Input id="email" type="email" required placeholder="john@example.com" className="bg-background/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">Subject</label>
                    <Input id="subject" required placeholder="Project Inquiry" className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                    <Textarea id="message" required placeholder="Hello Amine, I would like to discuss..." className="min-h-[150px] bg-background/50" />
                  </div>
                  <Button type="submit" className="w-full group" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
