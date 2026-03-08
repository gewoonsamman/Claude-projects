"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  Target,
  AlertCircle,
  Globe,
  Loader2,
  Sparkles,
} from "lucide-react";
import type { AnalysisStatus } from "@/types/analysis";

interface AnalysisFormProps {
  onSubmit: (data: {
    content: string;
    targetAudience: string;
    coreProblem: string;
    solution: string;
    websiteUrl: string;
  }) => void;
  status: AnalysisStatus;
}

export default function AnalysisForm({ onSubmit, status }: AnalysisFormProps) {
  const [content, setContent] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [coreProblem, setCoreProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ content, targetAudience, coreProblem, solution, websiteUrl });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files?.[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setContent(event.target?.result as string);
      };
      reader.readAsText(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files?.[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setContent(event.target?.result as string);
      };
      reader.readAsText(files[0]);
    }
  };

  const isLoading = status === "uploading" || status === "analyzing";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Preparation Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Target className="w-4 h-4 text-primary-light" />
            Doelgroep
          </label>
          <input
            type="text"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            placeholder="Bijv. B2B SaaS founders met 10-50 medewerkers"
            className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <AlertCircle className="w-4 h-4 text-accent-red" />
            Kernprobleem
          </label>
          <input
            type="text"
            value={coreProblem}
            onChange={(e) => setCoreProblem(e.target.value)}
            placeholder="Bijv. Sales teams verliezen 40% van hun deals door gebrek aan inzicht"
            className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="w-4 h-4 text-accent-orange" />
            Jouw Oplossing
          </label>
          <input
            type="text"
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            placeholder="Bijv. AI-powered conversation analytics platform"
            className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Globe className="w-4 h-4 text-accent-blue" />
            Website URL
          </label>
          <input
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://jouwbedrijf.nl"
            className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Conversation Upload */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-foreground">
          <FileText className="w-4 h-4 text-primary-light" />
          Sales Gesprek
        </label>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-muted"
          }`}
        >
          <input
            type="file"
            accept=".txt,.csv,.json,.md"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload
            className={`w-10 h-10 mx-auto mb-3 ${
              dragActive ? "text-primary-light" : "text-muted"
            }`}
          />
          <p className="text-sm text-muted">
            Sleep een bestand hierheen of{" "}
            <span className="text-primary-light">klik om te uploaden</span>
          </p>
          <p className="text-xs text-muted mt-1">
            .txt, .csv, .json, .md bestanden
          </p>
        </div>
      </div>

      {/* Text Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted">
          Of plak je gesprek hieronder:
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          placeholder={`Plak hier je sales gesprek transcript...

Voorbeeld:
Sales: "Hoi Mark, bedankt voor je tijd vandaag. Kan je me vertellen wat jullie grootste uitdaging is op dit moment?"
Prospect: "Ja, we verliezen constant deals aan concurrenten en we weten niet waarom. Ons team besteedt meer tijd aan CRM dan aan verkopen..."
Sales: "Dat herken ik. Hoeveel tijd denk je dat je team besteedt aan administratie?"
Prospect: "Minstens 50% van hun dag. En dan hebben we ook nog eens geen zicht op waarom prospects afhaken..."
`}
          className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none font-mono text-sm"
          required
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || !content || !targetAudience || !coreProblem || !solution}
        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl text-base font-semibold transition-all animate-pulse-glow"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            {status === "uploading"
              ? "Uploading..."
              : "AI analyseert je gesprek..."}
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Analyseer Gesprek
          </>
        )}
      </button>
    </form>
  );
}
