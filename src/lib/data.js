// ============================================================================
// GYMSHARK — ESTUDO DE CASO · fonte única de verdade (todos os textos e números)
// Todos os textos visíveis em pt-BR. NÃO inventar números nem nomes.
// ============================================================================

export const NAV_LINKS = [
  { id: 'empresa', label: 'Empresa' },
  { id: 'historia', label: 'História' },
  { id: 'modelo', label: 'Modelo' },
  { id: 'atletas', label: 'Atletas' },
  { id: 'numeros', label: 'Números' },
  { id: 'mercado', label: 'Mercado' },
  { id: 'analise', label: 'Análise' },
  { id: 'conclusao', label: 'Conclusão' },
]

// Ordem completa das seções (para snap / presentation nav / plate loader)
// As ferramentas de análise (SWOT/BCG/Porter/PESTEL) são slides próprios.
export const SECTION_IDS = [
  'hero',
  'empresa',
  'historia',
  'modelo',
  'atletas',
  'david', // David Laid — spotlight
  'treino', // treine como o David Laid
  'embaixadores', // atletas & embaixadores (grid de fotos)
  'camisas', // as principais camisas (galeria de produtos)
  'numeros',
  'rentabilidade',
  'mercado',
  'cultura', // cultura do treino & estética
  'analise', // SWOT
  'bcg',
  'porter',
  'pestel',
  'conclusao',
  'footer',
]

export const MARQUEE_WORDS = [
  'BUILT BY LIFTERS',
  'FOR LIFTERS',
  'COMUNIDADE',
  'DTC',
  '#GYMSHARK',
]

// ---------------------------------------------------------------------------
// SEÇÃO 1 — HERO
// ---------------------------------------------------------------------------
export const HERO = {
  kicker: 'ESTUDO DE CASO · ADMINISTRAÇÃO',
  subtitle: 'Análise quantitativa e qualitativa de uma marca nascida numa garagem',
  tagline: 'Built by lifters, for lifters.',
  cta: 'Explorar',
}

