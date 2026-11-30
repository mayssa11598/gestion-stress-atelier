export interface StressAnswers {
  situation1: string;
  situation2: string;
  situation3: string;
  situation4: string;
}

export interface GeminiStressAnalysis {
  archetype: string;
  emoji: string;
  mastery_score: number;
  dominant_traits: [string, string, string] | string[];
  character_analysis: string;
  natural_strength: string;
  blind_spot: string;
  positive_energy_action: string;
}

export interface ParticipantResponse extends GeminiStressAnalysis {
  id: string;
  pseudo: string;
  answers: StressAnswers;
  created_at: string;
}

export type SituationId = 1 | 2 | 3 | 4;

export interface SituationDefinition {
  id: SituationId;
  key: keyof StressAnswers;
  badge: string;
  title: string;
  prompt: string;
  themeLabel: string;
}
