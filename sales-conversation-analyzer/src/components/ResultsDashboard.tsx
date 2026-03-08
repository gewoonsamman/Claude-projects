"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/types/analysis";
import {
  Flame,
  ShieldAlert,
  BookOpen,
  Funnel,
  TrendingUp,
  FileEdit,
  Presentation,
  ChevronRight,
  Gauge,
  Copy,
  Check,
} from "lucide-react";

interface ResultsDashboardProps {
  result: AnalysisResult;
}

type Tab =
  | "bleeding-necks"
  | "objections"
  | "vocabulary"
  | "funnel"
  | "actions";

export default function ResultsDashboard({ result }: ResultsDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("bleeding-necks");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const tabs = [
    {
      id: "bleeding-necks" as Tab,
      label: "Bleeding Necks",
      icon: Flame,
      color: "text-accent-red",
      count: result.bleedingNecks.length,
    },
    {
      id: "objections" as Tab,
      label: "Stille Bezwaren",
      icon: ShieldAlert,
      color: "text-accent-orange",
      count: result.silentObjections.length,
    },
    {
      id: "vocabulary" as Tab,
      label: "Insider Vocab",
      icon: BookOpen,
      color: "text-accent-blue",
      count: result.insiderVocabulary.length,
    },
    {
      id: "funnel" as Tab,
      label: "Funnel Strategie",
      icon: Funnel,
      color: "text-accent-purple",
      count: 3,
    },
    {
      id: "actions" as Tab,
      label: "Actiepunten",
      icon: TrendingUp,
      color: "text-accent-green",
      count:
        result.contentRewrite.length + result.salesDeckUpdates.length,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Overall Score</span>
            <Gauge className="w-5 h-5 text-primary-light" />
          </div>
          <div className="text-3xl font-bold text-primary-light">
            {result.overallScore}
            <span className="text-lg text-muted">/100</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Bleeding Necks</span>
            <Flame className="w-5 h-5 text-accent-red" />
          </div>
          <div className="text-3xl font-bold text-accent-red">
            {result.bleedingNecks.length}
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Stille Bezwaren</span>
            <ShieldAlert className="w-5 h-5 text-accent-orange" />
          </div>
          <div className="text-3xl font-bold text-accent-orange">
            {result.silentObjections.length}
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 animate-fade-in stagger-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted">Insider Termen</span>
            <BookOpen className="w-5 h-5 text-accent-blue" />
          </div>
          <div className="text-3xl font-bold text-accent-blue">
            {result.insiderVocabulary.length}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-card border border-border rounded-xl p-6 animate-fade-in stagger-3">
        <h3 className="text-lg font-semibold mb-3">Samenvatting</h3>
        <p className="text-muted leading-relaxed">{result.summary}</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "bg-primary/15 text-primary-light border border-primary/30"
                : "bg-card text-muted hover:text-foreground border border-border hover:border-muted"
            }`}
          >
            <tab.icon className={`w-4 h-4 ${tab.color}`} />
            {tab.label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeTab === tab.id
                  ? "bg-primary/20 text-primary-light"
                  : "bg-border text-muted"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === "bleeding-necks" && (
          <div className="space-y-4">
            {result.bleedingNecks.map((bn, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-5 hover:border-accent-red/30 transition-all animate-slide-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                        bn.intensity === "high"
                          ? "bg-accent-red/15 text-accent-red"
                          : bn.intensity === "medium"
                          ? "bg-accent-orange/15 text-accent-orange"
                          : "bg-accent-blue/15 text-accent-blue"
                      }`}
                    >
                      {bn.intensity === "high"
                        ? "Hoge"
                        : bn.intensity === "medium"
                        ? "Medium"
                        : "Lage"}{" "}
                      intensiteit
                    </span>
                    <span className="text-xs text-muted">{bn.source}</span>
                  </div>
                </div>
                <p className="text-foreground font-medium mb-3">
                  &ldquo;{bn.phrase}&rdquo;
                </p>
                <div className="bg-background rounded-lg p-3 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted block mb-1">
                      Voorgestelde ad copy:
                    </span>
                    <p className="text-sm text-primary-light">
                      {bn.suggestedAdCopy}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(bn.suggestedAdCopy, i)}
                    className="p-2 hover:bg-card rounded-lg transition-colors"
                  >
                    {copiedIndex === i ? (
                      <Check className="w-4 h-4 text-accent-green" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "objections" && (
          <div className="space-y-4">
            {result.silentObjections.map((obj, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-5 hover:border-accent-orange/30 transition-all animate-slide-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 text-xs rounded-full font-medium bg-accent-orange/15 text-accent-orange capitalize">
                    {obj.category}
                  </span>
                  <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-orange rounded-full transition-all"
                      style={{ width: `${obj.frequency}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted">
                    {obj.frequency}% frequentie
                  </span>
                </div>
                <p className="text-foreground font-medium mb-3">
                  &ldquo;{obj.objection}&rdquo;
                </p>
                <div className="bg-background rounded-lg p-3">
                  <span className="text-xs text-muted block mb-1">
                    Preemptief antwoord:
                  </span>
                  <p className="text-sm text-accent-green">
                    {obj.preemptiveResponse}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "vocabulary" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.insiderVocabulary.map((vocab, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-5 hover:border-accent-blue/30 transition-all animate-slide-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-bold text-accent-blue">
                    {vocab.term}
                  </h4>
                  <div className="flex items-center gap-1">
                    <div className="w-16 h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-blue rounded-full"
                        style={{ width: `${vocab.credibilityScore}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted">
                      {vocab.credibilityScore}%
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted mb-3">{vocab.context}</p>
                <div className="bg-background rounded-lg p-3">
                  <p className="text-sm text-foreground">{vocab.usage}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "funnel" && (
          <div className="space-y-4">
            {result.funnelStrategy.map((stage, i) => (
              <div
                key={i}
                className={`bg-card border rounded-xl p-6 animate-slide-in ${
                  stage.stage === "top"
                    ? "border-accent-green/30"
                    : stage.stage === "middle"
                    ? "border-accent-blue/30"
                    : "border-accent-purple/30"
                }`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <h4
                  className={`text-lg font-bold mb-2 ${
                    stage.stage === "top"
                      ? "text-accent-green"
                      : stage.stage === "middle"
                      ? "text-accent-blue"
                      : "text-accent-purple"
                  }`}
                >
                  {stage.label}
                </h4>
                <p className="text-sm text-muted mb-4">{stage.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-medium mb-2 text-foreground">
                      Acties
                    </h5>
                    <ul className="space-y-2">
                      {stage.actions.map((action, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <ChevronRight className="w-4 h-4 text-primary-light shrink-0 mt-0.5" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-2 text-foreground">
                      KPIs
                    </h5>
                    <div className="space-y-2">
                      {stage.metrics.map((metric, j) => (
                        <div
                          key={j}
                          className="flex items-center justify-between bg-background rounded-lg px-3 py-2"
                        >
                          <span className="text-sm text-muted">
                            {metric.label}
                          </span>
                          <span className="text-sm font-bold text-foreground">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "actions" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Headline Audit */}
            <div className="bg-card border border-border rounded-xl p-6 animate-slide-in">
              <div className="flex items-center gap-2 mb-4">
                <FileEdit className="w-5 h-5 text-accent-green" />
                <h4 className="font-semibold">Headline Audit</h4>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {result.headlineAudit}
              </p>
            </div>

            {/* Content Rewrites */}
            <div className="bg-card border border-border rounded-xl p-6 animate-slide-in stagger-1">
              <div className="flex items-center gap-2 mb-4">
                <FileEdit className="w-5 h-5 text-accent-blue" />
                <h4 className="font-semibold">Content Herschrijvingen</h4>
              </div>
              <ul className="space-y-3">
                {result.contentRewrite.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <ChevronRight className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                    <span className="text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sales Deck Updates */}
            <div className="bg-card border border-border rounded-xl p-6 md:col-span-2 animate-slide-in stagger-2">
              <div className="flex items-center gap-2 mb-4">
                <Presentation className="w-5 h-5 text-accent-purple" />
                <h4 className="font-semibold">Sales Deck Updates</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.salesDeckUpdates.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-sm bg-background rounded-lg p-3"
                  >
                    <ChevronRight className="w-4 h-4 text-accent-purple shrink-0 mt-0.5" />
                    <span className="text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