// ---------------------------------------------------------------------------
// SEÇÃO 2 — A EMPRESA
// ---------------------------------------------------------------------------
export const EMPRESA = {
  title: 'A Empresa',
  paragraph:
    'A Gymshark é uma marca britânica de roupas fitness que vende direto ao consumidor (DTC) pela internet. Nasceu em 2012 na garagem dos pais de Ben Francis e virou uma das marcas de fitness mais desejadas do mundo — sem seguir o caminho das gigantes tradicionais.',
  stats: [
    { value: '2012', numeric: 2012, label: 'Fundação — Ben Francis (aos 19)' },
    { value: 'Solihull, UK', label: 'Sede (+ escritório em Denver)' },
    { value: '900+', numeric: 900, suffix: '+', label: 'Funcionários' },
    { value: '230+ países', numeric: 230, suffix: '+ países', label: 'Alcance global · 18 mi de seguidores' },
  ],
  highlight:
    'Avaliada em mais de £1 bilhão (~US$ 1,45 bi). Ben Francis detém ~70% e é o bilionário self-made mais jovem do Reino Unido.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 3 — TIMELINE (Da garagem ao global)
// revenue: número em £ mi para o contador; quando null usa revenueLabel (sem inventar)
// stage: garage | building | global (ilustração que se transforma)
// ---------------------------------------------------------------------------
export const TIMELINE_TITLE = 'Da garagem ao global'
export const TIMELINE = [
  {
    year: 2012,
    revenue: null,
    revenueLabel: 'início',
    stage: 'garage',
    event:
      'Nasce como site de suplementos (dropshipping). A 1ª venda demorou 6 semanas.',
  },
  {
    year: 2013,
    revenue: null,
    revenueLabel: 'US$ 450 → 45 mil/dia',
    stage: 'garage',
    event:
      'Pivô para roupa fitness: máquina de costura + serigrafia (£1.000). No BodyPower Expo, um agasalho viraliza no Facebook: £30.000 em 30 minutos.',
    note: 'vendas saltam de US$ 450/dia para US$ 45 mil/dia',
  },
  {
    year: 2018,
    revenue: null,
    revenueLabel: 'nova sede',
    stage: 'building',
    event: 'Nova sede de £5 milhões em Solihull.',
  },
  {
    year: 2020,
    revenue: null,
    revenueLabel: '£1 bi (avaliação)',
    stage: 'building',
    event:
      'General Atlantic compra 21% → avaliação de £1 bilhão. Ben Francis vira bilionário.',
  },
  {
    year: 2021,
    revenue: 402,
    stage: 'building',
    event: 'Receita £402 mi · Ben Francis retorna como CEO.',
  },
  {
    year: 2022,
    revenue: null,
    revenueLabel: '1ª loja física',
    stage: 'global',
    event: '1ª loja física: Regent Street, Londres.',
  },
  {
    year: 2023,
    revenue: 556,
    stage: 'global',
    event: 'Receita £556 mi.',
  },
  {
    year: 2024,
    revenue: 607,
    stage: 'global',
    event: 'Receita £607 mi (1ª vez acima de £600 mi).',
  },
  {
    year: 2025,
    revenue: 646,
    stage: 'global',
    event:
      'Receita recorde £646 mi · 1º flagship nos EUA (Manhattan) · 13 anos seguidos de crescimento.',
  },
]

// ---------------------------------------------------------------------------
// SEÇÃO 4 — MODELO DE NEGÓCIO
// ---------------------------------------------------------------------------
export const MODELO = {
  title: 'O motor de crescimento',
  cards: [
    {
      icon: 'bag',
      name: 'DTC Digital',
      tag: 'Venda direta ao consumidor',
      body:
        "E-commerce próprio (Shopify Plus) e 'drops' de produto. Margem bruta de ~62% por cortar o intermediário.",
    },
    {
      icon: 'megaphone',
      name: 'Marketing de Influência',
      tag: 'Pioneira',
      body:
        'Enviava roupa grátis a influenciadores fitness do YouTube e Instagram. Foi uma das PRIMEIRAS marcas a fazer isso em escala.',
    },
    {
      icon: 'people',
      name: 'Comunidade',
      tag: "'For lifters'",
      body:
        'Eventos gratuitos, conteúdo e identidade forte. 18 milhões de seguidores que viram marketing orgânico.',
    },
  ],
  caption:
    'Sem seguir o marketing tradicional das gigantes, a Gymshark cresceu construindo uma COMUNIDADE.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 5 — REDE DE ATLETAS
// David Laid em destaque + nós por tipo de atleta (reflete os ~80–100 oficiais).
// reach em milhões (para dimensionar o nó). tooltip: texto de alcance.
// ---------------------------------------------------------------------------
export const ATLETAS = {
  title: 'A rede de atletas',
  centralLabel: 'GYMSHARK',
  chips: [
    '18 mi de seguidores',
    '230+ países',
    '~80–100 atletas oficiais',
    'Pioneira em marketing de influência',
  ],
  caption:
    'Dos criadores de transformação aos campeões de palco — a comunidade de atletas é o motor da marca.',
  nodes: [
    { label: 'David Laid', sub: 'Diretor de Lifting', reach: 6.0, tooltip: 'Diretor de Lifting · ~6 mi', special: true },
    { label: 'Fitness feminino', reach: 3.0, tooltip: 'alcance: ~3 mi' },
    { label: 'Criador de conteúdo', reach: 2.5, tooltip: 'alcance: ~2,5 mi' },
    { label: 'Fisiculturismo (ex.: Ryan Terry)', reach: 2.0, tooltip: 'alcance: ~2 mi' },
    { label: 'Bodybuilder', reach: 1.5, tooltip: 'alcance: ~1,5 mi' },
    { label: 'Esportes de combate', reach: 1.2, tooltip: 'alcance: ~1,2 mi' },
    { label: 'Atleta CrossFit', reach: 0.9, tooltip: 'alcance: ~900 mil' },
    { label: 'Powerlifting', reach: 0.8, tooltip: 'alcance: ~800 mil' },
    { label: 'Powerbuilder', reach: 0.7, tooltip: 'alcance: ~700 mil' },
    { label: 'Corrida', reach: 0.5, tooltip: 'alcance: ~500 mil' },
    { label: 'Coach', reach: 0.35, tooltip: 'alcance: ~350 mil' },
    { label: 'Nutricionista', reach: 0.25, tooltip: 'alcance: ~250 mil' },
    { label: 'Micro-influenciador', reach: 0.08, tooltip: 'alcance: ~80 mil' },
  ],
}

// ---------------------------------------------------------------------------
// SEÇÃO 5.1 — DAVID LAID (spotlight)
// ---------------------------------------------------------------------------
export const DAVID = {
  kicker: 'ATLETA EM DESTAQUE',
  title: 'David Laid — o rosto do lifting',
  photoLabel: 'FOTO: David Laid',
  photo: '/athletes/david-laid.jpg',
  photoFallback: '/athletes/david-laid.jpg',
  beforeLabel: 'Antes',
  afterLabel: 'Depois',
  facts: [
    'Diretor Criativo de Lifting da Gymshark (desde 2023).',
    'Ficou famoso no YouTube com vídeos de transformação: começou a treinar aos 14 anos, após ser diagnosticado com escoliose.',
    "Estilo: powerbuilding — une powerlifting (força) e fisiculturismo (estética), em busca do físico em 'V' (V-taper).",
    'Feito de força: 306 kg no levantamento-terra aos 19 anos.',
    'Mais de 6 milhões de seguidores no Instagram.',
  ],
  quote: 'A progressão de força é a ferramenta mais valiosa do praticante natural.',
  quoteAuthor: 'David Laid, sobre seu método.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 5.2 — TREINE COMO O DAVID LAID (split semanal por abas)
// focus = título do dia; detail = exercícios (vazio no descanso).
// ---------------------------------------------------------------------------
export const DAVID_SPLIT = {
  title: 'Treine como o David Laid',
  note: 'Inspirado no estilo powerbuilding do David Laid (força + hipertrofia, com periodização DUP).',
  days: [
    { day: 'Seg', focus: 'Peito + Tríceps', detail: 'força: supino · hipertrofia: crucifixo, tríceps' },
    { day: 'Ter', focus: 'Costas + Bíceps', detail: 'força: terra · remadas, rosca' },
    { day: 'Qua', focus: 'Pernas', detail: 'agachamento pesado, leg press, terra romeno' },
    { day: 'Qui', focus: 'Ombros + Braços', detail: 'desenvolvimento, elevação lateral, rosca' },
    { day: 'Sex', focus: 'Full body de força', detail: 'agachamento, supino, terra — baixas repetições' },
    { day: 'Sáb', focus: 'Hipertrofia / pontos fracos', detail: 'alto volume' },
    { day: 'Dom', focus: 'Descanso', detail: '', rest: true },
  ],
}

// ---------------------------------------------------------------------------
// SEÇÃO 8.1 — CULTURA DO TREINO & ESTÉTICA
// ---------------------------------------------------------------------------
export const CULTURA = {
  title: 'A cultura do treino e da estética',
  cards: [
    {
      icon: 'barbell',
      name: 'Powerbuilding & estética',
      body: "A onda que une força e físico em 'V', puxada por atletas como o David Laid.",
    },
    {
      icon: 'plate',
      name: 'Gymshark66',
      body: "Desafio de 66 dias: 'leva 66 dias para mudar sua vida'. Marketing que vira comunidade.",
    },
    {
      icon: 'dumbbell',
      name: 'Eventos LIFT & lojas',
      body: 'Eventos gratuitos pelo mundo e lojas-comunidade (Londres, NY) ligam a marca ao treino real.',
    },
    {
      icon: 'app',
      name: 'Gymshark Training App',
      body: 'App próprio de treino que fideliza e gera dados da comunidade.',
    },
  ],
  bannerWords: ['EVERY STRONG BELONGS', 'DO YOU, BUT DO YOU IN GYMSHARK'],
}

// ---------------------------------------------------------------------------
// SEÇÃO 5.3 — ATLETAS & EMBAIXADORES (grid de fotos)
// img/imgFallback = ids Unsplash placeholder (fotos temporárias) — trocar depois.
// ---------------------------------------------------------------------------
export const EMBAIXADORES = {
  title: 'Atletas & embaixadores',
  caption: '~80–100 atletas Gymshark pelo mundo.',
  people: [
    {
      name: 'David Laid',
      role: 'Diretor Criativo de Lifting',
      img: '/athletes/david-laid.jpg',
      imgFallback: '/athletes/david-laid.jpg',
    },
    {
      name: 'Chris Bumstead (CBum)',
      role: '6x Mr. Olympia Classic Physique · coleção Gymshark x CBum',
      img: '/athletes/cbum.jpg',
      imgFallback: '/athletes/cbum.jpg',
    },
    {
      name: 'Sam Sulek',
      role: 'Powerbuilder · fenômeno do YouTube',
      img: '/athletes/sam-sulek.jpg',
      imgFallback: '/athletes/sam-sulek.jpg',
    },
    {
      name: 'Annabel Lucinda',
      role: 'Fitness feminino · atleta Gymshark',
      img: '/athletes/annabel-lucinda.jpg',
      imgFallback: '/athletes/annabel-lucinda.jpg',
    },
    {
      name: 'Jessica Bickling',
      role: 'Fisiculturismo feminino · atleta Gymshark',
      img: '/athletes/jessica-bickling.jpg',
      imgFallback: '/athletes/jessica-bickling.jpg',
    },
  ],
}

// ---------------------------------------------------------------------------
// SEÇÃO 5.4 — AS PRINCIPAIS CAMISAS (galeria de produtos)
// img = id Unsplash placeholder (apparel/produto) — trocar pela foto real depois.
// ---------------------------------------------------------------------------
export const CAMISAS = {
  title: 'As principais camisas',
  note: 'Linha Onyx — tecnologia DRY, compressão e acabamento premium.',
  items: [
    { name: 'Onyx V1 Manga Curta', line: 'Compressão leve, ideal para treino de alta intensidade', price: '~£30', tag: 'manga curta', img: '/camisas/onyxV1MangaCurta.jpg' },
    { name: 'Onyx V1 Manga Longa', line: 'Compressão leve com cobertura total dos braços', price: '~£35', tag: 'manga longa', img: '/camisas/OnyxV1MangaLonga.jpg' },
    { name: 'Onyx V5 Manga Curta', line: 'Versão atualizada com tecido ainda mais leve e respirável', price: '~£32', tag: 'manga curta', img: '/camisas/OnyxV5MangaCurta.jpg' },
    { name: 'Onyx V5 Manga Longa', line: 'Tecnologia aprimorada para treinos de longa duração', price: '~£38', tag: 'manga longa', img: '/camisas/OnyxV5MangaLonga.jpg' },
  ],
}

// ---------------------------------------------------------------------------
// SEÇÃO 6 — NÚMEROS & CRESCIMENTO
// ---------------------------------------------------------------------------
export const NUMEROS = {
  title: '13 anos seguidos de crescimento',
  revenueBars: [
    { year: 2021, value: 402 },
    { year: 2022, value: 484 },
    { year: 2023, value: 556 },
    { year: 2024, value: 607 },
    { year: 2025, value: 646 },
  ],
  callout: '+6% em FY25 · recorde histórico',
  kpis: [
    { value: 646, prefix: '£', suffix: ' mi', label: 'Receita (FY25)' },
    { value: 53.3, decimals: 1, prefix: '£', suffix: ' mi', label: 'EBITDA (margem 62,3%)' },
    { value: 37, suffix: '%', label: 'da receita vêm dos EUA (maior mercado)' },
    { value: 20, prefix: '+', suffix: '%', label: 'crescimento internacional' },
  ],
  note: 'Ano fiscal encerra em 31 de julho. FY25 = ano fiscal 2024/2025.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 7 — RENTABILIDADE
// ---------------------------------------------------------------------------
export const RENTABILIDADE = {
  title: 'Crescer x lucrar (de propósito)',
  panels: [
    {
      tone: 'volt',
      value: 53.3,
      decimals: 1,
      prefix: '£',
      suffix: ' mi',
      label: 'EBITDA — margem forte de 62,3%',
    },
    {
      tone: 'danger',
      value: 7,
      prefix: '£',
      suffix: ' mi',
      label: 'Lucro antes de impostos (caiu de propósito, era £11,9 mi)',
    },
  ],
  reasonTitle: 'Por que o lucro caiu mesmo vendendo mais?',
  reasons: [
    'Reinveste 100% do lucro no negócio (sem dividendos)',
    'Abertura de lojas físicas: Londres, NY, Dubai, Amsterdam, Manchester',
    'Investimento em tecnologia e e-commerce',
    'Estratégia de longo prazo, não de lucro no curto prazo.',
  ],
  quote:
    'Continuamos investindo todo o lucro no negócio. Nossos lucros estão menores de propósito: estamos investindo no longo prazo da marca.',
  quoteAuthor: 'Ben Francis',
}

// ---------------------------------------------------------------------------
// SEÇÃO 8 — MERCADO & CONCORRÊNCIA
// value em US$ bi para as barras de comparação de valor de mercado
// ---------------------------------------------------------------------------
export const MERCADO = {
  title: 'Uma formiga entre gigantes',
  bars: [
    { name: 'Nike', value: 166, display: '~US$ 166 bi', highlight: false },
    { name: 'Lululemon', value: 44, display: '~US$ 44 bi', highlight: false },
    { name: 'Gymshark', value: 1.4, display: '~US$ 1,4 bi', highlight: true },
  ],
  cards: [
    'Concorrentes tradicionais: Nike, adidas, Lululemon, Under Armour',
    'Concorrentes DTC/nativos: Alphalete, Alo Yoga, Represent',
  ],
  quote: 'A Gymshark pode ser a resposta do Reino Unido à Nike e à Lululemon.',
  quoteAuthor: 'Ben Francis',
  point: 'Gymshark não vence em tamanho — vence em MARCA e COMUNIDADE.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 9 — ANÁLISE QUALITATIVA
// ---------------------------------------------------------------------------
export const SWOT = {
  title: 'SWOT (FOFA)',
  quadrants: [
    {
      key: 'forcas',
      title: 'Forças',
      tone: 'volt',
      items: [
        'Comunidade e marketing de influência pioneiros (18 mi seguidores)',
        'Modelo DTC de alta margem (bruta ~62%)',
        'Marca autêntica + fundador-símbolo (Ben Francis)',
        '13 anos seguidos de crescimento',
      ],
    },
    {
      key: 'fraquezas',
      title: 'Fraquezas',
      tone: 'danger',
      items: [
        'Pequena perto das gigantes (fração da Nike/Lululemon)',
        'Lucro e margem líquida baixos (~1-2%)',
        'Muito dependente de um único fundador (Ben detém 70%)',
        'Portfólio concentrado em roupa fitness',
      ],
    },
    {
      key: 'oportunidades',
      title: 'Oportunidades',
      tone: 'volt',
      items: [
        'Expansão física/omnichannel (lojas globais)',
        'Crescimento nos EUA (já 37%) e novos mercados',
        'Novas categorias (equipamentos, feminino, functional fitness)',
        'Athleisure e economia dos criadores em alta',
      ],
    },
    {
      key: 'ameacas',
      title: 'Ameaças',
      tone: 'danger',
      items: [
        'Concorrência intensa (Nike, Lululemon, Adidas + DTC)',
        'Consumidor pressionado pelo custo de vida',
        'Marketing de influência virou commodity (todos copiaram)',
        'Custos de insumo/frete e macroeconomia',
      ],
    },
  ],
}

export const BCG = {
  title: 'Matriz BCG',
  axisX: 'Participação relativa (maior à esquerda)',
  axisY: 'Crescimento do mercado',
  bubbles: [
    {
      key: 'estrela',
      quadrantLabel: 'Estrela',
      title: 'E-commerce nos EUA e internacional',
      note: 'alto crescimento, Gymshark ganhando participação (+20% internacional)',
      // posição no grid: growth alto, share alta (esquerda) => x baixo, y baixo(top)
      gx: 0.28,
      gy: 0.26,
      tone: 'volt',
    },
    {
      key: 'vaca',
      quadrantLabel: 'Vaca Leiteira',
      title: 'E-commerce DTC no Reino Unido',
      note: 'mercado maduro, marca líder, gera o caixa',
      gx: 0.28,
      gy: 0.72,
      tone: 'volt',
    },
    {
      key: 'interrogacao',
      quadrantLabel: 'Ponto de Interrogação',
      title: 'Lojas físicas (omnichannel) e novas categorias',
      note: 'alto investimento, retorno a comprovar',
      gx: 0.72,
      gy: 0.28,
      tone: 'steel',
    },
    {
      key: 'abacaxi',
      quadrantLabel: 'Abacaxi',
      title: '',
      note: 'Portfólio jovem e focado: sem negócio nesta posição',
      gx: 0.72,
      gy: 0.72,
      tone: 'empty',
    },
  ],
}

export const PORTER = {
  title: '5 Forças de Porter',
  center: { label: 'Rivalidade entre concorrentes', badge: 'Alta' },
  forces: [
    {
      label: 'Rivalidade',
      badge: 'Alta',
      note: 'Nike, adidas, Lululemon, Under Armour + marcas DTC',
      pos: 'center',
    },
    {
      label: 'Novos entrantes',
      badge: 'Alta',
      note: 'barreira baixa: a própria Gymshark começou numa garagem',
      pos: 'top',
    },
    {
      label: 'Fornecedores',
      badge: 'Médio',
      note: 'depende de fábricas têxteis; custo de insumo e frete impactam',
      pos: 'left',
    },
    {
      label: 'Clientes',
      badge: 'Alto',
      note: 'consumidor tem infinitas opções e baixo custo de troca',
      pos: 'right',
    },
    {
      label: 'Substitutos',
      badge: 'Médio-Alto',
      note: "qualquer roupa esportiva, moda em geral e 'dupes' mais baratos",
      pos: 'bottom',
    },
  ],
  takeaway:
    'Setor durão: o fosso da Gymshark é a MARCA/COMUNIDADE, não barreiras estruturais.',
}

export const PESTEL = {
  title: 'PESTEL',
  cards: [
    {
      letter: 'P',
      name: 'Político',
      body: 'Pós-Brexit: comércio Reino Unido–UE, tarifas e alfândega afetam a exportação.',
    },
    {
      letter: 'E',
      name: 'Econômico',
      body: 'Custo de vida pressiona o gasto discricionário; câmbio e custos de frete (impacto do Mar Vermelho).',
    },
    {
      letter: 'S',
      name: 'Social',
      body: 'Boom do fitness, wellness e athleisure; cultura de academia e autoexpressão.',
    },
    {
      letter: 'T',
      name: 'Tecnológico',
      body: 'E-commerce (Shopify Plus), TikTok/Instagram, IA no marketing e app próprio.',
    },
    {
      letter: 'E',
      name: 'Ambiental',
      body: 'Metas de sustentabilidade: 100% poliéster reciclado e −50% de pegada de carbono até 2030.',
    },
    {
      letter: 'L',
      name: 'Legal',
      body: 'Proteção ao consumidor, privacidade de dados e regulação têxtil/trabalhista.',
    },
  ],
}

export const ANALISE_TITLE = 'Análise qualitativa'

// ---------------------------------------------------------------------------
// SEÇÃO 10 — CONCLUSÃO
// ---------------------------------------------------------------------------
export const CONCLUSAO = {
  title: 'Marca, comunidade e o próximo nível',
  cards: [
    {
      head: 'Nasceu diferente',
      body: 'cresceu por influência e comunidade, não por anúncios das gigantes',
    },
    {
      head: 'Financeiramente saudável',
      body: '£646 mi e 13 anos de crescimento, com lucro baixo de propósito (reinveste tudo)',
    },
    {
      head: 'Diferencial é a marca',
      body: 'é fração da Nike, mas líder entre as marcas nativas de comunidade',
    },
    {
      head: 'O grande desafio',
      body: 'escalar o omnichannel/EUA e virar lucro sustentável num mercado que copiou sua fórmula',
    },
  ],
  finish: 'Da garagem de Ben Francis para 230+ países.',
}

// ---------------------------------------------------------------------------
// SEÇÃO 11 — FOOTER / FONTES
// ---------------------------------------------------------------------------
export const FOOTER = {
  nota:
    'A Gymshark é de capital fechado; os números vêm das contas oficiais depositadas na Companies House (Reino Unido) e de imprensa especializada.',
  fontes:
    'Companies House · Sporting Goods Intelligence · FashionUnited · Drapers · Modaes · Forbes · Fortune · CNBC · Statista · ECDB · Wikipedia (Ben Francis)',
  academico: 'Trabalho acadêmico — Administração, 3º ano do Ensino Médio · 2026',
}
