import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { GeminiStressAnalysis, StressAnswers } from "@/types/stress";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODELS = [
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3.5-lightning:free",
  "google/gemma-4-31b-it:free",
  "openrouter/free",
] as const;

const SYSTEM_PROMPT = `Tu es un psychologue du travail et coach expert en gestion du stress, intelligence émotionnelle et performance sous pression.
Tu analyses les réactions spontanées d'un participant d'atelier à 4 mises en situation réalistes :
1. Erreur de message personnel envoyé dans un grand groupe officiel (rapport au regard social, à l'image et à l'irréversibilité).
2. Attente interminable d'une décision capitale sans aucun levier d'action (rapport à l'impuissance, à l'incertitude et à la patience).
3. Examen décisif avec 10 minutes restantes et un stylo qui fuit partout (rapport à l'urgence, au perfectionnisme et à l'imprévu matériel).
4. Démo technique qui plante en direct devant une salle attentive (rapport à l'échec public, au leadership et au rebond).

Ta mission :
- Analyser en profondeur la COHÉRENCE transversale entre ces 4 réponses (ce qu'elles révèlent du caractère, des mécanismes de défense, du niveau de sang-froid et du mode d'action sous stress).
- Rester bienveillant, lucide, nuancé et valorisant, tout en pointant avec justesse le point de vigilance.
- Rédiger dans un français naturel, fluide et à l'orthographe irréprochable.

Règles strictes de rédaction :
- Adresse-toi TOUJOURS directement au participant avec le tutoiement (« Tu », « Ton », « Ta », « Te »).
- N'utilise JAMAIS la 3e personne (« il », « elle », « le participant ») et ne mentionne JAMAIS le prénom ou pseudo du participant dans les paragraphes d'analyse.
- N'affiche JAMAIS de codes techniques entre parenthèses comme (S1), (S2), (S3) ou (S4) dans le texte.
- Choisis un seul emoji positif et expressif (évite absolument 😓).

Réponds STRICTEMENT avec un objet JSON valide respectant exactement cette structure, sans texte autour :
{
  "archetype": "Nom percutant du profil de caractère (2 à 3 mots, ex: Le Stratège Calme)",
  "emoji": "Un seul emoji positif et expressif",
  "mastery_score": 82,
  "dominant_traits": ["Trait 1", "Trait 2", "Trait 3"],
  "character_analysis": "Analyse psychologique riche et précise en 3 à 4 phrases au tutoiement qui décrypte ton caractère à travers tes 4 réactions (rapport au regard social, à l'attente sans contrôle, à l'imprévu matériel et à la panne en public).",
  "natural_strength": "Ta principale force de caractère face à la pression, au tutoiement (1 à 2 phrases).",
  "blind_spot": "Le piège émotionnel ou comportemental à surveiller, au tutoiement (1 phrase).",
  "positive_energy_action": "Conseil concret et personnalisé en 2 phrases au tutoiement pour transformer cette pression spécifique en énergie positive."
}

Contraintes strictes :
- mastery_score doit être un entier entre 0 et 100 reflétant ta capacité actuelle à canaliser la pression de manière constructive.
- dominant_traits doit contenir exactement 3 traits courts (1 à 2 mots chacun).`;

function cleanJsonResponse(rawText: string): string {
  return rawText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function parseAnalysisJson(rawText: string): Partial<GeminiStressAnalysis> {
  const cleaned = cleanJsonResponse(rawText);
  try {
    return JSON.parse(cleaned);
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Réponse JSON invalide reçue du modèle.");
    }
    return JSON.parse(jsonMatch[0]);
  }
}

