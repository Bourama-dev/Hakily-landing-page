import type { FAQItem } from './faq'

export interface ServicePageData {
  path: string
  seoTitle: string
  seoDescription: string
  service: string
  kicker: string
  title: string
  titleAccent: string
  intro: string
  blocks: { title: string; text?: string; items?: string[] }[]
  faq: FAQItem[]
  cta: string
}

/** Pages dédiées à un besoin précis. Le texte sert à la fois à l'écran, à Google et aux IA. */
export const servicePages: ServicePageData[] = [
  {
    path: '/automatisation-ia',
    seoTitle: 'Agence automatisation IA à Orléans pour TPE et PME | Hakily',
    seoDescription:
      'Hakily, agence IA et automatisation basée à Orléans, automatise les tâches répétitives des TPE et PME : relances de devis et factures, saisie, suivi des demandes.',
    service: 'Automatisation IA pour TPE et PME',
    kicker: 'Automatisation IA · TPE & PME',
    title: 'L’automatisation de tes tâches répétitives,',
    titleAccent: 'par une agence IA d’Orléans',
    intro:
      'Hakily est une agence IA et automatisation basée à Orléans. Elle aide les TPE et PME de tous secteurs à relier leurs outils et à automatiser les tâches qui reviennent chaque semaine. Chaque automatisation est conçue sur mesure, sur devis.',
    blocks: [
      {
        title: 'Ce qu’on peut automatiser dans une petite entreprise',
        items: [
          'Relances de devis restés sans réponse et de factures en retard',
          'Report d’informations d’un outil à l’autre, sans double saisie',
          'Tri et suivi des demandes reçues par e-mail ou par formulaire',
          'Comptes rendus et tableaux de suivi réguliers',
          'Réponse aux appels entrants avec un assistant téléphonique IA',
        ],
      },
      {
        title: 'Comment se passe un projet',
        items: [
          'Un appel découverte de 30 minutes, gratuit, pour repérer la tâche qui te prend le plus de temps',
          'Le périmètre, les outils à connecter et le tarif sont définis avec toi',
          'L’automatisation est construite, puis testée sur tes propres cas',
          'Tu gardes la main : les décisions importantes restent les tiennes',
        ],
      },
      {
        title: 'Automatisation simple ou agent IA ?',
        text: 'Une automatisation suit des règles fixes : si un devis n’a pas de réponse après quelques jours, une relance part. Un agent IA sert quand il faut comprendre un texte ou une demande, par exemple pour trier des messages. Quand une règle simple suffit, on n’ajoute pas d’IA.',
      },
    ],
    faq: [
      {
        question: 'Combien coûte une automatisation pour une TPE ?',
        answer:
          'Le tarif est établi sur devis, selon le processus et les outils à connecter. Des frais récurrents peuvent s’appliquer si l’hébergement, la supervision ou la maintenance le nécessitent.',
      },
      {
        question: 'Est-ce que je dois changer d’outils ?',
        answer: 'Le but est de relier les outils que tu utilises déjà. On vérifie ensemble, avant le devis, ce qui peut être connecté.',
      },
      {
        question: 'Hakily travaille-t-elle seulement à Orléans ?',
        answer: 'Non. L’agence est basée à Orléans et travaille avec des TPE et PME partout en France.',
      },
    ],
    cta: 'Parler de mes tâches répétitives',
  },
  {
    path: '/assistant-telephonique-conciergerie',
    seoTitle: 'Assistant téléphonique IA pour conciergerie | Hakily',
    seoDescription:
      'Un assistant téléphonique IA pour les conciergeries de location courte durée : il répond aux voyageurs et aux propriétaires, trie les urgences et t’envoie un SMS.',
    service: 'Assistant téléphonique IA pour conciergerie',
    kicker: 'Conciergeries · location courte durée',
    title: 'L’assistant téléphonique IA',
    titleAccent: 'pour les conciergeries',
    intro:
      'Un voyageur bloqué devant la porte, un propriétaire qui veut confier son logement, et toi en plein état des lieux. L’assistant téléphonique IA de Hakily répond aux appels de ta conciergerie, comprend la demande et te transmet l’essentiel par SMS.',
    blocks: [
      {
        title: 'Les appels qu’il peut prendre en charge',
        items: [
          'Questions courantes des voyageurs : heure d’arrivée, stationnement, wifi, consignes du logement',
          'Problème sur place : il recueille le logement, le souci et les coordonnées',
          'Demandes de propriétaires : il note le bien, la ville et le moment où rappeler',
          'Urgences : il te transfère l’appel selon les règles que tu as fixées',
        ],
      },
      {
        title: 'Ce que tu reçois après chaque appel',
        text: 'Un SMS récapitulatif avec la demande et les informations recueillies. Tu sais qui rappeler en premier, sans réécouter de messagerie.',
      },
      {
        title: 'Ce qu’il ne fait pas',
        items: [
          'Il ne fait pas de démarchage sortant',
          'Il ne prend pas de décision à ta place',
          'Il ne remplace pas ton logiciel de gestion de locations',
        ],
      },
    ],
    faq: [
      {
        question: 'L’assistant connaît-il chaque logement ?',
        answer: 'Il répond à partir des informations que tu lui fournis à la mise en service : accès, équipements, consignes et questions fréquentes de chaque logement.',
      },
      {
        question: 'Que se passe-t-il si un voyageur est bloqué dehors la nuit ?',
        answer: 'Tu définis ce qui est une urgence et qui appeler. L’assistant recueille les informations puis transfère l’appel selon tes règles.',
      },
      {
        question: 'Combien coûte l’assistant pour une conciergerie ?',
        answer: 'Le tarif comprend une mise en service puis un abonnement mensuel, sans durée minimale. Il est établi sur devis, selon ton volume d’appels.',
      },
    ],
    cta: 'Voir une démonstration',
  },
]
