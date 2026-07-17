import questions from "../data/questions.json";
import { CardPage } from "../pages/CardPage";
import { FavoritesPage } from "../pages/FavoritesPage";
import { HomePage } from "../pages/HomePage";
import { RulesPage } from "../pages/RulesPage";
import { SetupPage } from "../pages/SetupPage";
import {
  clearSession,
  loadFavorites,
  loadSession,
  loadSettings,
  saveFavorites,
  saveSession,
  saveSettings
} from "../services/localStorage";
import { createSession } from "../services/questionEngine";
import type { Question } from "../types/question";
import { defaultSettings, type ActivitySession, type ActivitySettings } from "../types/session";
import { useMemo, useState } from "react";

type Route = "home" | "setup" | "card" | "favorites" | "rules";

const questionBank = questions as Question[];

export default function App() {
  const [route, setRoute] = useState<Route>("home");
  const [settings, setSettings] = useState<ActivitySettings>(() => loadSettings(defaultSettings));
  const [session, setSession] = useState<ActivitySession | null>(() => {
    const stored = loadSession();
    return stored && !stored.isEnded ? stored : null;
  });
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const hasActiveSession = Boolean(session && session.questionQueue.length > 0);

  const favoriteQuestions = useMemo(
    () => favorites.map((id) => questionBank.find((question) => question.id === id)).filter(Boolean) as Question[],
    [favorites]
  );

  function navigate(nextRoute: Route) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setRoute(nextRoute);
  }

  function startSession(nextSettings: ActivitySettings) {
    saveSettings(nextSettings);
    setSettings(nextSettings);
    const nextSession = createSession(questionBank, nextSettings);
    saveSession(nextSession);
    setSession(nextSession);
    navigate("card");
  }

  function updateSession(nextSession: ActivitySession) {
    saveSession(nextSession);
    setSession(nextSession);
  }

  function toggleFavorite(questionId: string) {
    const nextFavorites = favorites.includes(questionId)
      ? favorites.filter((id) => id !== questionId)
      : [...favorites, questionId];
    setFavorites(nextFavorites);
    saveFavorites(nextFavorites);
  }

  function endSession() {
    if (session) {
      saveSession({ ...session, isEnded: true, updatedAt: Date.now() });
    }
    clearSession();
    setSession(null);
    navigate("home");
  }

  if (route === "setup") {
    return <SetupPage initialSettings={settings} onBack={() => navigate("home")} onStart={startSession} />;
  }

  if (route === "card") {
    return (
      <CardPage
        favorites={favorites}
        onBackHome={() => navigate("home")}
        onEnd={endSession}
        onToggleFavorite={toggleFavorite}
        questions={questionBank}
        session={session}
        updateSession={updateSession}
        onAdjust={() => navigate("setup")}
      />
    );
  }

  if (route === "favorites") {
    return (
      <FavoritesPage
        favorites={favoriteQuestions}
        onBack={() => navigate("home")}
        onRemove={(id) => toggleFavorite(id)}
      />
    );
  }

  if (route === "rules") {
    return <RulesPage onBack={() => navigate("home")} />;
  }

  return (
    <HomePage
      hasActiveSession={hasActiveSession}
      onContinue={() => navigate("card")}
      onFavorites={() => navigate("favorites")}
      onRules={() => navigate("rules")}
      onStart={() => navigate("setup")}
    />
  );
}
