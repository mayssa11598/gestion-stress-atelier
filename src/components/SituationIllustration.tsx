"use client";

import React from "react";
import { SituationId } from "@/types/stress";

interface SituationIllustrationProps {
  situationId: SituationId;
  className?: string;
}

export function SituationIllustration({
  situationId,
  className = "",
}: SituationIllustrationProps) {
  return (
    <div
      className={`w-full max-w-[260px] mx-auto select-none ${className}`}
      aria-hidden="true"
    >
      {situationId === 1 && <IllustrationMessageError />}
      {situationId === 2 && <IllustrationEndlessWait />}
      {situationId === 3 && <IllustrationExamInk />}
      {situationId === 4 && <IllustrationDemoCrash />}
    </div>
  );
}

function IllustrationMessageError() {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-[0_12px_24px_rgba(245,158,11,0.12)]"
    >
      <defs>
        <linearGradient id="s1-bg" x1="20" y1="10" x2="260" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E293B" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0F172A" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="s1-phone" x1="92" y1="18" x2="188" y2="164" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E293B" />
          <stop offset="1" stopColor="#0B0F19" />
        </linearGradient>
        <linearGradient id="s1-bubble" x1="106" y1="74" x2="176" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#EF4444" />
        </linearGradient>
      </defs>

      {/* Aura de fond */}
      <ellipse cx="140" cy="92" rx="108" ry="66" fill="url(#s1-bg)" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="140" cy="90" r="56" fill="#F59E0B" fillOpacity="0.08" />

      {/* Smartphone */}
      <rect x="92" y="16" width="96" height="148" rx="18" fill="url(#s1-phone)" stroke="#475569" strokeWidth="2.5" />
      <rect x="99" y="25" width="82" height="130" rx="12" fill="#0B0F19" />
      {/* Encoche */}
      <rect x="124" y="20" width="32" height="4" rx="2" fill="#334155" />

      {/* En-tête groupe officiel */}
      <rect x="99" y="25" width="82" height="24" rx="6" fill="#1E293B" />
      <circle cx="111" cy="37" r="6" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.2" />
      <rect x="121" y="32" width="44" height="4" rx="2" fill="#E2E8F0" />
      <rect x="121" y="39" width="28" height="3" rx="1.5" fill="#94A3B8" />

      {/* Message précédent neutre */}
      <rect x="105" y="55" width="48" height="12" rx="6" fill="#1E293B" />
      <rect x="111" y="59" width="32" height="3.5" rx="1.75" fill="#64748B" />

      {/* Bulle vocale envoyée par erreur */}
      <rect x="108" y="73" width="67" height="32" rx="10" fill="url(#s1-bubble)" />
      {/* Bouton play + onde sonore */}
      <polygon points="116,84 116,94 124,89" fill="#0B0F19" />
      <rect x="128" y="86" width="3" height="6" rx="1.5" fill="#0B0F19" />
      <rect x="133" y="82" width="3" height="14" rx="1.5" fill="#0B0F19" />
      <rect x="138" y="84" width="3" height="10" rx="1.5" fill="#0B0F19" />
      <rect x="143" y="80" width="3" height="18" rx="1.5" fill="#0B0F19" />
      <rect x="148" y="85" width="3" height="8" rx="1.5" fill="#0B0F19" />
      <rect x="153" y="83" width="3" height="12" rx="1.5" fill="#0B0F19" />
      <rect x="158" y="87" width="3" height="4" rx="1.5" fill="#0B0F19" />
      <text x="163" y="101" fill="#0B0F19" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">✓✓</text>

      {/* Compteur de suppression expiré */}
      <rect x="106" y="112" width="68" height="20" rx="6" fill="#450A0A" stroke="#EF4444" strokeWidth="1.2" />
      <circle cx="116" cy="122" r="5" stroke="#FCA5A5" strokeWidth="1.2" />
      <path d="M116 119.5V122.2L117.8 123.3" stroke="#FCA5A5" strokeWidth="1.2" strokeLinecap="round" />
      <text x="125" y="124.5" fill="#FECACA" fontSize="7" fontWeight="700" fontFamily="sans-serif">EXPIRÉ 00:00</text>

      {/* Icônes de notification qui explosent */}
      <g>
        {/* Bulle rouge gauche */}
        <circle cx="62" cy="54" r="14" fill="#EF4444" fillOpacity="0.18" stroke="#EF4444" strokeWidth="1.5" />
        <text x="62" y="59" textAnchor="middle" fill="#FCA5A5" fontSize="14" fontWeight="800" fontFamily="sans-serif">!</text>
        {/* Lignes d'explosion */}
        <path d="M77 62L86 67" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M76 46L85 43" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <g>
        {/* Badge +48 vues droite haut */}
        <rect x="196" y="34" width="42" height="22" rx="11" fill="#F59E0B" />
        <text x="217" y="48.5" textAnchor="middle" fill="#0B0F19" fontSize="10" fontWeight="800" fontFamily="sans-serif">48 👁</text>
        <path d="M192 52L185 56" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g>
        {/* Cloche notification droite bas */}
        <circle cx="218" cy="108" r="15" fill="#F59E0B" fillOpacity="0.16" stroke="#F59E0B" strokeWidth="1.5" />
        <path d="M218 99C214.7 99 212 101.7 212 105V109L210 111.5H226L224 109V105C224 101.7 221.3 99 218 99Z" fill="#FBBF24" />
        <circle cx="218" cy="114" r="2" fill="#FBBF24" />
        <path d="M192 104L200 106" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <g>
        {/* Symbole @ gauche bas */}
        <circle cx="64" cy="118" r="12" fill="#38BDF8" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="1.4" />
        <text x="64" y="122" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="700" fontFamily="sans-serif">@</text>
      </g>
    </svg>
  );
}

