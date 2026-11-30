"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Users,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Zap,
  X,
  Filter,
  Trash2,
  Lock,
  Radio,
} from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { SITUATIONS } from "@/lib/situations";
import { ParticipantResponse } from "@/types/stress";

const RESET_PIN = "1234";

export default function ScreenPage() {
  const [responses, setResponses] = useState<ParticipantResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArchetype, setSelectedArchetype] = useState<string>("ALL");
  const [selectedParticipant, setSelectedParticipant] =
    useState<ParticipantResponse | null>(null);
  const [rootUrl, setRootUrl] = useState<string>("");
  const [realtimeStatus, setRealtimeStatus] = useState<
    "connecting" | "live" | "offline"
  >("connecting");

  // Modal PIN réinitialisation
  const [showResetModal, setShowResetModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);

  const supabaseConfigured = isSupabaseConfigured();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRootUrl(`${window.location.origin}/`);
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoading(false);
      setRealtimeStatus("offline");
      return;
    }

    let isMounted = true;

    const fetchInitial = async () => {
      const { data, error } = await supabase
        .from("responses")
        .select("*")
        .order("created_at", { ascending: false });

      if (!isMounted) return;
      if (!error && data) {
        setResponses(data as ParticipantResponse[]);
      }
      setLoading(false);
    };

    fetchInitial();

    const channel = supabase
      .channel("workshop-responses-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "responses" },
        (payload) => {
          const newItem = payload.new as ParticipantResponse;
          setResponses((prev) => {
            if (prev.some((item) => item.id === newItem.id)) return prev;
            return [newItem, ...prev];
          });
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "responses" },
        (payload) => {
          const oldId = (payload.old as { id?: string })?.id;
          if (oldId) {
            setResponses((prev) => prev.filter((item) => item.id !== oldId));
          } else {
            setResponses([]);
          }
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          setRealtimeStatus("live");
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          setRealtimeStatus("offline");
        }
      });

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const archetypes = useMemo(() => {
    const unique = new Set<string>();
    responses.forEach((r) => {
      if (r.archetype) unique.add(r.archetype);
    });
    return Array.from(unique);
  }, [responses]);

  const filteredResponses = useMemo(() => {
    if (selectedArchetype === "ALL") return responses;
    return responses.filter((r) => r.archetype === selectedArchetype);
  }, [responses, selectedArchetype]);

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() !== RESET_PIN) {
      setPinError("Code PIN incorrect.");
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setResponses([]);
      setShowResetModal(false);
      setPinInput("");
      setPinError(null);
      return;
    }

    setResetting(true);
    setPinError(null);
    const { error } = await supabase
      .from("responses")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000");

    setResetting(false);
    if (error) {
      setPinError("Erreur lors de la réinitialisation Supabase.");
      return;
    }

    setResponses([]);
    setSelectedArchetype("ALL");
    setSelectedParticipant(null);
    setShowResetModal(false);
    setPinInput("");
  };

  return (
    <main className="min-h-[100dvh] w-full overflow-x-hidden bg-[#0B0F19] text-slate-100 px-4 py-6 md:px-8 lg:px-10">
      {/* En-tête Projecteur */}
      <header className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-slate-900/75 backdrop-blur-xl p-5 md:p-7 mb-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                Mur Live Atelier
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${
                  realtimeStatus === "live"
                    ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                    : "bg-slate-800 border-white/10 text-slate-400"
                }`}
              >
                <Radio
                  className={`w-3.5 h-3.5 ${
                    realtimeStatus === "live" ? "animate-pulse" : ""
                  }`}
                />
                {realtimeStatus === "live"
                  ? "Temps réel actif"
                  : supabaseConfigured
                    ? "Connexion..."
                    : "Mode hors-ligne (.env manquant)"}
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Gestion du stress :{" "}
              <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-emerald-400 bg-clip-text text-transparent">
                Transformer la pression en énergie positive
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-300 max-w-2xl">
              Scannez le QR code avec votre smartphone pour répondre aux 4
              mises en situation. Votre profil de caractère s&apos;affichera
              instantanément ici.
            </p>
          </div>

          {/* Compteur + QR Code */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 self-start lg:self-auto">
            <div className="rounded-2xl bg-slate-950/80 border border-white/10 px-5 py-4 text-center min-w-[130px]">
              <div className="flex items-center justify-center gap-2 text-amber-400 mb-1">
                <Users className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Participants
                </span>
              </div>
              <p className="text-3xl md:text-4xl font-extrabold text-white tabular-nums">
                {responses.length}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg">
              {rootUrl ? (
                <QRCodeSVG
                  value={rootUrl}
                  size={96}
                  bgColor="#FFFFFF"
                  fgColor="#0B0F19"
                  level="M"
                />
              ) : (
                <div className="w-24 h-24 bg-slate-200 animate-pulse rounded-lg" />
              )}
              <div className="hidden sm:block pr-1 text-slate-900">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                  Participer
                </p>
                <p className="text-sm font-bold leading-tight mt-0.5">
                  Scannez-moi
                </p>
                <p className="text-[11px] text-slate-500 mt-1 max-w-[120px] truncate">
                  {rootUrl || "/"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'outils discrète : Filtre par archétype & Reset PIN */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Filtrer :
            </span>
            <button
              type="button"
              onClick={() => setSelectedArchetype("ALL")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                selectedArchetype === "ALL"
                  ? "bg-amber-500 text-slate-950"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Tous ({responses.length})
            </button>
            {archetypes.map((arch) => (
              <button
                key={arch}
                type="button"
                onClick={() => setSelectedArchetype(arch)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  selectedArchetype === arch
                    ? "bg-amber-500 text-slate-950"
                    : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {arch}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setPinInput("");
              setPinError(null);
              setShowResetModal(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Réinitialiser la session</span>
          </button>
        </div>
      </header>

      {/* Grille des Participants */}
      <section className="max-w-7xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 rounded-3xl border border-white/10 bg-slate-900/50 animate-pulse"
              />
            ))}
          </div>
        ) : filteredResponses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-slate-900/40 p-12 text-center">
            <p className="text-lg font-semibold text-slate-200 mb-2">
              En attente des premiers participants...
            </p>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Dès qu&apos;un participant termine ses 4 situations sur son
              téléphone, sa carte d&apos;analyse IA apparaît ici en direct.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            <AnimatePresence>
              {filteredResponses.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setSelectedParticipant(item)}
                  className="group cursor-pointer rounded-3xl border border-white/10 bg-slate-900/75 hover:bg-slate-900/95 hover:border-amber-400/40 backdrop-blur-xl p-5 md:p-6 shadow-xl transition flex flex-col justify-between gap-4"
                >
                  <div>
                    {/* En-tête carte */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 shrink-0 rounded-2xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-2xl">
                          {item.emoji}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 truncate">
                            {item.pseudo}
                          </p>
                          <h2 className="text-lg md:text-xl font-extrabold text-white leading-snug group-hover:text-amber-300 transition truncate">
                            {item.archetype}
                          </h2>
                        </div>
                      </div>

                      <div className="shrink-0 rounded-2xl bg-slate-950/90 border border-white/10 px-3 py-1.5 text-center">
                        <span className="text-lg font-extrabold text-emerald-400 tabular-nums">
                          {item.mastery_score}
                        </span>
                        <span className="text-[11px] text-slate-400">/100</span>
                      </div>
                    </div>

                    {/* 3 Traits dominants */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.dominant_traits?.map((trait, idx) => (
                        <span
                          key={`${item.id}-${trait}-${idx}`}
                          className="rounded-full bg-amber-500/10 border border-amber-400/25 px-2.5 py-0.5 text-xs font-semibold text-amber-200"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>

                    {/* Résumé analyse */}
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {item.character_analysis}
                    </p>
                  </div>

                  {/* Déclic énergie positive */}
                  <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/20 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Déclic Énergie Positive</span>
                    </div>
                    <p className="text-xs md:text-sm text-emerald-50/90 leading-relaxed line-clamp-2">
                      {item.positive_energy_action}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* Modal Vue Détaillée Participant */}
      <AnimatePresence>
        {selectedParticipant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedParticipant(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/15 bg-slate-900 p-6 md:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center text-4xl">
                    {selectedParticipant.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-400">
                      Participant : {selectedParticipant.pseudo} • Score{" "}
                      {selectedParticipant.mastery_score}/100
                    </p>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                      {selectedParticipant.archetype}
                    </h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedParticipant.dominant_traits?.map((t, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-0.5 text-xs font-semibold text-amber-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedParticipant(null)}
                  className="rounded-xl p-2 text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                  aria-label="Fermer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Analyse IA Complète */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Analyse psychologique détaillée
                  </h3>
                  <p className="text-base leading-relaxed text-slate-200">
                    {selectedParticipant.character_analysis}
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/25 p-4">
                  <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm mb-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Super-Force naturelle</span>
                  </div>
                  <p className="text-sm md:text-base text-emerald-50/90 leading-relaxed">
                    {selectedParticipant.natural_strength}
                  </p>
                </div>

                <div className="rounded-2xl bg-rose-500/[0.08] border border-rose-500/25 p-4">
                  <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm mb-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Point de vigilance</span>
                  </div>
                  <p className="text-sm md:text-base text-rose-50/90 leading-relaxed">
                    {selectedParticipant.blind_spot}
                  </p>
                </div>

                <div className="md:col-span-2 rounded-2xl bg-gradient-to-r from-amber-500/15 to-emerald-500/10 border border-amber-400/30 p-4">
                  <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm mb-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Le Déclic Énergie Positive</span>
                  </div>
                  <p className="text-sm md:text-base text-amber-50 leading-relaxed">
                    {selectedParticipant.positive_energy_action}
                  </p>
                </div>
              </div>

              {/* 4 Réponses aux situations */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Ses 4 réactions aux mises en situation
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SITUATIONS.map((sit) => (
                    <div
                      key={sit.id}
                      className="rounded-2xl bg-slate-950/70 border border-white/10 p-4 space-y-1.5"
                    >
                      <p className="text-xs font-bold text-amber-400">
                        {sit.badge} — {sit.title}
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        &ldquo;{selectedParticipant.answers?.[sit.key] || "—"}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal PIN Réinitialisation */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResetModal(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-300 font-bold">
                  <Lock className="w-4 h-4" />
                  <span>Réinitialiser la session</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-300">
                Entre le code PIN animateur (<code className="text-amber-300">1234</code>) pour effacer toutes les cartes de la session en cours.
              </p>

              <form onSubmit={handleConfirmReset} className="space-y-3">
                <input
                  type="password"
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(null);
                  }}
                  placeholder="Code PIN"
                  maxLength={8}
                  autoFocus
                  className="w-full min-h-[48px] rounded-2xl bg-slate-950 border border-white/15 px-4 py-2 text-base text-white focus:outline-none focus:ring-2 focus:ring-rose-400"
                />

                {pinError && (
                  <p className="text-sm text-rose-400 font-medium">
                    {pinError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={resetting}
                  className="w-full min-h-[48px] rounded-2xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-base transition active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                >
                  {resetting ? "Suppression..." : "Confirmer la réinitialisation"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
