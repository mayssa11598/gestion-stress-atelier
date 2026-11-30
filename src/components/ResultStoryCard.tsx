"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Zap,
  Share2,
  Check,
  RotateCcw,
} from "lucide-react";
import { GeminiStressAnalysis } from "@/types/stress";

interface ResultStoryCardProps {
  pseudo: string;
  analysis: GeminiStressAnalysis;
  savedToDatabase: boolean;
  onRestart: () => void;
}

export function ResultStoryCard({
  pseudo,
  analysis,
  savedToDatabase,
  onRestart,
}: ResultStoryCardProps) {
  const [copied, setCopied] = useState(false);

  const shareSummary = async () => {
    const summaryText = [
      `${analysis.emoji} Profil de ${pseudo} : ${analysis.archetype}`,
      `Score de maîtrise du stress : ${analysis.mastery_score}/100`,
      `Traits dominants : ${analysis.dominant_traits.join(" • ")}`,
      "",
      `🧠 Analyse : ${analysis.character_analysis}`,
      `💪 Super-force : ${analysis.natural_strength}`,
      `⚡ Déclic énergie positive : ${analysis.positive_energy_action}`,
    ].join("\n");

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Mon profil stress : ${analysis.archetype}`,
          text: summaryText,
        });
        return;
      } catch {
        // Fallback vers la copie presse-papier si l'utilisateur annule ou si non supporté
      }
    }

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const scoreColor =
    analysis.mastery_score >= 75
      ? "from-emerald-400 to-teal-400"
      : analysis.mastery_score >= 50
        ? "from-amber-400 to-orange-400"
        : "from-orange-500 to-rose-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="w-full max-w-md mx-auto pb-10 space-y-4"
    >
      {/* Carte Story Principale */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl p-5 sm:p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
        {/* Halo décoratif */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-emerald-500/10 blur-3xl" />

        {/* En-tête Story */}
        <div className="relative flex items-center justify-between gap-2 text-xs font-medium text-slate-400 mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Profil de {pseudo}
          </span>
          {savedToDatabase && (
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Affiché en salle
            </span>
          )}
        </div>

        {/* Emoji & Archétype */}
        <div className="relative text-center space-y-2 mb-6">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.12, type: "spring", stiffness: 220 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 text-5xl shadow-inner mb-1"
          >
            {analysis.emoji}
          </motion.div>
          <p className="text-xs uppercase tracking-[0.18em] text-amber-400 font-semibold">
            Ton Archétype sous Pression
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {analysis.archetype}
          </h2>
        </div>

        {/* Score de Maîtrise */}
        <div className="relative rounded-2xl bg-slate-950/70 border border-white/10 p-4 mb-5">
          <div className="flex items-end justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">
              Maîtrise du stress
            </span>
            <span className="text-2xl font-extrabold text-white tabular-nums">
              {analysis.mastery_score}
              <span className="text-sm font-medium text-slate-400">/100</span>
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${analysis.mastery_score}%` }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className={`h-full rounded-full bg-gradient-to-r ${scoreColor}`}
            />
          </div>

          {/* 3 Traits Dominants */}
          <div className="flex flex-wrap gap-2 mt-4">
            {analysis.dominant_traits.map((trait, idx) => (
              <span
                key={`${trait}-${idx}`}
                className="inline-flex items-center rounded-full bg-amber-500/10 border border-amber-400/25 px-3 py-1 text-xs font-semibold text-amber-200"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Analyse psychologique détaillée */}
        <div className="relative space-y-4">
          <section className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Décryptage de ton caractère
            </h3>
            <p className="text-[15px] leading-relaxed text-slate-200">
              {analysis.character_analysis}
            </p>
          </section>

          {/* Super-force naturelle */}
          <section className="rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/25 p-4">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm mb-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Ta Super-Force naturelle</span>
            </div>
            <p className="text-[15px] leading-relaxed text-emerald-50/90">
              {analysis.natural_strength}
            </p>
          </section>

          {/* Point de vigilance */}
          <section className="rounded-2xl bg-rose-500/[0.07] border border-rose-500/25 p-4">
            <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm mb-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Ton Point de Vigilance</span>
            </div>
            <p className="text-[15px] leading-relaxed text-rose-50/90">
              {analysis.blind_spot}
            </p>
          </section>

          {/* Déclic Énergie Positive */}
          <section className="rounded-2xl bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-emerald-500/10 border border-amber-400/30 p-4">
            <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm mb-1.5">
              <Zap className="w-4 h-4 shrink-0" />
              <span>Le Déclic Énergie Positive</span>
            </div>
            <p className="text-[15px] leading-relaxed text-amber-50">
              {analysis.positive_energy_action}
            </p>
          </section>
        </div>
      </div>

      {/* Actions bas de carte */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={shareSummary}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition active:scale-[0.98] hover:brightness-105 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              <span>Résumé copié ! (Capture d&apos;écran prête)</span>
            </>
          ) : (
            <>
              <Share2 className="w-5 h-5" />
              <span>Partager / Capturer mon profil</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-white/5 border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition active:scale-[0.98] hover:bg-white/10 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Recommencer une analyse</span>
        </button>
      </div>
    </motion.div>
  );
}