function IllustrationEndlessWait() {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-[0_12px_24px_rgba(245,158,11,0.12)]"
    >
      <defs>
        <linearGradient id="s2-sand" x1="140" y1="38" x2="140" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="s2-bar" x1="65" y1="142" x2="215" y2="142" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#FB923C" />
        </linearGradient>
      </defs>

      {/* Ondes de tension concentriques */}
      <circle cx="140" cy="74" r="64" stroke="#F59E0B" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="140" cy="74" r="50" stroke="#F59E0B" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="140" cy="74" r="36" fill="#F59E0B" fillOpacity="0.08" />

      {/* Ondes de tension latérales */}
      <path d="M54 58C46 67 46 81 54 90" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M44 50C33 63 33 85 44 98" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.35" />
      <path d="M226 58C234 67 234 81 226 90" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M236 50C247 63 247 85 236 98" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.35" />

      {/* Sablier lumineux */}
      <rect x="112" y="26" width="56" height="6" rx="3" fill="#94A3B8" />
      <rect x="112" y="116" width="56" height="6" rx="3" fill="#94A3B8" />
      <path
        d="M118 32H162V48C162 60 146 68 144 74C146 80 162 88 162 100V116H118V100C118 88 134 80 136 74C134 68 118 60 118 48V32Z"
        fill="#0F172A"
        stroke="#E2E8F0"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Sable haut */}
      <path d="M124 44H156C155 54 144 62 140 67C136 62 125 54 124 44Z" fill="url(#s2-sand)" fillOpacity="0.85" />
      {/* Filet de sable */}
      <line x1="140" y1="68" x2="140" y2="96" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3 3" />
      {/* Sable bas */}
      <path d="M122 114C124 102 134 95 140 95C146 95 156 102 158 114H122Z" fill="url(#s2-sand)" />

      {/* Barre de chargement bloquée à 99% */}
      <rect x="58" y="134" width="164" height="24" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
      <rect x="62" y="138" width="144" height="16" rx="8" fill="url(#s2-bar)" />
      {/* Partie manquante 1% */}
      <rect x="208" y="138" width="10" height="16" rx="4" fill="#0F172A" />
      <text x="134" y="149.5" textAnchor="middle" fill="#0B0F19" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
        CHARGEMENT... 99%
      </text>
    </svg>
  );
}