function sanitizeAnalysis(raw: Partial<GeminiStressAnalysis>): GeminiStressAnalysis {
  const scoreNum = Number(raw.mastery_score);
  const mastery_score = Number.isFinite(scoreNum)
    ? Math.max(0, Math.min(100, Math.round(scoreNum)))
    : 72;

  const traits = Array.isArray(raw.dominant_traits)
    ? raw.dominant_traits
        .map((t) => String(t).trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  while (traits.length < 3) {
    const defaults = ["Lucidité", "Résilience", "Adaptabilité"];
    traits.push(defaults[traits.length]);
  }

  const rawEmoji = String(raw.emoji || "⚡").trim();
  const emoji = rawEmoji === "😓" || !rawEmoji ? "⚡" : rawEmoji;

  return {
    archetype: String(raw.archetype || "L'Équilibriste Lucide").trim(),
    emoji,
    mastery_score,
    dominant_traits: traits,
    character_analysis: String(
      raw.character_analysis ||
        "Tes réponses montrent une capacité réelle à rester connecté à la situation même lorsque la pression monte."
    ).trim(),
    natural_strength: String(
      raw.natural_strength ||
        "Tu gardes un ancrage rapide qui t'aide à ne pas perdre le fil de tes objectifs."
    ).trim(),
    blind_spot: String(
      raw.blind_spot ||
        "Attention à ne pas laisser la charge mentale accumulée te faire sur-réagir dans les moments d'impuissance."
    ).trim(),
    positive_energy_action: String(
      raw.positive_energy_action ||
        "Transforme ton premier pic d'adrénaline en micro-action immédiate de 10 secondes : respire profondément et nomme à voix haute la prochaine étape concrète."
    ).trim(),
  };
}

function buildLocalFallbackAnalysis(answers: StressAnswers): GeminiStressAnalysis {
  const combined = `${answers.situation1} ${answers.situation2} ${answers.situation3} ${answers.situation4}`.toLowerCase();

  const hasHumorOrCalm =
    /humour|rigol|sourir|calme|respir|relativ|assumer|assume|excuse|pardon/.test(
      combined
    );
  const hasActionOrientation =
    /solution|chang|emprunt|continu|plan|slide|oral|expliqu|demande|refai|vite|adapt/.test(
      combined
    );
  const hasStressOrPanic =
    /paniqu|stress|pleur|bloqu|fig|honte|peur|angoiss|nerv|mal/.test(combined);

  if (hasActionOrientation && hasHumorOrCalm) {
    return {
      archetype: "Le Rebond Agile",
      emoji: "⚡",
      mastery_score: 84,
      dominant_traits: ["Sang-froid", "Pragmatisme", "Autodérision"],
      character_analysis:
        "Tes 4 réactions révèlent un tempérament orienté vers le mouvement : même pris de court devant un groupe ou face à un imprévu matériel, tu cherches vite à reprendre la main. Tu sais désamorcer la gêne sociale sans te laisser paralyser par le regard des autres, tout en gardant le cap sur l'objectif final lors d'une panne technique ou d'une urgence.",
      natural_strength:
        "Ta capacité à transformer un incident en simple péripétie gérable te permet de rassurer instantanément les personnes autour de toi.",
      blind_spot:
        "À force de vouloir tout régler vite, tu risques parfois d'ignorer tes propres signaux de fatigue nerveuse après l'effort.",
      positive_energy_action:
        "Avant de foncer dans l'action, accorde-toi 3 secondes d'expiration lente pour canaliser ton adrénaline. Utilise ensuite ce surplus d'énergie pour formuler une phrase d'ancrage claire à voix haute.",
    };
  }

  if (hasActionOrientation) {
    return {
      archetype: "Le Solutions-First",
      emoji: "🧭",
      mastery_score: 79,
      dominant_traits: ["Efficacité", "Détermination", "Adaptabilité"],
      character_analysis:
        "Face à l'urgence de l'examen comme devant une démo qui plante, ton réflexe premier est de chercher une issue concrète plutôt que de ruminer le problème. Même lorsque l'attente sans contrôle met ta patience à l'épreuve, ton esprit reste mobilisé sur ce qui dépend encore de toi.",
      natural_strength:
        "Tu passes très rapidement de la surprise à l'exécution, ce qui fait de toi un repère fiable quand la situation déraille.",
      blind_spot:
        "Lorsque tu n'as aucun levier d'action, ton besoin de contrôle peut générer une tension intérieure inutile.",
      positive_energy_action:
        "Distingue dès les premières secondes ce que tu contrôles de ce que tu subis. Investis 100 % de ton énergie sur le prochain micro-geste utile et lâche prise sur le reste.",
    };
  }

  if (hasStressOrPanic && !hasHumorOrCalm) {
    return {
      archetype: "Le Sensible Lucide",
      emoji: "🌊",
      mastery_score: 64,
      dominant_traits: ["Empathie", "Exigence", "Authenticité"],
      character_analysis:
        "Tes réponses montrent que tu ressens intensément la pression sociale et l'enjeu des situations importantes. Cette sensibilité témoigne d'un fort engagement et d'une vraie conscience de ce qui compte pour toi, même si l'émotion de départ peut parfois brouiller tes repères sur l'instant.",
      natural_strength:
        "Ton authenticité et ton sens des responsabilités te poussent à donner le meilleur et créent une vraie connexion humaine avec ton entourage.",
      blind_spot:
        "Tu as tendance à anticiper le jugement des autres plus durement qu'il ne l'est réellement dans la salle.",
      positive_energy_action:
        "Dès que tu sens la vague de stress monter, nomme-la mentalement (« c'est juste mon corps qui se prépare ») et ancre tes pieds au sol. Remplace la peur de l'erreur par une question simple : « Quelle est la plus petite action possible maintenant ? ».",
    };
  }

  return {
    archetype: "Le Stratège Posé",
    emoji: "🎯",
    mastery_score: 76,
    dominant_traits: ["Recul", "Lucidité", "Résilience"],
    character_analysis:
      "À travers ces 4 situations, on observe une recherche constante d'équilibre entre émotion et raison. Face au regard collectif, à l'incertitude ou à l'imprévu technique, tu cherches à comprendre la situation avant d'agir pour éviter d'aggraver l'incident.",
    natural_strength:
      "Ton sens de la mesure t'évite les réactions impulsives et te permet de préserver ta crédibilité sous pression.",
    blind_spot:
      "Prendre trop de temps pour analyser sur le moment peut parfois te faire perdre de précieuses secondes dans les situations d'urgence.",
    positive_energy_action:
      "Fais confiance à ton premier instinct constructif : fixe-toi une règle des 5 secondes pour passer de l'observation à la parole ou à l'action. Ton calme naturel deviendra alors un véritable moteur de leadership.",
  };
}

async function callOpenRouterModel(
  model: string,
  apiKey: string,
  userPrompt: string
): Promise<Partial<GeminiStressAnalysis>> {
  const payload = {
    model,
    temperature: 0.6,
    max_tokens: 450,
    reasoning: { effort: "none" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
  };

  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    signal: AbortSignal.timeout(6000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://atelier-stress.vercel.app",
      "X-Title": "Atelier Gestion du Stress",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(
      `OpenRouter ${model} HTTP ${response.status}: ${errorBody.slice(0, 200)}`
    );
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (typeof content !== "string" || !content.trim()) {
    throw new Error(`Réponse vide du modèle ${model}`);
  }

  return parseAnalysisJson(content);
}

async function saveResponseToSupabase(
  pseudo: string,
  answers: StressAnswers,
  analysis: GeminiStressAnalysis
): Promise<{ id: string | null; savedToDatabase: boolean }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return { id: null, savedToDatabase: false };
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data: inserted, error: insertError } = await supabase
      .from("responses")
      .insert({
        pseudo,
        answers,
        archetype: analysis.archetype,
        emoji: analysis.emoji,
        mastery_score: analysis.mastery_score,
        dominant_traits: analysis.dominant_traits,
        character_analysis: analysis.character_analysis,
        natural_strength: analysis.natural_strength,
        blind_spot: analysis.blind_spot,
        positive_energy_action: analysis.positive_energy_action,
      })
      .select("id")
      .single();

    if (!insertError && inserted?.id) {
      return { id: inserted.id, savedToDatabase: true };
    }
    if (insertError) {
      console.error("Erreur insertion Supabase:", insertError);
    }
  } catch (err) {
    console.error("Exception insertion Supabase:", err);
  }

  return { id: null, savedToDatabase: false };
}

