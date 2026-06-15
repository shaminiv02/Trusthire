"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  FileCheck, 
  AlertCircle, 
  TrendingUp,
  BrainCircuit,
  ShieldCheck
} from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { title: "Total Candidates", value: "1,284", icon: Users, change: "+12%", color: "text-blue-500" },
  { title: "Parsed Resumes", value: "842", icon: FileCheck, change: "+5%", color: "text-emerald-500" },
  { title: "AI Assessments", value: "312", icon: BrainCircuit, change: "+18%", color: "text-purple-500" },
  { title: "Trust Alerts", value: "24", icon: AlertCircle, change: "-2%", color: "text-rose-500" },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome back, Recruiter</h1>
        <p className="text-slate-400">Here's what's happening with your recruitment pipeline today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-slate-800 bg-slate-900/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-slate-500 mt-1">
                  <span className={stat.change.startsWith("+") ? "text-emerald-500" : "text-rose-500"}>
                    {stat.change}
                  </span> from last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card className="border-slate-800 bg-slate-900/50">
          <CardHeader>
            <CardTitle className="text-lg text-white">Recent Top Candidates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { name: "Sarah Chen", role: "Senior Frontend Engineer", score: 94, trust: "High" },
              { name: "James Wilson", role: "Python Backend Lead", score: 88, trust: "Medium" },
              { name: "Elena Rodriguez", role: "AI/ML Researcher", score: 91, trust: "High" },
            ].map((candidate, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-sky-400 font-bold">
                    {candidate.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{candidate.name}</div>
                    <div className="text-xs text-slate-500">{candidate.role}</div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className={candidate.trust === "High" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/5" : "border-amber-500/30 text-amber-400 bg-amber-500/5"}>
                    {candidate.trust} Trust
                  </Badge>
                  <div className="text-xs text-slate-400 mt-1">Score: {candidate.score}%</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pipeline Health */}
        <Card className="border-slate-800 bg-slate-900/50">
          <CardHeader>
            <CardTitle className="text-lg text-white">Pipeline Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Application Integrity</span>
                <span className="text-emerald-400">92%</span>
              </div>
              <Progress value={92} className="h-2 bg-slate-800" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Skill Match Accuracy</span>
                <span className="text-sky-400">85%</span>
              </div>
              <Progress value={85} className="h-2 bg-slate-800" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Interview Conversion</span>
                <span className="text-purple-400">64%</span>
              </div>
              <Progress value={64} className="h-2 bg-slate-800" />
            </div>
            
            <div className="mt-6 flex items-center gap-2 rounded-lg bg-sky-500/5 border border-sky-500/10 p-4">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              <p className="text-xs text-sky-200/80">
                AI Trust Engine is active. 3 potential resume inconsistencies flagged in the last 24 hours.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
