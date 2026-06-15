"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search, 
  BrainCircuit, 
  FileCheck2, 
  BarChart3, 
  ShieldAlert, 
  MessageSquareCode 
} from "lucide-react";

const features = [
  {
    title: "AI Skill Analysis",
    description: "Deep-learning models extract and verify technical skills with context-aware accuracy.",
    icon: BrainCircuit,
    color: "text-blue-500",
  },
  {
    title: "Resume Intelligence",
    description: "Parse resumes instantly and identify inconsistencies or embellishments automatically.",
    icon: Search,
    color: "text-sky-500",
  },
  {
    title: "Trust Scoring",
    description: "Our proprietary engine calculates a candidate's reliability score based on verified data.",
    icon: FileCheck2,
    color: "text-emerald-500",
  },
  {
    title: "Auto-Assessments",
    description: "Generate personalized technical and behavioral tests based on the candidate's profile.",
    icon: MessageSquareCode,
    color: "text-purple-500",
  },
  {
    title: "Fraud Detection",
    description: "Real-time indicators for potential risks and verification of employment history.",
    icon: ShieldAlert,
    color: "text-rose-500",
  },
  {
    title: "Recruiter Analytics",
    description: "Visual dashboards showing candidate trends, ranking, and pipeline health.",
    icon: BarChart3,
    color: "text-amber-500",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Everything you need for <span className="text-sky-500">Intelligent Hiring</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Automate the heavy lifting of recruitment. Focus on people, while our AI handles the verification.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-slate-800 bg-slate-900/40 backdrop-blur-sm transition-all hover:border-sky-500/50 hover:bg-slate-900/60">
                <CardHeader>
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950/50 ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
