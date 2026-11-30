import { SituationDefinition } from "@/types/stress";

export const SITUATIONS: SituationDefinition[] = [
  {
    id: 1,
    key: "situation1",
    badge: "Situation 1 / 4",
    title: "L'erreur de message irréversible",
    themeLabel: "Regard social & exposition",
    prompt:
      "Tu envoies par erreur un message personnel (texte ou vocal) dans un grand groupe officiel (famille, travail ou classe). Tout le monde peut le voir et il est trop tard pour le supprimer. Quelle est ta première réaction ?",
  },
  {
    id: 2,
    key: "situation2",
    badge: "Situation 2 / 4",
    title: "L'attente interminable sans contrôle",
    themeLabel: "Impuissance & incertitude",
    prompt:
      "Tu attends une réponse très importante (résultat, décision, nouvelle capitale) qui a plusieurs heures de retard. Tu ne peux rien faire pour accélérer les choses et le stress monte. Comment gères-tu cette attente ?",
  },
  {
    id: 3,
    key: "situation3",
    badge: "Situation 3 / 4",
    title: "L'examen décisif et le stylo qui fuit",
    themeLabel: "Urgence & imprévu matériel",
    prompt:
      "Il ne reste que 10 minutes avant la fin d'un examen décisif. Tu n'as pas fini le dernier exercice et soudain ton stylo fuit partout, rendant ta copie illisible. Que fais-tu sur le moment ?",
  },
  {
    id: 4,
    key: "situation4",
    badge: "Situation 4 / 4",
    title: "La démo qui crash en pleine réunion",
    themeLabel: "Panne en public & leadership",
    prompt:
      "Tu présentes un projet lors d'une réunion professionnelle très importante. Tout se passe bien jusqu'au moment où ta démo tombe en panne devant tout le monde. Tous les regards sont braqués sur toi : comment réagis-tu pour reprendre le contrôle ?",
  },
];
