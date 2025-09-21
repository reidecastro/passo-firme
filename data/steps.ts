// Fix: Provide full content for data/steps.ts with types and data. This file was previously empty or malformed.
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

export interface StepData {
  title: string;
  text: string;
  details: string;
  quiz?: QuizData;
}

export const STEPS_DATA: StepData[] = [
  // Step 1
  {
    title: "Passo 1",
    text: "Admitimos que éramos impotentes perante o álcool, que nossas vidas tinham se tornado incontroláveis.",
    details: `O primeiro passo é o início de uma jornada de transformação. Aqui você aprende a observar, sem julgamento, como o álcool tem impactado sua vida. Muitas vezes, reconhecer os prejuízos que a bebida trouxe — seja na saúde, nas relações ou no trabalho — é um ato de coragem. É o momento de tirar o peso da negação e enxergar a realidade com clareza.

Admitir que existe um problema não significa se culpar ou se sentir derrotado. Ao contrário, é um gesto de força e maturidade. É quando você decide assumir o controle da sua própria história, sem deixar que a bebida dite os rumos da sua vida. Esse passo é sobre se olhar no espelho e dizer: "Eu mereço algo melhor".

A partir daqui, você terá ferramentas para refletir sobre episódios em que o álcool trouxe consequências negativas. Você poderá anotar essas situações e, ao revisitar esses registros, enxergar seu progresso ao longo do tempo. Este passo é a base sólida para os próximos, pois só podemos construir um futuro diferente quando aceitamos onde estamos hoje.`,
    quiz: {
      title: "Quiz – Passo 1: Reconhecendo o problema",
      questions: [
        {
          question: "O que significa admitir o problema com o álcool?",
          options: [
            "Que a pessoa é fraca",
            "Que a pessoa não tem solução",
            "Que a pessoa teve coragem de reconhecer a realidade",
            "Que a pessoa deve se culpar"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "Por que o reconhecimento é importante?",
          options: [
            "Porque é o fim da jornada",
            "Porque permite construir um futuro diferente a partir da aceitação",
            "Porque obriga a esquecer o passado",
            "Porque garante que nunca haverá recaídas"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que este passo convida você a fazer?",
          options: [
            "Esconder os episódios relacionados ao álcool",
            "Registrar situações em que o álcool trouxe dificuldades",
            "Fingir que não houve impacto",
            "Comparar sua vida com a de outras pessoas"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "Qual é a mensagem central do Passo 1?",
          options: [
            "Você não tem saída",
            "O problema deve ser negado",
            "Você deve sentir vergonha",
            "O reconhecimento é o primeiro ato de coragem para mudar"
          ],
          correctAnswerIndex: 3,
        }
      ],
    },
  },
  // Step 2
  {
    title: "Passo 2",
    text: "Viemos a acreditar que um Poder superior a nós mesmos poderia devolver-nos à sanidade.",
    details: `No segundo passo, você é convidado a acreditar que existe uma força maior do que a sua própria vontade, capaz de apoiar sua recuperação. Essa força não precisa estar ligada a religião obrigatoriamente — pode ser fé em algo maior, confiança em pessoas que querem seu bem ou até mesmo no processo de mudança que você está iniciando. O importante é não se sentir sozinho nessa caminhada.

Reconhecer que precisamos de ajuda é libertador. Isso significa abrir espaço para o apoio de familiares, amigos, grupos ou até mesmo do próprio aplicativo. Ao aceitar essa rede de suporte, você ganha mais energia e esperança para enfrentar os desafios que surgirem no caminho da sobriedade.

Este passo reforça que ninguém vence o alcoolismo apenas pela força de vontade isolada. Confiar em algo maior dá equilíbrio e esperança para persistir. É o momento de deixar entrar luz, esperança e motivação no seu processo, lembrando sempre que pedir e aceitar ajuda é parte da força e não da fraqueza. 💚`,
    quiz: {
        title: "Quiz – Passo 2: Acreditando em uma nova força",
        questions: [
          {
            question: "O que significa o “algo maior” citado no Passo 2?",
            options: [
                "Apenas religião específica",
                "Uma força, rede de apoio ou fé no processo de mudança",
                "Apenas força de vontade pessoal",
                "Algo impossível de alcançar"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Por que reconhecer a necessidade de ajuda é importante?",
            options: [
                "Porque mostra fraqueza",
                "Porque é um sinal de desistência",
                "Porque abre espaço para receber apoio e ganhar esperança",
                "Porque significa que você não pode tentar sozinho"
            ],
            correctAnswerIndex: 2,
          },
          {
            question: "O que o Passo 2 ensina sobre enfrentar o alcoolismo?",
            options: [
                "Que só a força individual basta",
                "Que confiar em algo maior ajuda a manter equilíbrio e esperança",
                "Que é preciso negar os problemas",
                "Que não existe saída prática"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Qual é a mensagem principal do Passo 2?",
            options: [
                "Aceitar ajuda é parte da força, não da fraqueza",
                "Você deve lutar completamente sozinho",
                "A mudança é impossível sem perfeição",
                "O apoio externo não é necessário"
            ],
            correctAnswerIndex: 0,
          }
        ],
      },
  },
  // Step 3
  {
    title: "Passo 3",
    text: "Decidimos entregar nossa vontade e nossas vidas aos cuidados de um Poder Superior, como nós O concebemos.",
    details: `O terceiro passo é sobre tomar a decisão de confiar e entregar o controle a algo maior do que nós. Depois de reconhecer o problema e acreditar em uma nova força, chega o momento de agir com humildade: entender que não precisamos resolver tudo sozinhos, nem carregar todo o peso da recuperação apenas com nossas mãos.

Decidir entregar o controle não significa desistir da própria vida, mas sim aceitar que precisamos de apoio para seguir em frente. É abrir mão da ilusão de que conseguimos controlar o álcool e admitir que há situações em que precisamos confiar no processo, nas pessoas que nos apoiam e na força que nos guia.

Este passo é um ato de confiança e coragem. Ele representa uma escolha consciente: deixar que a ajuda entre, acreditar que o caminho está sendo construído e permitir que a mudança aconteça. Ao dar esse passo, você se abre para viver com mais leveza, paz e clareza. 💚`,
    quiz: {
        title: "Quiz – Passo 3: Decidindo entregar o controle",
        questions: [
          {
            question: "O que significa “entregar o controle” no Passo 3?",
            options: [
                "Desistir da vida",
                "Reconhecer que não precisa enfrentar tudo sozinho",
                "Negar os problemas",
                "Deixar de assumir responsabilidades"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Por que este passo é considerado um ato de coragem?",
            options: [
                "Porque exige esconder as dificuldades",
                "Porque mostra que a pessoa não tem escolha",
                "Porque é uma decisão consciente de confiar e permitir ajuda",
                "Porque garante que nunca mais haverá recaídas"
            ],
            correctAnswerIndex: 2,
          },
          {
            question: "O que o Passo 3 ensina sobre lidar com o álcool?",
            options: [
                "Que é possível controlar totalmente o uso com força de vontade",
                "Que devemos negar os impactos do álcool",
                "Que não precisamos tentar controlar algo que já fugiu do nosso domínio",
                "Que só existe um único caminho para todos"
            ],
            correctAnswerIndex: 2,
          },
          {
            question: "Qual é a principal mensagem do Passo 3?",
            options: [
                "Abrir mão do orgulho e confiar em algo maior para guiar a recuperação",
                "Não pedir ajuda e seguir sozinho",
                "O álcool pode ser controlado com disciplina rígida",
                "Entregar o controle significa desistir de viver"
            ],
            correctAnswerIndex: 0,
          }
        ],
      },
  },
  // Step 4
  {
    title: "Passo 4",
    text: "Fizemos um minucioso e destemido inventário moral de nós mesmos.",
    details: `O quarto passo é um convite para a autorreflexão. Aqui, você será guiado a olhar para dentro de si e fazer um inventário pessoal, reconhecendo suas atitudes, sentimentos e comportamentos. Não se trata de julgar ou se culpar, mas de compreender a si mesmo de forma verdadeira.

Esse inventário é uma oportunidade de perceber como o álcool influenciou sua vida, suas relações e até mesmo suas escolhas. Ao colocar no papel suas experiências, você passa a enxergar com mais clareza os padrões que se repetem e os impactos que precisam ser transformados.

A honestidade é a chave desse passo. É um momento de coragem e transparência consigo mesmo, em que a sinceridade abre espaço para o autoconhecimento e a libertação. O inventário pessoal é um mapa que ajuda a guiar suas próximas decisões no caminho da recuperação. 💚`,
    quiz: {
      title: "Quiz – Passo 4: Fazendo um inventário de si mesmo",
      questions: [
          {
            question: "O que significa “inventário pessoal” no Passo 4?",
            options: [
                "Listar os bens materiais que possui",
                "Fazer uma análise honesta das próprias atitudes e sentimentos",
                "Organizar contas financeiras",
                "Revisar somente momentos positivos da vida"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Qual é o objetivo principal desse passo?",
            options: [
                "Julgar a si mesmo com severidade",
                "Negar os erros cometidos",
                "Compreender padrões e impactos do álcool na vida",
                "Esquecer o passado completamente"
            ],
            correctAnswerIndex: 2,
          },
          {
            question: "O que deve guiar o inventário pessoal?",
            options: [
                "Orgulho e autoproteção",
                "Honestidade e sinceridade",
                "Medo de enfrentar a verdade",
                "Comparação com outras pessoas"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Por que o inventário pessoal é importante na recuperação?",
            options: [
                "Porque ajuda a esconder os erros",
                "Porque garante que não haverá recaídas",
                "Porque revela padrões que precisam ser transformados",
                "Porque substitui todos os outros passos do processo"
            ],
            correctAnswerIndex: 2,
          }
      ],
    },
  },
  // Step 5
  {
    title: "Passo 5",
    text: "Admitimos a Deus, a nós mesmos e a outro ser humano a natureza exata de nossas falhas.",
    details: `O quinto passo é um momento de abertura e humildade. Depois de refletir sobre si mesmo, chega a hora de compartilhar suas falhas com alguém de confiança e, principalmente, admitir essas verdades para si mesmo. Essa partilha não é um fardo, mas um ato de libertação.

Ao colocar em palavras aquilo que antes era guardado em silêncio, você transforma a dor em força. O que antes era segredo deixa de ter poder sobre você. Esse exercício cria espaço para relacionamentos mais sinceros e para uma conexão maior com quem pode apoiar sua jornada.

Esse passo mostra que não precisamos enfrentar tudo sozinhos. A coragem de admitir nossas falhas constrói pontes de confiança e nos aproxima da mudança que tanto buscamos. 💚`,
    quiz: {
      title: "Quiz – Passo 5: Admitindo a verdade",
      questions: [
        {
          question: "Qual é o principal objetivo do Passo 5?",
          options: [
            "Esconder os erros dos outros",
            "Admitir as falhas para si mesmo e para alguém de confiança",
            "Esquecer o passado completamente",
            "Criar desculpas para os erros cometidos"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que acontece quando você compartilha suas falhas em palavras?",
          options: [
            "Elas perdem o poder sobre você",
            "Elas aumentam o sentimento de culpa",
            "Você se afasta das pessoas",
            "Você passa a evitar mudanças"
          ],
          correctAnswerIndex: 0,
        },
        {
          question: "Por que esse passo é considerado um ato de libertação?",
          options: [
            "Porque elimina todos os problemas de imediato",
            "Porque permite esconder a dor",
            "Porque abre espaço para relacionamentos mais sinceros",
            "Porque substitui todos os passos anteriores"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "O que a coragem de admitir falhas ajuda a construir?",
          options: [
            "Pontes de confiança e proximidade com a mudança",
            "Barreiras emocionais mais fortes",
            "Isolamento social",
            "Apenas memórias negativas"
          ],
          correctAnswerIndex: 0,
        }
      ],
    },
  },
  // Step 6
  {
    title: "Passo 6",
    text: "Estávamos inteiramente prontos para que Deus removesse todos esses defeitos de caráter.",
    details: `O sexto passo representa a disposição em mudar de verdade. Aqui, o foco é estar pronto para deixar para trás os defeitos de caráter e os padrões de comportamento que já não servem mais. Essa não é uma etapa de perfeição, mas de abertura para a transformação.

Estar pronto significa aceitar que a mudança é necessária e possível. Não se trata de se tornar alguém completamente diferente da noite para o dia, mas de permitir que o processo de recuperação vá moldando uma versão mais leve e consciente de si mesmo.

Esse passo fortalece a esperança de que é possível viver sem o peso do passado. A disposição em mudar abre espaço para novas atitudes, novos relacionamentos e uma vida mais equilibrada e saudável. 💚`,
    quiz: {
      title: "Quiz – Passo 6: Prontos para mudar",
      questions: [
        {
          question: "O que significa estar “pronto para mudar” no Passo 6?",
          options: [
            "Esperar que tudo mude sozinho",
            "Estar aberto a deixar para trás defeitos de caráter",
            "Tornar-se perfeito imediatamente",
            "Evitar lidar com comportamentos nocivos"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que estar pronto realmente representa?",
          options: [
            "Aceitar a necessidade de transformação",
            "Negar que existem problemas",
            "Substituir todos os erros por qualidades de uma só vez",
            "Esquecer completamente o passado"
          ],
          correctAnswerIndex: 0,
        },
        {
          question: "Qual é o foco principal desse passo?",
          options: [
            "Viver preso ao que já aconteceu",
            "Abrir-se para a transformação pessoal",
            "Comparar-se com outras pessoas",
            "Acumular novas responsabilidades"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que a disposição em mudar pode trazer para a vida?",
          options: [
            "Novas atitudes e equilíbrio saudável",
            "Mais peso do passado",
            "Isolamento emocional",
            "A certeza de perfeição imediata"
          ],
          correctAnswerIndex: 0,
        }
      ],
    },
  },
  // Step 7
  {
    title: "Passo 7",
    text: "Humildemente pedimos a Ele que removesse nossas imperfeições.",
    details: `O sétimo passo é um exercício de humildade e confiança. Aqui, reconhecemos que sozinhos não conseguimos eliminar todos os defeitos de caráter e pedimos força para lidar com eles. Esse pedido não é sinal de fraqueza, mas de sabedoria em aceitar apoio.

Ao admitir nossas limitações, abrimos espaço para que a mudança aconteça de forma mais leve. Esse passo nos lembra que não precisamos carregar tudo sozinhos — pedir ajuda é parte essencial do processo de cura e de fortalecimento.

Humildade é compreender que a recuperação é um caminho de aprendizado contínuo. Quando pedimos ajuda com sinceridade, damos um passo em direção a uma vida mais equilibrada e alinhada com nossos valores. 💚`,
    quiz: {
      title: "Quiz – Passo 7: Humildemente pedindo ajuda",
      questions: [
        {
          question: "O que significa humildade no contexto do Passo 7?",
          options: [
            "Acreditar que não precisamos de ninguém",
            "Reconhecer nossas limitações e pedir apoio",
            "Esconder os defeitos de caráter",
            "Evitar enfrentar os problemas"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "Por que pedir ajuda não é sinal de fraqueza?",
          options: [
            "Porque mostra sabedoria em aceitar apoio",
            "Porque elimina automaticamente todos os problemas",
            "Porque evita a necessidade de reflexão",
            "Porque torna a recuperação imediata"
          ],
          correctAnswerIndex: 0,
        },
        {
          question: "O que acontece quando admitimos nossas limitações?",
          options: [
            "Abrimos espaço para mudanças mais leves",
            "Ficamos mais isolados",
            "Esquecemos nossa responsabilidade",
            "Ganhamos perfeição instantânea"
          ],
          correctAnswerIndex: 0,
        },
        {
          question: "Qual é o impacto de pedir ajuda com sinceridade?",
          options: [
            "Avançar para uma vida mais equilibrada",
            "Perder o controle da recuperação",
            "Depender apenas dos outros",
            "Evitar lidar com valores pessoais"
          ],
          correctAnswerIndex: 0,
        }
      ],
    },
  },
  // Step 8
  {
    title: "Passo 8",
    text: "Fizemos uma lista de todas as pessoas que prejudicamos e nos dispusemos a fazer reparações a todas elas.",
    details: `O oitavo passo é sobre assumir a responsabilidade e se preparar para a reconciliação. Aqui, o foco se volta para as outras pessoas e para o impacto que suas ações tiveram na vida delas. Fazer essa lista não é um exercício de culpa, mas de consciência e empatia.

Ao listar quem foi prejudicado, você começa a enxergar as consequências dos seus atos de forma clara. Esse processo ajuda a dissolver o ressentimento e a construir a disposição para consertar os erros. É uma preparação emocional e prática para o próximo passo.

A disposição em reparar os danos é um sinal de maturidade e de um desejo genuíno de viver de forma mais honesta e respeitosa. Este é o momento de planejar como abordar as pessoas, sempre com o objetivo de curar, e não de causar mais dor. 💚`,
    quiz: {
      title: "Quiz – Passo 8: Preparando a reparação",
      questions: [
        {
          question: "Qual é o foco principal do Passo 8?",
          options: [
            "Sentir culpa pelos erros do passado",
            "Listar pessoas que prejudicamos e se dispor a reparar os danos",
            "Esquecer as pessoas que magoamos",
            "Pedir que os outros se desculpem primeiro"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "Fazer a lista é um exercício de:",
          options: [
            "Punição e vergonha",
            "Consciência e empatia",
            "Negação e esquecimento",
            "Justificação dos próprios atos"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que este passo ajuda a dissolver?",
          options: [
            "A responsabilidade pessoal",
            "A necessidade de ajuda",
            "O ressentimento",
            "As boas memórias"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "A disposição em reparar os danos é um sinal de:",
          options: [
            "Fraqueza",
            "Maturidade e desejo de viver honestamente",
            "Que a recuperação está completa",
            "Submissão"
          ],
          correctAnswerIndex: 1,
        }
      ],
    },
  },
  // Step 9
  {
    title: "Passo 9",
    text: "Fizemos reparações diretas a tais pessoas sempre que possível, exceto quando fazê-lo pudesse prejudicá-las ou a outros.",
    details: `O nono passo é a ação de reparar os danos. Depois de se preparar, é hora de agir com coragem e humildade para consertar os erros do passado. Fazer reparações significa pedir desculpas, assumir a responsabilidade e, quando possível, corrigir o que foi feito de errado.

Este passo exige discernimento. A regra principal é não causar mais prejuízos. Se a sua reparação puder machucar a outra pessoa, ou terceiros, é melhor buscar outra forma de lidar com a situação, talvez com a ajuda de um padrinho ou terapeuta.

Reparar os danos liberta do peso da culpa e da vergonha. É um passo que fortalece a autoestima e restaura a confiança nos relacionamentos. Cada reparação feita é uma ponte reconstruída em direção a uma vida mais íntegra e pacífica. 💚`,
    quiz: {
        title: "Quiz – Passo 9: Ação de reparar",
        questions: [
          {
            question: "O que significa fazer uma reparação direta?",
            options: [
              "Apenas enviar uma mensagem",
              "Agir com coragem para consertar um erro, assumindo a responsabilidade",
              "Esperar que a outra pessoa esqueça",
              "Dar um presente para compensar"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Quando você deve evitar fazer uma reparação direta?",
            options: [
              "Quando for desconfortável para você",
              "Quando puder prejudicar a outra pessoa ou terceiros",
              "Quando você não sentir vontade",
              "Sempre deve ser feito, não importa o quê"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "Qual é o principal benefício de reparar os danos?",
            options: [
              "Garantir o perdão da outra pessoa",
              "Libertar-se do peso da culpa e fortalecer a autoestima",
              "Mostrar que você estava certo o tempo todo",
              "Apagar o passado completamente"
            ],
            correctAnswerIndex: 1,
          },
          {
            question: "O que este passo exige, além de coragem?",
            options: [
              "Impulsividade",
              "Discernimento para não causar mais danos",
              "Aprovação de todos",
              "Perfeição na abordagem"
            ],
            correctAnswerIndex: 1,
          },
        ],
      },
  },
  // Step 10
  {
    title: "Passo 10",
    text: "Continuamos a fazer o inventário pessoal e, quando estávamos errados, admitíamos prontamente.",
    details: `O Passo 10 é sobre manutenção e crescimento contínuo. A recuperação não é um evento único, mas um processo diário. Este passo ensina a prática da autoavaliação contínua, para que você possa lidar com os problemas à medida que surgem e manter seu equilíbrio emocional e espiritual.

Continuar o inventário pessoal significa estar atento aos seus pensamentos, sentimentos e ações no dia a dia. Quando você comete um erro, a prática é admiti-lo prontamente, sem deixar que o orgulho ou o medo o impeçam. Isso evita que pequenos deslizes se tornem grandes problemas e fortalece sua integridade.

Este passo é uma ferramenta poderosa para viver o presente com mais consciência. Ao invés de acumular ressentimentos ou culpas, você aprende a resolver as coisas na hora. É um compromisso diário com a honestidade e a humildade, que solidifica as bases para uma sobriedade duradoura e serena. 💚`,
    quiz: {
      title: "Quiz – Passo 10: Mantendo o progresso",
      questions: [
        {
          question: "Qual é o objetivo principal do Passo 10?",
          options: [
            "Focar apenas nos erros do passado",
            "Praticar a autoavaliação contínua e a manutenção diária",
            "Atingir a perfeição e nunca mais errar",
            "Fazer um inventário apenas uma vez por ano"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "Como o Passo 10 vê a recuperação?",
          options: [
            "Como um destino final",
            "Como algo que termina após os 12 passos",
            "Como um processo diário e contínuo",
            "Como uma competição"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "O que se deve fazer ao perceber que cometeu um erro?",
          options: [
            "Esconder para evitar conflito",
            "Culpar outra pessoa",
            "Admitir prontamente",
            "Esperar que ninguém perceba"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "Qual é o benefício de admitir os erros prontamente?",
          options: [
            "Evita que pequenos problemas se tornem grandes",
            "Mostra que você é fraco",
            "Garante que você nunca mais errará",
            "É uma forma de punição"
          ],
          correctAnswerIndex: 0,
        }
      ],
    },
  },
  // Step 11
  {
    title: "Passo 11",
    text: "Procuramos, através da prece e da meditação, melhorar nosso contato consciente com Deus, como nós O concebemos, rogando apenas o conhecimento de Sua vontade para conosco e forças para realizar essa vontade.",
    details: `O décimo primeiro passo convida você a aprofundar sua jornada espiritual, usando a prece e a meditação como ferramentas para se conectar com seu Poder Superior. Não se trata de seguir uma religião específica, mas de encontrar um momento de silêncio e paz para ouvir sua voz interior e buscar orientação.

A prece, neste contexto, é uma conversa sincera com essa força maior. É o momento de expressar suas esperanças, medos e gratidão. A meditação, por outro lado, é o exercício de aquietar a mente para receber clareza e serenidade. Juntas, essas práticas ajudam a diminuir a ansiedade e a fortalecer sua confiança no processo de recuperação.

O objetivo não é pedir soluções mágicas ou ganhos materiais, mas sim buscar o conhecimento da Sua vontade para você e a força necessária para seguir esse caminho. É um passo de entrega e confiança, que alinha suas ações com um propósito maior e traz um profundo sentimento de paz interior. 💚`,
    quiz: {
      title: "Quiz – Passo 11: Conexão e serenidade",
      questions: [
        {
          question: "Qual é o principal objetivo da prece e da meditação no Passo 11?",
          options: [
            "Pedir para que os problemas desapareçam",
            "Melhorar a conexão consciente com um Poder Superior para obter orientação",
            "Substituir o apoio de outras pessoas",
            "Tornar-se uma pessoa religiosa"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "Ao orar, o que este passo sugere que se peça?",
          options: [
            "Riqueza material e sucesso",
            "Controle sobre os outros",
            "Conhecimento sobre o caminho certo e força para segui-lo",
            "Que o passado seja apagado"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "Como a meditação ajuda no processo de recuperação?",
          options: [
            "Aquietando a mente para receber clareza e serenidade",
            "Aumentando a ansiedade sobre o futuro",
            "Fazendo com que você ignore seus sentimentos",
            "Resolvendo todos os problemas externos instantaneamente"
          ],
          correctAnswerIndex: 0,
        },
        {
          question: "Qual é a mensagem central do Passo 11?",
          options: [
            "A recuperação depende apenas da sua força de vontade",
            "A espiritualidade é a única resposta para tudo",
            "A busca por orientação e força através da conexão espiritual traz paz",
            "Você precisa seguir uma religião específica para se recuperar"
          ],
          correctAnswerIndex: 2,
        }
      ],
    },
  },
  // Step 12
  {
    title: "Passo 12",
    text: "Tendo experimentado um despertar espiritual como resultado destes passos, procuramos levar esta mensagem a outros adictos e praticar estes princípios em todas as nossas atividades.",
    details: `O décimo segundo passo é a culminação da sua jornada e o início de uma nova forma de viver. O "despertar espiritual" não é um evento místico, mas uma profunda mudança de perspectiva. É enxergar a vida com mais gratidão, serenidade e propósito.

Levar a mensagem a outros não significa pregar, mas compartilhar sua própria experiência, força e esperança. Ao ajudar alguém que ainda sofre, você reforça sua própria recuperação e dá um novo significado à sua luta. O serviço é uma das mais poderosas ferramentas para manter a sobriedade.

Praticar estes princípios em todas as nossas atividades é o verdadeiro teste. Significa levar a honestidade, a humildade, a empatia e a responsabilidade para o seu trabalho, sua família e sua comunidade. A recuperação deixa de ser um conjunto de regras e se torna a sua maneira de ser. É viver uma vida autêntica e plena, um dia de cada vez. 💚`,
    quiz: {
      title: "Quiz – Passo 12: Vivendo a recuperação",
      questions: [
        {
          question: "O que é o 'despertar espiritual' mencionado no Passo 12?",
          options: [
            "Um evento mágico e instantâneo",
            "Tornar-se perfeito e sem falhas",
            "Uma profunda mudança de perspectiva e atitude perante a vida",
            "A obrigação de seguir uma religião"
          ],
          correctAnswerIndex: 2,
        },
        {
          question: "Como se deve 'levar a mensagem' a outros?",
          options: [
            "Forçando-os a seguir os 12 passos",
            "Compartilhando a própria experiência, força e esperança",
            "Pregando sobre suas crenças pessoais",
            "Mantendo a própria recuperação em segredo"
          ],
          correctAnswerIndex: 1,
        },
        {
          question: "O que significa 'praticar estes princípios em todas as nossas atividades'?",
          options: [
            "Aplicar os princípios apenas em reuniões de apoio",
            "Tornar-se uma pessoa rígida e julgadora",
            "Esquecer os princípios na vida cotidiana",
            "Integrar honestidade, humildade e responsabilidade no trabalho, na família e na comunidade"
          ],
          correctAnswerIndex: 3,
        },
        {
          question: "Qual é a mensagem central do Passo 12?",
          options: [
            "Que a jornada de recuperação finalmente terminou",
            "Que a recuperação se fortalece através do serviço aos outros e da vivência dos princípios no dia a dia",
            "Que agora você está curado e não precisa mais se preocupar",
            "Que você deve julgar aqueles que ainda não se recuperaram"
          ],
          correctAnswerIndex: 1,
        }
      ],
    },
  },
];