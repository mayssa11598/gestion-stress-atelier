"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Flame,
  Sparkles,
  Timer,
} from "lucide-react";
import { SITUATIONS } from "@/lib/situations";
import {
  GeminiStressAnalysis,
  SituationId,
  StressAnswers,
} from "@/types/stress";
import { SituationIllustration } from "@/components/SituationIllustration";
import { ResultStoryCard } from "@/components/ResultStoryCard";

type Step = "welcome" | "questions" | "analyzing" | "result";

const INITIAL_ANSWERS: StressAnswers = {
  situation1: "",
  situation2: "",
  situation3: "",
  situation4: "",
};

export default function ParticipantPage() {
  const [step, setStep] = useState<Step>("welcome");
  const [pseudo, setPseudo] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<StressAnswers>(INITIAL_ANSWERS);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<GeminiStressAnalysis | null>(null);
  const [savedToDatabase, setSavedToDatabase] = useState(false);

  const currentSituation = SITUATIONS[questionIndex];
  const currentAnswer = currentSituation
    ? answers[currentSituation.key]
    : "";

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pseudo.trim()) {
      setError("Entre ton prénom ou un pseudo pour commencer.");
      return;
    }
    setError(null);
    setStep("questions");
  };

  const handleAnswerChange = (value: string) => {
    if (!currentSituation) return;
    setError(null);
    setAnswers((prev) => ({
      ...prev,
      [currentSituation.key]: value,
    }));
  };

  const handleBack = () => {
    setError(null);
    if (questionIndex === 0) {
      setStep("welcome");
    } else {
      setQuestionIndex((prev) => prev - 1);
    }
  };

  const handleNextOrSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer.trim() || currentAnswer.trim().length < 4) {
      setError("Décris brièvement ta réaction spontanée (quelques mots suffisent).");
      return;
    }
    setError(null);

    if (questionIndex < SITUATIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      return;
    }

    // Étape 4 terminée -> appel API Gemini
    setStep("analyzing");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pseudo: pseudo.trim(),
          answers,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Erreur lors de l'analyse.");
      }

      setAnalysis(data.analysis);
      setSavedToDatabase(Boolean(data.savedToDatabase));
      setStep("result");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant l'analyse.";
      setError(message);
      setStep("questions");
    }
  };

  const handleRestart = () => {
    setPseudo("");
    setAnswers(INITIAL_ANSWERS);
    setQuestionIndex(0);
    setAnalysis(null);
    setSavedToDatabase(false);
    setError(null);
    setStep("welcome");
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#0B0F19] px-4 py-6 flex flex-col justify-center">
      {/* Lueur d'ambiance discrète */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-amber-500/10 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.section
              key="welcome"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-white/10 bg-slate-900/75 backdrop-blur-xl p-6 shadow-2xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/25 px-3 py-1 text-xs font-semibold text-amber-300 mb-5">
                <Flame className="w-3.5 h-3.5" />
                <span>Atelier Interactif</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight mb-3">
                Gestion du stress :{" "}
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-emerald-400 bg-clip-text text-transparent">
                  Transformer la pression en énergie positive
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                Découvre comment ton caractère réagit instinctivement face à
                l&apos;imprévu et repars avec ton profil psychologique
                personnalisé.
              </p>

              <div className="grid grid-cols-3 gap-2 mb-6">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-center">
                  <Timer className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">2 min</p>
                  <p className="text-[11px] text-slate-400">Rapide</p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-center">
                  <Sparkles className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">4 cas</p>
                  <p className="text-[11px] text-slate-400">Réels</p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-center">
                  <Brain className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">Profil IA</p>
                  <p className="text-[11px] text-slate-400">Sur mesure</p>
                </div>
              </div>

              <form onSubmit={handleStart} className="space-y-4">
                <div>
                  <label
                    htmlFor="pseudo"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Ton Prénom ou Pseudo
                  </label>
                  <input
                    id="pseudo"
                    type="text"
                    value={pseudo}
                    onChange={(e) => {
                      setPseudo(e.target.value);
                      setError(null);
                    }}
                    maxLength={40}
                    autoComplete="given-name"
                    className="w-full min-h-[48px] rounded-2xl bg-slate-950/80 border border-white/15 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/70 focus:border-amber-400 transition"
                  />
                </div>

                {error && (
                  <p className="text-sm text-rose-400 font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition active:scale-[0.98] hover:brightness-105 cursor-pointer"
                >
                  <span>Commencer l&apos;expérience</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.section>
          )}

          {step === "questions" && currentSituation && (
            <motion.section
              key={`question-${currentSituation.id}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl p-5 sm:p-6 shadow-2xl"
            >
              {/* Barre de progression & Retour */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 active:scale-[0.98] transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>

                <span className="text-xs font-bold tracking-wider uppercase text-amber-300">
                  {questionIndex + 1} / {SITUATIONS.length}
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mb-5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400"
                  initial={false}
                  animate={{
                    width: `${((questionIndex + 1) / SITUATIONS.length) * 100}%`,
                  }}
                  transition={{ duration: 0.35 }}
                />
              </div>

              {/* Illustration SVG dédiée */}
              <div className="mb-4 rounded-2xl bg-slate-950/60 border border-white/5 p-3">
                <SituationIllustration
                  situationId={currentSituation.id as SituationId}
                />
              </div>

              {/* Titre et énoncé exact */}
              <div className="mb-4 space-y-2">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  {currentSituation.themeLabel}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {currentSituation.title}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
                  {currentSituation.prompt}
                </p>
              </div>

              {/* Formulaire réponse + bouton accessible au-dessus du clavier mobile */}
              <form onSubmit={handleNextOrSubmit} className="space-y-3">
                <textarea
                  rows={4}
                  value={currentAnswer}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  className="w-full rounded-2xl bg-slate-950/85 border border-white/15 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/70 focus:border-amber-400 transition resize-none"
                />

                {error && (
                  <p className="text-sm text-rose-400 font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition active:scale-[0.98] hover:brightness-105 cursor-pointer"
                >
                  {questionIndex < SITUATIONS.length - 1 ? (
                    <>
                      <span>Suivant</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Découvrir mon profil IA</span>
                    </>
                  )}
                </button>
              </form>
            </motion.section>
          )}

          {step === "analyzing" && (
            <motion.section
              key="analyzing"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl p-8 text-center shadow-2xl space-y-6"
            >
              <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-amber-400/30 animate-ping" />
                <div className="absolute inset-2 rounded-full border-2 border-t-amber-400 border-r-emerald-400 border-b-transparent border-l-transparent animate-spin" />
                <Brain className="w-10 h-10 text-amber-300" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-white">
                  Analyse de tes réflexes face à la pression...
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  L&apos;IA croise tes 4 réactions pour révéler ton archétype de
                  caractère, ta super-force et ton déclic énergie positive.
                </p>
              </div>
            </motion.section>
          )}

          {step === "result" && analysis && (
            <ResultStoryCard
              key="result"
              pseudo={pseudo.trim()}
              analysis={analysis}
              savedToDatabase={savedToDatabase}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
