export interface FAQItem {
  question: string
  answer: string
}

export const homeFaq: FAQItem[] = [
  {
    question: "Qu'est-ce qu'un assistant téléphonique IA ?",
    answer:
      "C'est un assistant vocal qui répond aux appels de ton entreprise quand tu ne peux pas décrocher. Celui de Hakily dialogue avec le client, comprend sa demande, répond aux questions courantes, t'envoie un SMS récapitulatif et te transfère les urgences.",
  },
  {
    question: 'Combien coûte un assistant téléphonique IA ?',
    answer:
      'Chez Hakily, le tarif comprend une mise en service puis un abonnement mensuel avec des minutes incluses, sans durée minimale. Il est établi sur devis, selon ton activité et ton volume d’appels.',
  },
  {
    question: "C'est juste un répondeur amélioré ?",
    answer:
      "Non. Un répondeur enregistre un message que tu rappelles trop tard. L'assistant dialogue en direct, qualifie l'urgence et t'envoie un SMS récapitulatif.",
  },
  {
    question: "Mes clients vont raccrocher s'ils tombent sur un robot ?",
    answer:
      "C'est l'inverse de raccrocher dans le vide. La meilleure preuve, c'est de tester l'assistant toi-même juste au-dessus.",
  },
  {
    question: "L'IA ne comprend pas les spécificités de mon métier ?",
    answer:
      "La trame est paramétrée avec toi au déploiement : vocabulaire, questions à poser, cas fréquents, zone et horaires d'intervention.",
  },
  {
    question: "Et si l'assistant se trompe sur une urgence ?",
    answer: 'Il collecte et transmet, il ne décide pas à ta place. Les urgences te sont transférées selon tes règles.',
  },
  {
    question: "Je n'ai pas assez d'appels pour ça ?",
    answer: 'Les minutes incluses sont définies selon ton volume d’appels observé, pas imposées par un forfait standard.',
  },
  {
    question: 'Comment je sais que ça vaut le prix ?',
    answer: 'Le tarif est établi avec toi au cadrage, selon ton activité et tes volumes, sans durée minimale d’engagement.',
  },
]

export const offerFaq: FAQItem[] = [
  {
    question: 'Combien de minutes sont incluses dans l’offre téléphonique ?',
    answer: 'Les minutes incluses sont définies avec toi au cadrage, selon ton volume d’appels. Au-delà, chaque minute supplémentaire est facturée séparément.',
  },
  {
    question: 'Y a-t-il une durée minimale ?',
    answer: 'Non. L’offre de l’assistant téléphonique IA ne prévoit pas de durée minimale.',
  },
  {
    question: 'Les autres prestations ont-elles un prix fixe ?',
    answer: 'Non. Les automatisations métier et agents IA complètent la solution selon ton besoin. Le périmètre et le tarif sont définis ensemble après étude de tes processus et outils.',
  },
]
