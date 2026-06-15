"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from "recharts";
import { ShieldCheck, ShieldAlert, TrendingUp, Users } from "lucide-react";

const candidateData = [
  { name: "Sarah Chen", score: 94, trust: 92 },
  { name: "James Wilson", score: 82, trust: 65 },
  { name: "Elena Rodriguez", score: 91, trust: 88 },
  { name: "Marcus Thorne", score: 76, trust: 45 },
  { name: "Aria Smith", score: 88, trust: 82 },
];

const trustDistribution = [
  { name: "High", value: 3, color: "#10b981" },
  { name: "Medium", value: 5, color: "#f59e0b" },
  { name: "Low", value: 2, color: "#ef4444" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Platform Analytics</h1>
        <p className="text-slate-400">Deep insights into your recruitment pipeline and candidate integrity.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Trust Score Distribution */}
        <Card className="border-slate-800 bg-slate-900/50 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg text-white">Trust Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trustDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {trustDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b" }}
                  itemStyle={{ color: "#f8fafc" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-4 text-xs">
              {trustDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-400">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Candidate Performance vs Trust */}
        <Card className="border-slate-800 bg-slate-900/50 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg text-white">Score vs Trust Correlation</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={candidateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   cursor={{ fill: "#1e293b", opacity: 0.4 }}
                   contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b" }}
                   itemStyle={{ color: "#f8fafc" }}
                />
                <Bar dataKey="score" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Skill Score" />
                <Bar dataKey="trust" fill="#10b981" radius={[4, 4, 0, 0]} name="Trust Score" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center">
            <Users className="h-8 w-8 text-sky-500 mb-2" />
            <div className="text-2xl font-bold text-white">42</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Candidates This Week</div>
        </Card>
        <Card className="border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center">
            <ShieldCheck className="h-8 w-8 text-emerald-500 mb-2" />
            <div className="text-2xl font-bold text-white">85%</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Avg. Trust Score</div>
        </Card>
        <Card className="border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center">
            <ShieldAlert className="h-8 w-8 text-rose-500 mb-2" />
            <div className="text-2xl font-bold text-white">4</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Critical Red Flags</div>
        </Card>
        <Card className="border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center">
            <TrendingUp className="h-8 w-8 text-purple-500 mb-2" />
            <div className="text-2xl font-bold text-white">+12%</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Hiring Efficiency</div>
        </Card>
      </div>
    </div>
  );
}
