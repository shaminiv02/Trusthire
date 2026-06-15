"use client";

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileText, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/lib/clerk-shim';
import { resumeService } from '@/services/resumeService';

interface FileUploadProps {
  onUploadComplete: (data: any) => void;
}

export function FileUpload({ onUploadComplete }: FileUploadProps) {
  const { getToken } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  });

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(20);
    setError(null);

    try {
      const token = await getToken();
      if (!token) throw new Error("Not authenticated");

      const result = await resumeService.uploadResume(file, token);
      
      setProgress(100);
      onUploadComplete(result);
      
      setTimeout(() => {
        setFile(null);
        setUploading(false);
        setProgress(0);
      }, 1500);
    } catch (err: any) {
      console.error("Upload failed", err);
      setError(err.response?.data?.detail || "Failed to upload and parse resume.");
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 text-sm text-rose-400">
          <AlertTriangle className="h-4 w-4" />
          {error}
        </div>
      )}
      
      {!file ? (
        <div
          {...getRootProps()}
          className={cn(
            "group relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-800 bg-slate-900/30 p-12 transition-all hover:border-sky-500/50 hover:bg-slate-900/50 cursor-pointer",
            isDragActive && "border-sky-500 bg-sky-500/10"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 transition-colors group-hover:bg-sky-500/10">
            <Upload className="h-8 w-8 text-slate-400 group-hover:text-sky-400" />
          </div>
          <p className="mt-4 text-sm font-medium text-white">
            {isDragActive ? "Drop the resume here" : "Click or drag resume to upload"}
          </p>
          <p className="mt-1 text-xs text-slate-500">PDF or DOCX (Max 10MB)</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-500/10">
                <FileText className="h-6 w-6 text-sky-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            {!uploading && (
              <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </Button>
            )}
          </div>

          {uploading && (
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{progress === 100 ? "Complete" : "Uploading and Parsing..."}</span>
                <span className="text-sky-400">{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5 bg-slate-800" />
            </div>
          )}

          <Button
            className="mt-6 w-full bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/20"
            disabled={uploading}
            onClick={handleUpload}
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing AI Analysis...
              </>
            ) : (
              "Confirm & Analyze Resume"
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
