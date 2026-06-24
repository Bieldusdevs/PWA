export const HEALTH_TIPS = [
  {
    id: 1,
    title: 'Hidratação inteligente',
    body: 'Beba 35ml de agua por kg de peso corporal por dia. Adicione uma pitada de sal marinho e limao para melhor absorcao de eletrolitos.',
    category: 'Nutricao',
    icon: 'droplet',
  },
  {
    id: 2,
    title: 'Sono profundo',
    body: 'Mantenha o quarto entre 18-20°C. Exposicao a luz azul apos 21h reduz em 23% a producao de melatonina.',
    category: 'Sono',
    icon: 'moon',
  },
  {
    id: 3,
    title: 'Movimento diario',
    body: '150 minutos de atividade moderada por semana reduz em 31% o risco de doencas cronicas.',
    category: 'Exercicio',
    icon: 'activity',
  },
  {
    id: 4,
    title: 'Respiracao 4-7-8',
    body: 'Inspire por 4s, segure por 7s, expire por 8s. Ativa o sistema nervoso parassimpatico em 90 segundos.',
    category: 'Mindfulness',
    icon: 'wind',
  },
  {
    id: 5,
    title: 'Microbioma intestinal',
    body: '30g de fibras soluveis por dia alimentam bacterias produtoras de acidos graxos de cadeia curta.',
    category: 'Nutricao',
    icon: 'leaf',
  },
  {
    id: 6,
    title: 'Luz solar matinal',
    body: '10 minutos de luz natural ate as 10h regula o ritmo circadiano e melhora o humor em 20%.',
    category: 'Bem-estar',
    icon: 'sun',
  },
  {
    id: 7,
    title: 'Check-up inteligente',
    body: 'Exames de sangue basais anuais: hemograma, glicemia, lipidograma, vitamina D, TSH.',
    category: 'Prevencao',
    icon: 'shield',
  },
  {
    id: 8,
    title: 'Pausa digital',
    body: 'A cada 50 minutos de tela, descanse 10 minutos olhando para objetos a 6m+. Protege a acomodacao visual.',
    category: 'Bem-estar',
    icon: 'eye',
  },
];

export const DAILY_CHALLENGES = [
  { id: 'water-8', title: 'Beber 2L de agua', goal: 8, unit: 'copos', icon: 'droplet', xp: 50 },
  { id: 'steps-10k', title: '10.000 passos', goal: 10000, unit: 'passos', icon: 'footprints', xp: 80 },
  { id: 'meditate-10', title: 'Meditar 10 minutos', goal: 10, unit: 'minutos', icon: 'brain', xp: 60 },
  { id: 'sleep-7h', title: 'Dormir 7+ horas', goal: 7, unit: 'horas', icon: 'moon', xp: 70 },
  { id: 'veggies-5', title: '5 porcoes de vegetais', goal: 5, unit: 'porcoes', icon: 'leaf', xp: 55 },
  { id: 'no-sugar', title: 'Zero acucar adicionado', goal: 1, unit: 'dia', icon: 'candy-off', xp: 90 },
  { id: 'breathwork', title: 'Sessao de respiracao', goal: 1, unit: 'sessao', icon: 'wind', xp: 40 },
  { id: 'stretch', title: 'Alongar 5 minutos', goal: 5, unit: 'minutos', icon: 'stretch', xp: 45 },
];

export const ACHIEVEMENTS = [
  { id: 'streak-3', title: 'Consistente', description: '3 dias seguidos completando desafios', icon: 'flame', tier: 'bronze', xp: 100 },
  { id: 'streak-7', title: 'Dedicado', description: '7 dias seguidos', icon: 'flame', tier: 'silver', xp: 250 },
  { id: 'streak-30', title: 'Imparavel', description: '30 dias seguidos', icon: 'flame', tier: 'gold', xp: 1000 },
  { id: 'hydra-master', title: 'Mestre da Hidratacao', description: 'Meta de agua por 14 dias', icon: 'droplet', tier: 'silver', xp: 300 },
  { id: 'zen-master', title: 'Zen Master', description: '20 sessoes de meditacao', icon: 'brain', tier: 'gold', xp: 500 },
  { id: 'early-bird', title: 'Pavao', description: 'Acordar antes das 7h por 7 dias', icon: 'sun', tier: 'bronze', xp: 150 },
];
