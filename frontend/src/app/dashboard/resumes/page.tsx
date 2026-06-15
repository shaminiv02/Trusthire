"use client";

import { FileUpload } from "@/components/FileUpload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const recentResumes = [
  { id: 1, name: "Sarah Chen", file: "chen_resume_2026.pdf", status: "Analyzed", score: 94, date: "2 hours ago" },
  { id: 2, name: "James Wilson", file: "jwilson_dev.pdf", status: "Warning", score: 82, date: "5 hours ago" },
  { id: 3, name: "Elena Rodriguez", file: "elena_cv_final.pdf", status: "Analyzed", score: 91, date: "1 day ago" },
  { id: 4, name: "Marcus Thorne", file: "marcus_resume.docx", status: "Parsing", score: 0, date: "Just now" },
];

export default function ResumesPage() {
  const [uploaded, setUploaded] = useState(false);

  const handleUploadComplete = (data: any) => {
    console.log("Upload complete", data);
    setUploaded(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Resume Intelligence</h1>
          <p className="text-slate-400">Upload and manage candidate resumes for AI analysis.</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Upload Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-lg text-white">Upload New Resume</CardTitle>
            </CardHeader>
            <CardContent>
              <FileUpload onUploadComplete={handleUploadComplete} />
            </CardContent>
          </Card>

          {/* Recent List */}
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-white">Recent Analyses</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline" className="cursor-pointer border-slate-700 bg-slate-800/50 hover:bg-slate-800">
                  <Filter className="mr-1 h-3 w-3" /> Filter
                </Badge>
                <Badge variant="outline" className="cursor-pointer border-slate-700 bg-slate-800/50 hover:bg-slate-800">
                  <Search className="mr-1 h-3 w-3" /> Search
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentResumes.map((resume, i) => (
                  <div key={resume.id} className="flex items-center justify-between rounded-lg border border-slate-800 p-4 transition-colors hover:bg-slate-800/30">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800">
                        <FileText className="h-5 w-5 text-slate-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{resume.name}</div>
                        <div className="text-xs text-slate-500">{resume.file}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:block text-right">
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="h-3 w-3" /> {resume.date}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-sky-400">
                          {resume.score > 0 ? `AI Score: ${resume.score}%` : 'Processing...'}
                        </div>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-2 py-0.5",
                          resume.status === "Analyzed" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/5" :
                          resume.status === "Warning" ? "border-rose-500/30 text-rose-400 bg-rose-500/5" :
                          "border-sky-500/30 text-sky-400 bg-sky-500/5 animate-pulse"
                        )}
                      >
                        {resume.status === "Analyzed" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                        {resume.status === "Warning" && <AlertCircle className="mr-1 h-3 w-3" />}
                        {resume.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Intelligence Sidebar */}
        <div className="space-y-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader>
              <CardTitle className="text-lg text-white">Processing Intelligence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-sky-500/5 border border-sky-500/10 p-4">
                <h4 className="text-sm font-medium text-sky-400 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Multi-Format Support
                </h4>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Our engine supports PDF and DOCX formats. Scanned PDFs are automatically processed via OCR.
                </p>
              </div>

              <div className="rounded-lg bg-purple-500/5 border border-purple-500/10 p-4">
                <h4 className="text-sm font-medium text-purple-400 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" /> Privacy Shield
                </h4>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  All resumes are encrypted at rest. Personally Identifiable Information (PII) is handled according to GDPR standards.
                </p>
              </div>

              <div className="pt-4">
                <h4 className="text-sm font-medium text-white mb-4">Parsing Queue</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Server Load</span>
                    <span className="text-emerald-400">Optimal</span>
                  </div>
                  <Progress value={15} className="h-1 bg-slate-800" />
                  <p className="text-[10px] text-slate-500">Estimated processing time: &lt; 15 seconds per file.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
