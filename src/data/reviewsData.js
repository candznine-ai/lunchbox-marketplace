export const DEFAULT_REVIEWS_CONFIG = {
  enabled: true,
  allowSubmissions: true,
  requireApproval: false,
  title: 'Ce que disent nos clients',
  subtitle: 'Des avis authentiques sur nos plats préparés minute et notre service Ready To Go.',
};

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Aminata Diallo',
    rating: 5,
    dish: 'Lunch Box Riz (Grand format)',
    comment:
      'Le Lunch Box Riz est incroyable ! La viande est tendre, les légumes croquants et c’est arrivé encore brûlant en 25 minutes via WhatsApp.',
    createdAt: '2026-12-20T13:15:00.000Z',
    status: 'published', // 'published' | 'pending' | 'hidden'
    featured: true,
    reply: 'Merci beaucoup Aminata ! Ravie que notre bento signature vous ait plu 🍱✨',
  },
  {
    id: 'rev-2',
    name: 'Moussa Ndiaye',
    rating: 5,
    dish: 'LB Noodles Spécial',
    comment:
      'Les meilleures nouilles sautées du quartier. Le goût wok grillé est dingue et les portions sont super généreuses.',
    createdAt: '2026-12-22T19:40:00.000Z',
    status: 'published',
    featured: true,
    reply: '',
  },
  {
    id: 'rev-3',
    name: 'Fatou Sarr',
    rating: 5,
    dish: 'Waffle Corn Dog & LB Smoothie Fraise',
    comment:
      'Le Waffle Corn Dog croustillant + le smoothie fraise glacé = combo parfait pour la pause midi. Service ultra rapide !',
    createdAt: '2026-12-25T14:05:00.000Z',
    status: 'published',
    featured: false,
    reply: 'Merci Fatou ! À très vite pour votre prochaine pause midi 🔥',
  },
  {
    id: 'rev-4',
    name: 'Ibrahima Fall',
    rating: 4,
    dish: 'Wrap omelette saucisse & fromage',
    comment:
      'Wrap super fondant et bien garni. Commande sur WhatsApp super simple et livreur très ponctuel.',
    createdAt: '2026-12-27T20:10:00.000Z',
    status: 'published',
    featured: false,
    reply: '',
  },
];
