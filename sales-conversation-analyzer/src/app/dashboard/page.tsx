"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import ResultsDashboard from "@/components/ResultsDashboard";
import { analyzeConversation } from "@/lib/mock-analysis";
import type { AnalysisResult } from "@/types/analysis";
import {
  BarChart3,
  TrendingUp,
  Users,
  MessageSquareText,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const demoConversations = [
  {
    id: "1",
    title: "Discovery Call - TechCorp BV",
    date: "7 maart 2026",
    score: 87,
    bleedingNecks: 5,
    objections: 4,
  },
  {
    id: "2",
    title: "Follow-up - DataDriven NL",
    date: "5 maart 2026",
    score: 72,
    bleedingNecks: 3,
    objections: 6,
  },
  {
    id: "3",
    title: "Demo Call - ScaleUp Partners",
    date: "3 maart 2026",
    score: 91,
    bleedingNecks: 7,
    objections: 3,
  },
];

export default function DashboardPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [analysisResult] = useState<AnalysisResult>(
    analyzeConversation(
      "Demo sales gesprek content voor dashboard weergave",
      "B2B SaaS founders",
      "Sales teams verliezen deals",
      "AI-powered conversation analytics"
    )
  );

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted mt-1">
              Overzicht van al je geanalyseerde sales gesprekken
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted">Totaal Gesprekken</span>
                <MessageSquareText className="w-5 h-5 text-primary-light" />
              </div>
              <div className="text-3xl font-bold">24</div>
              <div className="flex items-center gap-1 mt-1 text-accent-green text-sm">
                <ArrowUpRight className="w-4 h-4" />
                +12% deze maand
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted">Gem. Score</span>
                <BarChart3 className="w-5 h-5 text-accent-blue" />
              </div>
              <div className="text-3xl font-bold">83</div>
              <div className="flex items-center gap-1 mt-1 text-accent-green text-sm">
                <ArrowUpRight className="w-4 h-4" />
                +5 punten
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted">Bezwaren Gevonden</span>
                <TrendingUp className="w-5 h-5 text-accent-orange" />
              </div>
              <div className="text-3xl font-bold">67</div>
              <div className="flex items-center gap-1 mt-1 text-accent-red text-sm">
                <ArrowDownRight className="w-4 h-4" />
                -8% (goed!)
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted">Teamleden</span>
                <Users className="w-5 h-5 text-accent-purple" />
              </div>
              <div className="text-3xl font-bold">6</div>
              <div className="text-sm text-muted mt-1">actieve gebruikers</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Conversations */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-muted" />
                  Recente Gesprekken
                </h3>
                <div className="space-y-3">
                  {demoConversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-all ${
                        selectedConversation === conv.id
                          ? "border-primary/30 bg-primary/5"
                          : "border-border hover:border-muted bg-background"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-medium truncate pr-2">
                          {conv.title}
                        </h4>
                        <span
                          className={`text-sm font-bold ${
                            conv.score >= 85
                              ? "text-accent-green"
                              : conv.score >= 70
                              ? "text-accent-orange"
                              : "text-accent-red"
                          }`}
                        >
                          {conv.score}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted">{conv.date}</span>
                        <span className="text-xs text-muted">
                          {conv.bleedingNecks} BN &middot; {conv.objections} OBJ
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            <div className="lg:col-span-2">
              {selectedConversation ? (
                <ResultsDashboard result={analysisResult} />
              ) : (
                <div className="bg-card border border-border rounded-xl p-12 text-center">
                  <MessageSquareText className="w-12 h-12 text-muted mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    Selecteer een gesprek
                  </h3>
                  <p className="text-muted text-sm">
                    Klik op een gesprek in de lijst om de analyse resultaten te
                    bekijken.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
