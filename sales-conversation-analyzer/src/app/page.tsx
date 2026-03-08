import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  Flame,
  ShieldAlert,
  BookOpen,
  Funnel,
  ArrowRight,
  Zap,
  TrendingUp,
  Target,
  BarChart3,
  MessageSquareText,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
                <Zap className="w-4 h-4 text-primary-light" />
                <span className="text-sm text-primary-light font-medium">
                  AI-Powered Sales Intelligence
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in stagger-1">
                Stop met deals verliezen door{" "}
                <span className="text-primary-light">
                  onzichtbare bezwaren
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted mb-8 animate-fade-in stagger-2">
                SalesLens analyseert je sales gesprekken en ontdekt de exacte
                taal, verborgen bezwaren en insider vocabulary van je prospects.
                Bouw marketing die resoneert.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in stagger-3">
                <Link
                  href="/analyze"
                  className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all animate-pulse-glow"
                >
                  Start Analyse
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 bg-card hover:bg-card-hover border border-border text-foreground px-8 py-4 rounded-xl text-lg font-medium transition-all"
                >
                  Bekijk Dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Pillars */}
        <section className="py-20 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Drie forensische inzichten uit elk gesprek
              </h2>
              <p className="text-muted text-lg max-w-2xl mx-auto">
                Gebaseerd op bewezen B2B sales methodologie. Geen aannames, maar
                rauwe data uit echte prospect-taal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Bleeding Neck */}
              <div className="bg-card border border-border rounded-2xl p-8 hover:border-accent-red/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-accent-red/10 flex items-center justify-center mb-5 group-hover:bg-accent-red/20 transition-colors">
                  <Flame className="w-6 h-6 text-accent-red" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  &ldquo;Bleeding Neck&rdquo;
                </h3>
                <p className="text-muted mb-4">
                  De exacte woorden die je prospects gebruiken om hun pijn te
                  beschrijven. Geen marketing-taal, maar hun interne monoloog.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-red" />
                    Exacte prospect-taal extractie
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-red" />
                    Automatische ad copy generatie
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-red" />
                    Intensiteit scoring
                  </li>
                </ul>
              </div>

              {/* Silent Objections */}
              <div className="bg-card border border-border rounded-2xl p-8 hover:border-accent-orange/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center mb-5 group-hover:bg-accent-orange/20 transition-colors">
                  <ShieldAlert className="w-6 h-6 text-accent-orange" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Stille Bezwaren
                </h3>
                <p className="text-muted mb-4">
                  Onuitgesproken angsten die deals doden: implementatie-zorgen,
                  eerdere teleurstellingen, verborgen twijfels.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-orange" />
                    5 bezwaar-categorieën
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-orange" />
                    Preemptieve antwoorden
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-orange" />
                    Frequentie analyse
                  </li>
                </ul>
              </div>

              {/* Insider Vocabulary */}
              <div className="bg-card border border-border rounded-2xl p-8 hover:border-accent-blue/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-5 group-hover:bg-accent-blue/20 transition-colors">
                  <BookOpen className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Insider Vocabulary
                </h3>
                <p className="text-muted mb-4">
                  Specifiek jargon, afkortingen en klachten die
                  peer-level geloofwaardigheid tonen zonder expliciet expertise
                  te claimen.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-blue" />
                    Geloofwaardigheids-scoring
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-blue" />
                    Context & gebruikstips
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-accent-blue" />
                    Content suggesties
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Funnel Strategy */}
        <section className="py-20 border-t border-border bg-card/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Van inzicht naar conversie
              </h2>
              <p className="text-muted text-lg max-w-2xl mx-auto">
                Drie-fasen conversie-infrastructuur die je inzichten omzet in
                resultaat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card border border-accent-green/20 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-accent-green" />
                  <h3 className="text-lg font-bold text-accent-green">
                    Top Funnel
                  </h3>
                </div>
                <p className="text-muted text-sm mb-4">
                  Gerichte leadgen die &ldquo;bleeding neck&rdquo; problemen adresseert
                  met exacte prospect-taal.
                </p>
                <div className="bg-background rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-accent-green">
                    500K+
                  </div>
                  <div className="text-xs text-muted">
                    impressies/maand
                  </div>
                </div>
              </div>

              <div className="bg-card border border-accent-blue/20 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <MessageSquareText className="w-6 h-6 text-accent-blue" />
                  <h3 className="text-lg font-bold text-accent-blue">
                    Middle Funnel
                  </h3>
                </div>
                <p className="text-muted text-sm mb-4">
                  Geautomatiseerde nurture met insider vocabulary via email &
                  retargeting.
                </p>
                <div className="bg-background rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-accent-blue">
                    35%+
                  </div>
                  <div className="text-xs text-muted">open rate</div>
                </div>
              </div>

              <div className="bg-card border border-accent-purple/20 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-6 h-6 text-accent-purple" />
                  <h3 className="text-lg font-bold text-accent-purple">
                    Bottom Funnel
                  </h3>
                </div>
                <p className="text-muted text-sm mb-4">
                  Behavior-based lead scoring en gepersonaliseerde outreach.
                </p>
                <div className="bg-background rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-accent-purple">
                    35%
                  </div>
                  <div className="text-xs text-muted">close rate</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t border-border">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <div className="bg-card border border-primary/20 rounded-2xl p-12 animate-pulse-glow">
              <Funnel className="w-12 h-12 text-primary-light mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">
                Klaar om je sales te transformeren?
              </h2>
              <p className="text-muted text-lg mb-8">
                Upload je eerste sales gesprek en ontdek binnen minuten welke
                onzichtbare barrières je deals blokkeren.
              </p>
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all"
              >
                <TrendingUp className="w-5 h-5" />
                Start Gratis Analyse
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary-light" />
              <span className="text-sm text-muted">
                SalesLens &copy; {new Date().getFullYear()}
              </span>
            </div>
            <p className="text-sm text-muted">
              AI-Powered Sales Conversation Analysis
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
