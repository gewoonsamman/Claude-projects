"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  MessageSquareText,
  Search,
  Filter,
  Plus,
  Flame,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";

const conversations = [
  {
    id: "1",
    title: "Discovery Call - TechCorp BV",
    date: "7 maart 2026",
    duration: "32 min",
    score: 87,
    bleedingNecks: 5,
    objections: 4,
    insiderTerms: 8,
    status: "analyzed",
    prospect: "Mark de Vries",
    company: "TechCorp BV",
  },
  {
    id: "2",
    title: "Follow-up - DataDriven NL",
    date: "5 maart 2026",
    duration: "18 min",
    score: 72,
    bleedingNecks: 3,
    objections: 6,
    insiderTerms: 4,
    status: "analyzed",
    prospect: "Lisa Jansen",
    company: "DataDriven NL",
  },
  {
    id: "3",
    title: "Demo Call - ScaleUp Partners",
    date: "3 maart 2026",
    duration: "45 min",
    score: 91,
    bleedingNecks: 7,
    objections: 3,
    insiderTerms: 11,
    status: "analyzed",
    prospect: "Tom Bakker",
    company: "ScaleUp Partners",
  },
  {
    id: "4",
    title: "Intake - CloudNine Solutions",
    date: "1 maart 2026",
    duration: "25 min",
    score: 65,
    bleedingNecks: 2,
    objections: 7,
    insiderTerms: 3,
    status: "analyzed",
    prospect: "Sophie Vermeer",
    company: "CloudNine Solutions",
  },
  {
    id: "5",
    title: "Closing Call - GrowthLab",
    date: "28 februari 2026",
    duration: "38 min",
    score: 94,
    bleedingNecks: 6,
    objections: 2,
    insiderTerms: 9,
    status: "analyzed",
    prospect: "Pieter van den Berg",
    company: "GrowthLab",
  },
];

export default function ConversationsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Gesprekken</h1>
              <p className="text-muted mt-1">
                Al je geanalyseerde sales gesprekken op één plek
              </p>
            </div>
            <Link
              href="/analyze"
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nieuw Gesprek
            </Link>
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Zoek gesprekken..."
                className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-lg text-muted hover:text-foreground transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Conversations List */}
          <div className="space-y-3">
            {conversations.map((conv, i) => (
              <div
                key={conv.id}
                className="bg-card border border-border rounded-xl p-5 hover:border-muted transition-all animate-fade-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <MessageSquareText className="w-5 h-5 text-primary-light" />
                      <h3 className="font-semibold">{conv.title}</h3>
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                          conv.score >= 85
                            ? "bg-accent-green/15 text-accent-green"
                            : conv.score >= 70
                            ? "bg-accent-orange/15 text-accent-orange"
                            : "bg-accent-red/15 text-accent-red"
                        }`}
                      >
                        Score: {conv.score}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted">
                      <span>{conv.prospect} - {conv.company}</span>
                      <span>{conv.date}</span>
                      <span>{conv.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-accent-red">
                        <Flame className="w-4 h-4" />
                        {conv.bleedingNecks}
                      </span>
                      <span className="flex items-center gap-1 text-accent-orange">
                        <ShieldAlert className="w-4 h-4" />
                        {conv.objections}
                      </span>
                    </div>
                    <button className="p-2 hover:bg-background rounded-lg transition-colors">
                      <ArrowUpRight className="w-4 h-4 text-muted" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
