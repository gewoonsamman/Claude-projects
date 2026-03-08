"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import AnalysisForm from "@/components/AnalysisForm";
import ResultsDashboard from "@/components/ResultsDashboard";
import type { AnalysisResult, AnalysisStatus } from "@/types/analysis";
import { analyzeConversation } from "@/lib/mock-analysis";
import { Sparkles } from "lucide-react";

export default function AnalyzePage() {
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (data: {
    content: string;
    targetAudience: string;
    coreProblem: string;
    solution: string;
    websiteUrl: string;
  }) => {
    setStatus("uploading");

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("analyzing");

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const analysisResult = analyzeConversation(
      data.content,
      data.targetAudience,
      data.coreProblem,
      data.solution
    );

    setResult(analysisResult);
    setStatus("complete");
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {status !== "complete" && (
            <>
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
                  <Sparkles className="w-4 h-4 text-primary-light" />
                  <span className="text-sm text-primary-light font-medium">
                    Nieuw Gesprek Analyseren
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-3">
                  Upload je sales gesprek
                </h1>
                <p className="text-muted text-lg max-w-xl mx-auto">
                  Voer je doelgroep, kernprobleem en oplossing in. Upload of
                  plak vervolgens je gesprek voor een complete AI-analyse.
                </p>
              </div>
              <AnalysisForm onSubmit={handleSubmit} status={status} />
            </>
          )}

          {status === "complete" && result && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold">Analyse Resultaten</h1>
                  <p className="text-muted mt-1">
                    Complete forensische analyse van je sales gesprek
                  </p>
                </div>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setResult(null);
                  }}
                  className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Nieuw Gesprek
                </button>
              </div>
              <ResultsDashboard result={result} />
            </div>
          )}
        </div>
      </main>
    </>
  );
}
