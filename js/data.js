/* ════════════════════════════════════════════
   data.js – Fases e Perguntas do Jogo
   Baseado no material: Moedas e Economia Global
   9º Ano – Geografia – 2º Bimestre
   ════════════════════════════════════════════ */

const PHASES = [
  /* ══════ FASE 1 ══════ */
  {
    id: 1,
    name: "Fase 1 – O que é Moeda?",
    icon: "📖",
    color: "#F5A623",
    description:
      "Descubra as funções da moeda e como ela facilita as trocas entre países. " +
      "Responda 5 perguntas para avançar!",
    questions: [
      {
        text: "Qual das opções abaixo NÃO é uma função da moeda na economia global?",
        image: { type: "emoji", content: "💱" },
        options: [
          "Facilitar trocas de bens e serviços",
          "Medir o valor dos produtos",
          "Definir as fronteiras entre países",
          "Funcionar como reserva de valor",
        ],
        correct: 2,
        feedback:
          "Correto! A moeda facilita trocas, mede valores e funciona como reserva de valor — mas não define fronteiras entre países.",
      },
      {
        text: "No comércio internacional, a moeda permite:",
        image: { type: "emoji", content: "🚢" },
        options: [
          "Eliminar a necessidade de contratos",
          "Converter e comparar valores entre países",
          "Criar zonas de livre comércio automaticamente",
          "Estabelecer línguas oficiais globais",
        ],
        correct: 1,
        feedback:
          "Exato! No comércio internacional, a moeda permite converter e comparar valores entre países com sistemas econômicos diferentes.",
      },
      {
        text: "O que são 'oscilações de valor' das moedas e qual é seu impacto?",
        image: { type: "emoji", content: "📈" },
        options: [
          "Mudanças no design das cédulas; afetam apenas colecionadores",
          "Variações no preço da moeda; afetam preços e investimentos globais",
          "Troca de nome de uma moeda; afetam apenas o país emissor",
          "Emissão de novas moedas; afetam apenas a inflação local",
        ],
        correct: 1,
        feedback:
          "Correto! As oscilações de valor das moedas são variações em seu poder de compra que afetam preços, investimentos e a estabilidade econômica global.",
      },
      {
        text: "O que permite às moedas globais (como dólar e euro) serem amplamente aceitas no mundo?",
        image: { type: "emoji", content: "🌍" },
        options: [
          "Serem feitas de ouro puro",
          "Terem o maior número de cédulas em circulação",
          "Refletirem a força econômica e política dos países emissores",
          "Serem as mais antigas do mundo",
        ],
        correct: 2,
        feedback:
          "Correto! Moedas globais são amplamente aceitas porque refletem a força econômica, política e institucional dos países que as emitem.",
      },
      {
        text: "Por que a moeda é importante para facilitar trocas no nosso cotidiano?",
        image: { type: "emoji", content: "🏪" },
        options: [
          "Porque substitui a necessidade de trabalho",
          "Porque permite quantificar e comparar o valor de produtos e serviços",
          "Porque garante que todos tenham o mesmo poder de compra",
          "Porque elimina a desigualdade econômica entre países",
        ],
        correct: 1,
        feedback:
          "Certo! A moeda é essencial porque permite quantificar o valor de bens e serviços, tornando as trocas mais eficientes do que o escambo.",
      },
    ],
  },

  /* ══════ FASE 2 ══════ */
  {
    id: 2,
    name: "Fase 2 – Moedas do Mundo",
    icon: "🌍",
    color: "#00A878",
    description:
      "Conheça as principais moedas mundiais: dólar, euro, yuan e real. " +
      "Teste seus conhecimentos sobre cada uma delas!",
    questions: [
      {
        text: "O dólar americano é considerado a moeda mais forte do sistema global porque:",
        image: { type: "emoji", content: "🇺🇸" },
        options: [
          "É a moeda mais bonita visualmente",
          "Os EUA têm a maior população do mundo",
          "É a principal moeda de reserva e referência para outras moedas",
          "É a moeda mais antiga ainda em circulação",
        ],
        correct: 2,
        feedback:
          "Correto! O dólar é a principal moeda de reserva dos bancos centrais e a referência para contratos internacionais, commodities como petróleo e ouro.",
      },
      {
        text: "Quantos países da União Europeia utilizam o euro como moeda oficial?",
        image: { type: "emoji", content: "🇪🇺" },
        options: ["10 países", "15 países", "20 países", "27 países"],
        correct: 2,
        feedback:
          "Exato! O euro é a moeda oficial de 20 países da União Europeia, que formam a chamada Zona do Euro.",
      },
      {
        text: "Qual é a principal característica que diferencia o yuan chinês das outras moedas globais?",
        image: { type: "emoji", content: "🇨🇳" },
        options: [
          "É a moeda mais valorizada do mundo",
          "Sua cotação é controlada e definida dentro de uma faixa pelo governo",
          "É aceita como moeda oficial em todos os continentes",
          "É totalmente digital e não existe em forma física",
        ],
        correct: 1,
        feedback:
          "Correto! Diferente do dólar e euro, o yuan tem sua cotação controlada pelo governo chinês dentro de uma faixa estabelecida pelo Estado.",
      },
      {
        text: "O real brasileiro é classificado como:",
        image: { type: "emoji", content: "🇧🇷" },
        options: [
          "A moeda mais estável da América do Sul",
          "Uma moeda de alcance global, usada em vários continentes",
          "Uma moeda emergente, com alcance principalmente regional",
          "A segunda moeda mais forte depois do dólar",
        ],
        correct: 2,
        feedback:
          "Correto! O real é uma moeda emergente na economia global, com alcance principalmente regional, usado em transações na América do Sul.",
      },
      {
        text: "A moeda que melhor representa a integração econômica regional de um continente é o:",
        image: { type: "emoji", content: "🗺️" },
        options: ["Dólar", "Yuan", "Euro", "Real"],
        correct: 2,
        feedback:
          "Exato! O euro é o símbolo da integração econômica europeia, sendo a moeda comum de 20 países da União Europeia.",
      },
    ],
  },

  /* ══════ FASE 3 ══════ */
  {
    id: 3,
    name: "Fase 3 – Câmbio e Conversão",
    icon: "💱",
    color: "#2196F3",
    description:
      "Entenda como acontece a conversão cambial entre países, o papel do sistema SWIFT " +
      "e as reservas internacionais. Mostre que você entende de câmbio!",
    questions: [
      {
        text: "O que é taxa de câmbio?",
        image: { type: "emoji", content: "💹" },
        options: [
          "O imposto cobrado em compras internacionais",
          "A quantidade de ouro guardada em um banco central",
          "O indicador de quanto uma moeda vale em relação a outra",
          "O limite máximo de exportações de um país",
        ],
        correct: 2,
        feedback:
          "Correto! A taxa de câmbio indica quanto uma moeda vale em relação a outra, servindo de base para compras, vendas e transações internacionais.",
      },
      {
        text: "Qual sistema conecta instituições financeiras globalmente e é usado para conversão de moedas?",
        image: { type: "emoji", content: "🔗" },
        options: ["BRICS", "SWIFT", "FMI", "ONU"],
        correct: 1,
        feedback:
          "Correto! O sistema SWIFT conecta instituições financeiras do mundo inteiro e é usado para a conversão de moedas nas transações internacionais.",
      },
      {
        text: "Qual é a diferença entre câmbio flutuante e câmbio fixo?",
        image: { type: "emoji", content: "⚖️" },
        options: [
          "Flutuante é definido por bancos privados; fixo por organismos internacionais",
          "Flutuante é determinado pelo mercado; fixo é controlado pelo governo",
          "Flutuante muda semanalmente; fixo muda mensalmente",
          "Flutuante vale mais; fixo vale menos no mercado",
        ],
        correct: 1,
        feedback:
          "Exato! No câmbio flutuante, o valor da moeda é determinado pelo mercado (oferta e demanda). No câmbio fixo, o governo controla o valor — como faz a China com o yuan.",
      },
      {
        text: "Por que o Banco Central mantém reservas internacionais?",
        image: { type: "emoji", content: "🏦" },
        options: [
          "Para financiar guerras e conflitos militares",
          "Para garantir o pagamento de dívidas externas e estabilizar o câmbio",
          "Para imprimir mais moeda nacional sem controle",
          "Para comprar empresas estrangeiras",
        ],
        correct: 1,
        feedback:
          "Correto! As reservas internacionais garantem o pagamento de dívidas externas, ajudam a estabilizar o câmbio e auxiliam o país a enfrentar crises econômicas.",
      },
      {
        text: "Por que usar o dólar como moeda intermediária nas transações internacionais pode ser um problema?",
        image: { type: "emoji", content: "⚠️" },
        options: [
          "O dólar não é aceito em todos os países do mundo",
          "Encarece as trocas e deixa os países vulneráveis às instabilidades do dólar",
          "O dólar tem valor fixo que nunca muda",
          "Os EUA cobram taxas altíssimas por cada transação",
        ],
        correct: 1,
        feedback:
          "Exato! Usar o dólar como intermediário encarece os produtos e deixa países dependentes das instabilidades da moeda americana, afetando toda a economia global.",
      },
    ],
  },

  /* ══════ FASE 4 ══════ */
  {
    id: 4,
    name: "Fase 4 – Poder Geopolítico",
    icon: "⚔️",
    color: "#9C27B0",
    description:
      "Descubra como as moedas fortes influenciam decisões políticas, econômicas e sociais " +
      "no mundo. Mostre que entende a relação entre moeda e poder!",
    questions: [
      {
        text: "Como países com moedas fortes influenciam decisões internacionais?",
        image: { type: "emoji", content: "🌐" },
        options: [
          "Apenas através de acordos militares",
          "Definindo modas e tendências culturais",
          "Através de sanções econômicas, condições de empréstimos e investimentos globais",
          "Apenas participando de competições esportivas",
        ],
        correct: 2,
        feedback:
          "Correto! Países com moedas fortes influenciam decisões internacionais através de sanções, condições de empréstimos em organismos como FMI e Banco Mundial, e controle de investimentos.",
      },
      {
        text: "Qual é o papel do grupo BRICS em relação à dependência do dólar?",
        image: { type: "emoji", content: "🤝" },
        options: [
          "Adotou o dólar como moeda oficial de todos os países membros",
          "Avalia criar uma moeda comum ou ampliar o uso do yuan para reduzir a dependência do dólar",
          "Proibiu qualquer uso do dólar em seus países",
          "Criou um banco central único para todos os membros",
        ],
        correct: 1,
        feedback:
          "Correto! O BRICS avalia criar uma moeda comum ou ampliar o uso do yuan nas transações internas ao grupo, buscando reduzir a dependência do dólar americano.",
      },
      {
        text: "Em 2023, Brasil e China realizaram uma transação comercial histórica. O que foi diferente?",
        image: { type: "emoji", content: "🇧🇷🇨🇳" },
        options: [
          "Utilizaram uma criptomoeda criada pelos dois países",
          "Fizeram a troca direto em real e yuan, sem usar o dólar como intermediário",
          "Trocaram mercadorias sem usar qualquer moeda (escambo)",
          "Usaram o euro como moeda intermediária pela primeira vez",
        ],
        correct: 1,
        feedback:
          "Exato! Brasil e China realizaram a primeira transação direta em real e yuan, sem usar o dólar como intermediário — uma mudança histórica no comércio internacional.",
      },
      {
        text: "Como a força do dólar e do euro reflete a posição dos EUA e da União Europeia no cenário global?",
        image: { type: "emoji", content: "💪" },
        options: [
          "Não há relação entre força da moeda e posição geopolítica",
          "A força das moedas é apenas reflexo do tamanho geográfico dos países",
          "São símbolos de poder: o dólar confere enorme influência aos EUA; o euro equilibra a atuação europeia frente aos EUA e China",
          "Ambas as moedas são igualmente fortes e têm o mesmo impacto global",
        ],
        correct: 2,
        feedback:
          "Correto! O dólar é a principal moeda de reserva mundial, conferindo grande influência aos EUA. Já o euro fortalece a integração europeia e equilibra a atuação da UE frente a EUA e China.",
      },
      {
        text: "Por que países periféricos ficam 'reféns' dos países centrais mesmo ao comercializar entre si?",
        image: { type: "emoji", content: "⛓️" },
        options: [
          "Porque precisam pedir autorização dos países centrais para exportar",
          "Porque suas mercadorias têm menos qualidade",
          "Porque ainda precisam usar o câmbio em dólar como referência, sofrendo com instabilidades da moeda americana",
          "Porque os países periféricos não têm bancos centrais próprios",
        ],
        correct: 2,
        feedback:
          "Correto! Mesmo nas trocas entre países periféricos, o câmbio utiliza o dólar como referência. Qualquer instabilidade do dólar prejudica essas economias, mantendo a dependência dos países centrais.",
      },
    ],
  },

  /* ══════ FASE 5 ══════ */
  {
    id: 5,
    name: "Fase 5 – Desafio Final",
    icon: "🏆",
    color: "#E63946",
    description:
      "Chegou a hora do grande desafio! Esta fase mistura todos os temas da aula. " +
      "Mostre que você domina Moedas e Economia Global!",
    questions: [
      {
        text: "Qual organismo internacional é diretamente afetado pelo poder dos países com moedas mais fortes?",
        image: { type: "emoji", content: "🏛️" },
        options: ["UNESCO", "OMS", "Banco Mundial e FMI", "UNICEF"],
        correct: 2,
        feedback:
          "Correto! O Banco Mundial e o FMI são diretamente afetados, pois os países com moedas fortes definem regras financeiras, condições de crédito e empréstimos nessas instituições.",
      },
      {
        text: "Por que moedas fortes concentram poder econômico e político em poucos países?",
        image: { type: "emoji", content: "🗺️" },
        options: [
          "Porque esses países têm as maiores populações",
          "Porque influenciam comércio, preços, investimentos e decisões financeiras globais",
          "Porque são os únicos países com petróleo",
          "Porque têm os maiores exércitos do mundo",
        ],
        correct: 1,
        feedback:
          "Exato! Moedas fortes concentram poder porque influenciam o comércio global, os preços internacionais, os fluxos de investimento e as decisões financeiras mundiais.",
      },
      {
        text: "A União Europeia adotou o euro como moeda comum principalmente para:",
        image: { type: "emoji", content: "🇪🇺" },
        options: [
          "Substituir o dólar como principal moeda global",
          "Dificultar o comércio com países fora do bloco",
          "Facilitar o comércio interno entre os países membros e reduzir custos de conversão",
          "Criar uma moeda mais valiosa que o ouro",
        ],
        correct: 2,
        feedback:
          "Correto! A adoção do euro facilitou o comércio interno entre os países da UE, eliminando os custos e complicações da conversão entre diferentes moedas nacionais.",
      },
      {
        text: "Qual das seguintes afirmações sobre o yuan chinês é VERDADEIRA?",
        image: { type: "emoji", content: "🐉" },
        options: [
          "O yuan é a moeda mais usada em reservas internacionais, superando o dólar",
          "Cresce em relevância com a China promovendo seu uso no comércio e investimentos internacionais",
          "O yuan é totalmente livre, sem qualquer controle do governo chinês",
          "O yuan tem valor maior que o dólar e o euro",
        ],
        correct: 1,
        feedback:
          "Correto! O yuan cresce em relevância internacional, com a China promovendo ativamente seu uso no comércio internacional e em investimentos, como parte de sua estratégia geopolítica.",
      },
      {
        text: "Entender a circulação das moedas no mundo ajuda a compreender:",
        image: { type: "emoji", content: "🧠" },
        options: [
          "Apenas como abrir uma conta bancária no exterior",
          "As desigualdades econômicas globais e a relação de dependência entre países",
          "Exclusivamente como calcular impostos de importação",
          "Somente a história das cédulas e moedas físicas",
        ],
        correct: 1,
        feedback:
          "Perfeito! Compreender a circulação das moedas é fundamental para entender as desigualdades econômicas globais, a relação de dependência entre países centrais e periféricos, e como o sistema financeiro mundial funciona.",
      },
    ],
  },
];

/* Constantes do jogo */
const POINTS_PER_CORRECT = 100;
const TIME_LIMIT_SEC     = 20;   // segundos por pergunta
