"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import {
  Settings,
  Key,
  Globe,
  Bell,
  Users,
  Shield,
  Save,
  Check,
} from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [language, setLanguage] = useState("nl");
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Instellingen</h1>
            <p className="text-muted mt-1">
              Beheer je account en applicatie-instellingen
            </p>
          </div>

          <div className="space-y-6">
            {/* API Configuration */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Key className="w-5 h-5 text-primary-light" />
                <h3 className="font-semibold">API Configuratie</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted block mb-1">
                    AI API Key
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                  <p className="text-xs text-muted mt-1">
                    Vereist voor AI-analyse. Ondersteunt OpenAI, Anthropic en
                    andere providers.
                  </p>
                </div>
              </div>
            </div>

            {/* Language */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-accent-blue" />
                <h3 className="font-semibold">Taal & Regio</h3>
              </div>
              <div>
                <label className="text-sm text-muted block mb-1">
                  Analyse taal
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                >
                  <option value="nl">Nederlands</option>
                  <option value="en">English</option>
                  <option value="de">Deutsch</option>
                  <option value="fr">Français</option>
                </select>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-accent-orange" />
                <h3 className="font-semibold">Notificaties</h3>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Email notificaties</p>
                  <p className="text-xs text-muted">
                    Ontvang een email wanneer een analyse klaar is
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    notifications ? "bg-primary" : "bg-border"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                      notifications ? "left-6" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Team */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-accent-purple" />
                <h3 className="font-semibold">Team</h3>
              </div>
              <p className="text-sm text-muted mb-3">
                Nodig teamleden uit om gesprekken te analyseren en inzichten te
                delen.
              </p>
              <button className="text-sm text-primary-light hover:text-primary font-medium transition-colors">
                + Teamlid uitnodigen
              </button>
            </div>

            {/* Security */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-accent-green" />
                <h3 className="font-semibold">Beveiliging</h3>
              </div>
              <p className="text-sm text-muted">
                Je gesprekken worden versleuteld opgeslagen en nooit gedeeld met
                derden. AI-analyses worden niet gebruikt voor training.
              </p>
            </div>

            {/* Save */}
            <button
              onClick={handleSave}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl text-base font-semibold transition-all"
            >
              {saved ? (
                <>
                  <Check className="w-5 h-5" />
                  Opgeslagen!
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Instellingen Opslaan
                </>
              )}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
