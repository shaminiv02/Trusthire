"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-sky-500/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 text-center"
      >
        <Badge variant="outline" className="mb-6 border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sky-400 backdrop-blur-md">
          <Sparkles className="mr-2 h-3.5 w-3.5" />
          The Future of AI Recruitment
        </Badge>
        
        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
          Hire with Absolute <br />
          <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">Confidence</span>
        </h1>
        
        <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-400 sm:text-xl">
          TrustHire AI evaluates candidates using advanced skill extraction, consistency checking, and 
          AI-generated assessments to ensure you only interview the best.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/sign-up">
            <Button size="lg" className="h-12 bg-sky-500 px-8 hover:bg-sky-600 shadow-xl shadow-sky-500/20">
              Get Started for Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline" className="h-12 border-slate-800 bg-slate-900/50 px-8 hover:bg-slate-800">
              View Live Demo
            </Button>
          </Link>

        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-sky-500" />
            AI Resume Parsing
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-sky-500" />
            Fraud Detection
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-sky-500" />
            Automated Assessments
          </div>
        </div>
      </motion.div>
    </section>
  );
}