function IllustrationExamInk() {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-[0_12px_24px_rgba(56,189,248,0.12)]"
    >
      <defs>
        <linearGradient id="s3-paper" x1="70" y1="22" x2="202" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FAFC" />
          <stop offset="1" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="s3-ink" x1="104" y1="78" x2="174" y2="146" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Fond subtil */}
      <ellipse cx="140" cy="96" rx="108" ry="64" fill="#1E293B" fillOpacity="0.45" />

      {/* Feuille d'examen */}
      <rect x="72" y="24" width="124" height="142" rx="8" fill="url(#s3-paper)" />
      {/* En-tête copie */}
      <rect x="84" y="36" width="52" height="5" rx="2.5" fill="#64748B" />
      <rect x="84" y="46" width="34" height="4" rx="2" fill="#94A3B8" />
      {/* Lignes d'écriture */}
      <line x1="84" y1="64" x2="184" y2="64" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="76" x2="176" y2="76" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="88" x2="164" y2="88" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="100" x2="178" y2="100" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="112" x2="152" y2="112" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="124" x2="172" y2="124" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="136" x2="140" y2="136" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

      {/* Grosse tache d'encre qui se répand */}
      <path
        d="M124 88C136 80 152 84 156 95C166 96 172 106 164 116C172 126 161 138 148 134C142 144 126 144 120 133C109 134 103 122 111 112C105 101 114 91 124 88Z"
        fill="url(#s3-ink)"
        fillOpacity="0.94"
      />
      {/* Éclaboussures d'encre */}
      <circle cx="101" cy="96" r="3.5" fill="#1E3A8A" />
      <circle cx="174" cy="92" r="3" fill="#1E3A8A" />
      <circle cx="168" cy="140" r="4" fill="#0F172A" />
      <circle cx="107" cy="141" r="2.5" fill="#1E3A8A" />

      {/* Stylo plume incliné */}
      <g transform="rotate(-32 182 88)">
        <rect x="172" y="34" width="14" height="68" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
        <polygon points="172,102 186,102 179,118" fill="#FBBF24" />
        <line x1="179" y1="102" x2="179" y2="114" stroke="#0B0F19" strokeWidth="1.2" />
        <circle cx="179" cy="121" r="3" fill="#1D4ED8" />
      </g>

      {/* Chronomètre affichant 10:00 */}
      <rect x="148" y="14" width="76" height="30" rx="15" fill="#450A0A" stroke="#EF4444" strokeWidth="2" />
      <circle cx="164" cy="29" r="6" stroke="#FCA5A5" strokeWidth="1.5" />
      <path d="M164 26V29L166.5 30.5" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" />
      <text x="195" y="33" textAnchor="middle" fill="#FEE2E2" fontSize="11" fontWeight="800" fontFamily="monospace">
        10:00
      </text>
    </svg>
  );
}

function IllustrationDemoCrash() {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto drop-shadow-[0_12px_24px_rgba(239,68,68,0.16)]"
    >
      <defs>
        <linearGradient id="s4-screen" x1="42" y1="18" x2="238" y2="128" gradientUnits="userSpaceOnUse">
          <stop stopColor="#450A0A" />
          <stop offset="1" stopColor="#1F080E" />
        </linearGradient>
      </defs>

      {/* Écran de présentation / projecteur */}
      <rect x="38" y="18" width="204" height="112" rx="12" fill="url(#s4-screen)" stroke="#EF4444" strokeWidth="2.2" />
      {/* Barre fenêtre */}
      <rect x="38" y="18" width="204" height="20" rx="10" fill="#7F1D1D" fillOpacity="0.55" />
      <circle cx="52" cy="28" r="3" fill="#FCA5A5" />
      <circle cx="62" cy="28" r="3" fill="#FBBF24" />
      <circle cx="72" cy="28" r="3" fill="#34D399" fillOpacity="0.4" />

      {/* Icône alerte erreur système */}
      <polygon points="140,46 164,88 116,88" fill="#EF4444" fillOpacity="0.22" stroke="#F87171" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="140" y1="60" x2="140" y2="74" stroke="#FECACA" strokeWidth="3" strokeLinecap="round" />
      <circle cx="140" cy="81" r="2" fill="#FECACA" />

      {/* Texte Crash */}
      <text x="140" y="106" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="800" fontFamily="monospace">
        SYSTEM ERROR • CRASH
      </text>
      <rect x="92" y="114" width="96" height="4" rx="2" fill="#EF4444" fillOpacity="0.45" />

      {/* Pied du projecteur */}
      <line x1="140" y1="130" x2="140" y2="142" stroke="#475569" strokeWidth="4" />

      {/* Silhouettes de la salle de réunion au premier plan */}
      <g fill="#1E293B" stroke="#334155" strokeWidth="1.5">
        <circle cx="62" cy="144" r="10" />
        <path d="M44 170C44 159 52 154 62 154C72 154 80 159 80 170" />

        <circle cx="114" cy="148" r="10" />
        <path d="M96 174C96 163 104 158 114 158C124 158 132 163 132 174" />

        <circle cx="166" cy="148" r="10" />
        <path d="M148 174C148 163 156 158 166 158C176 158 184 163 184 174" />

        <circle cx="218" cy="144" r="10" />
        <path d="M200 170C200 159 208 154 218 154C228 154 236 159 236 170" />
      </g>
    </svg>
  );
}