export async function POST(req: NextRequest) {
  let pseudo = "Participant";
  let cleanAnswers: StressAnswers = {
    situation1: "",
    situation2: "",
    situation3: "",
    situation4: "",
  };

  try {
    const body = await req.json();
    pseudo = typeof body?.pseudo === "string" ? body.pseudo.trim() : "";
    const answers = body?.answers as Partial<StressAnswers> | undefined;

    if (!pseudo || pseudo.length > 60) {
      return NextResponse.json(
        {
          error:
            "Merci d'indiquer un prénom ou pseudo valide (1 à 60 caractères).",
        },
        { status: 400 }
      );
    }

    if (
      !answers?.situation1?.trim() ||
      !answers?.situation2?.trim() ||
      !answers?.situation3?.trim() ||
      !answers?.situation4?.trim()
    ) {
      return NextResponse.json(
        { error: "Toutes les 4 situations doivent être renseignées." },
        { status: 400 }
      );
    }

    cleanAnswers = {
      situation1: answers.situation1.trim(),
      situation2: answers.situation2.trim(),
      situation3: answers.situation3.trim(),
      situation4: answers.situation4.trim(),
    };

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error("OPENROUTER_API_KEY non définie");
    }

    const userPrompt = `Voici les 4 réactions du participant à analyser (adresse-toi directement à lui au tutoiement, sans citer son prénom) :

1. Message personnel envoyé par erreur dans un grand groupe officiel :
"${cleanAnswers.situation1}"

2. Attente interminable d'une réponse capitale sans pouvoir agir :
"${cleanAnswers.situation2}"

3. 10 minutes avant la fin d'un examen décisif, stylo qui fuit partout :
"${cleanAnswers.situation3}"

4. Démo qui tombe en panne en pleine réunion importante :
"${cleanAnswers.situation4}"

Produis l'analyse psychologique complète au format JSON strict.`;

    let parsed: Partial<GeminiStressAnalysis> | null = null;
    let lastError: unknown = null;

    for (const model of OPENROUTER_MODELS) {
      try {
        parsed = await callOpenRouterModel(model, apiKey, userPrompt);
        break;
      } catch (err) {
        lastError = err;
        console.warn(`Échec modèle OpenRouter (${model}), bascule...`, err);
      }
    }

    if (!parsed) {
      throw lastError || new Error("Tous les modèles OpenRouter ont échoué.");
    }

    const analysis = sanitizeAnalysis(parsed);
    const { id, savedToDatabase } = await saveResponseToSupabase(
      pseudo,
      cleanAnswers,
      analysis
    );

    return NextResponse.json({
      analysis,
      savedToDatabase,
      id,
    });
  } catch (error) {
    console.error("Bascule sur le filet de sécurité local /api/analyze:", error);

    const fallbackAnalysis = buildLocalFallbackAnalysis(cleanAnswers);
    const { id, savedToDatabase } = await saveResponseToSupabase(
      pseudo,
      cleanAnswers,
      fallbackAnalysis
    );

    return NextResponse.json({
      analysis: fallbackAnalysis,
      savedToDatabase,
      id,
      fallbackUsed: true,
    });
  }
}
