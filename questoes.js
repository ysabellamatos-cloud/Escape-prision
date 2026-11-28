const banco = [
  [
    {
      "enunciado": "Uma guarita oferece 3 caminhos até o pátio e, de lá, 4 caminhos até a saída. Quantos trajetos completos existem?",
      "resposta": 12,
      "resolucao": "3 × 4 = 12",
      "dica": "Multiplique as opções de cada trecho.",
      "alternativas": [
        10,
        12,
        15,
        24
      ]
    },
    {
      "enunciado": "O uniforme pode ter 4 cores de camisa e 3 cores de calça. Quantos uniformes diferentes podem ser montados?",
      "resposta": 12,
      "resolucao": "4 × 3 = 12",
      "dica": "Escolha uma peça de cada tipo.",
      "alternativas": [
        9,
        10,
        12,
        14
      ]
    },
    {
      "enunciado": "Uma porta aceita um código com uma letra entre A, B, C e um número de 0 a 9. Quantos códigos existem?",
      "resposta": 30,
      "resolucao": "3 × 10 = 30",
      "dica": "Conte as opções de cada posição.",
      "alternativas": [
        15,
        28,
        30,
        32
      ]
    },
    {
      "enunciado": "Há 5 saídas no térreo e 3 no primeiro andar. Escolhendo apenas uma saída, quantas opções existem?",
      "resposta": 8,
      "resolucao": "5 + 3 = 8",
      "dica": "As alternativas são excludentes.",
      "alternativas": [
        7,
        8,
        9,
        10
      ]
    },
    {
      "enunciado": "Um kit contém uma lanterna entre 2 modelos, uma bateria entre 3 e uma bolsa entre 2. Quantos kits existem?",
      "resposta": 12,
      "resolucao": "2 × 3 × 2 = 12",
      "dica": "Multiplique as três escolhas.",
      "alternativas": [
        6,
        9,
        12,
        14
      ]
    },
    {
      "enunciado": "Um elevador atende 4 andares, cada um com 2 corredores. Quantos pares de andar e corredor existem?",
      "resposta": 8,
      "resolucao": "4 × 2 = 8",
      "dica": "Escolha primeiro o andar.",
      "alternativas": [
        4,
        6,
        8,
        11
      ]
    },
    {
      "enunciado": "Uma fechadura tem dois botões, cada um com 5 posições. Quantas configurações existem, permitindo repetir posições?",
      "resposta": 25,
      "resolucao": "5 × 5 = 25",
      "dica": "Cada botão é independente.",
      "alternativas": [
        23,
        24,
        25,
        26
      ]
    },
    {
      "enunciado": "O mapa oferece 2 rotas diretas ou 3 rotas por um túnel. Quantas rotas diferentes existem?",
      "resposta": 5,
      "resolucao": "2 + 3 = 5",
      "dica": "Some as alternativas.",
      "alternativas": [
        2,
        5,
        7,
        8
      ]
    },
    {
      "enunciado": "Uma mensagem usa uma de 4 letras e um de 6 símbolos. Quantas mensagens de dois caracteres nessa ordem existem?",
      "resposta": 24,
      "resolucao": "4 × 6 = 24",
      "dica": "A ordem dos tipos é fixa.",
      "alternativas": [
        18,
        24,
        26,
        48
      ]
    },
    {
      "enunciado": "Um armário tem 3 prateleiras com 5 caixas distintas em cada uma. Quantas caixas podem ser escolhidas?",
      "resposta": 15,
      "resolucao": "3 × 5 = 15",
      "dica": "Conte todas as caixas.",
      "alternativas": [
        7,
        14,
        15,
        30
      ]
    }
  ],
  [
    {
      "enunciado": "Três guardas distintos devem ocupar três postos numerados. De quantas maneiras podem ser distribuídos?",
      "resposta": 6,
      "resolucao": "3! = 6",
      "dica": "As opções diminuem a cada posto.",
      "alternativas": [
        4,
        6,
        7,
        12
      ]
    },
    {
      "enunciado": "Quatro chaves diferentes serão penduradas em uma fila. Quantas ordens são possíveis?",
      "resposta": 24,
      "resolucao": "4! = 24",
      "dica": "Todas as chaves são usadas.",
      "alternativas": [
        18,
        22,
        24,
        25
      ]
    },
    {
      "enunciado": "Quantos anagramas distintos podem ser feitos com a palavra OVO?",
      "resposta": 3,
      "resolucao": "3!/2! = 3",
      "dica": "A letra O aparece duas vezes.",
      "alternativas": [
        1,
        3,
        4,
        5
      ]
    },
    {
      "enunciado": "Cinco cartões distintos precisam ser organizados em uma sequência. Quantas sequências existem?",
      "resposta": 120,
      "resolucao": "5! = 120",
      "dica": "Multiplique de 5 até 1.",
      "alternativas": [
        60,
        120,
        150,
        240
      ]
    },
    {
      "enunciado": "Quantas sequências diferentes existem com as letras A, A, B, B?",
      "resposta": 6,
      "resolucao": "4!/(2! × 2!) = 6",
      "dica": "Desconte as duas repetições.",
      "alternativas": [
        3,
        6,
        7,
        9
      ]
    },
    {
      "enunciado": "Quatro alarmes diferentes serão testados em sequência, mas o vermelho deve ser o primeiro. Quantas ordens existem?",
      "resposta": 6,
      "resolucao": "3! = 6",
      "dica": "Fixe o vermelho e organize os demais.",
      "alternativas": [
        3,
        6,
        7,
        12
      ]
    },
    {
      "enunciado": "Quantos anagramas distintos existem para a palavra ARARA?",
      "resposta": 10,
      "resolucao": "5!/(3! × 2!) = 10",
      "dica": "Conte as ocorrências de A e R.",
      "alternativas": [
        9,
        10,
        11,
        12
      ]
    },
    {
      "enunciado": "Dois livros iguais de capa rosa e um livro azul serão colocados lado a lado. Quantas ordens visuais existem?",
      "resposta": 3,
      "resolucao": "3!/2! = 3",
      "dica": "Trocar livros iguais não muda a ordem.",
      "alternativas": [
        1,
        2,
        3,
        6
      ]
    },
    {
      "enunciado": "Seis fichas distintas serão alinhadas, com uma ficha específica sempre no final. Quantas ordens existem?",
      "resposta": 120,
      "resolucao": "5! = 120",
      "dica": "A última posição já está ocupada.",
      "alternativas": [
        90,
        119,
        120,
        240
      ]
    },
    {
      "enunciado": "Quantas ordens diferentes existem para três luzes rosas iguais e uma branca?",
      "resposta": 4,
      "resolucao": "4!/3! = 4",
      "dica": "Pense na posição da luz branca.",
      "alternativas": [
        2,
        3,
        4,
        5
      ]
    }
  ],
  [
    {
      "enunciado": "Entre 5 agentes, escolha um líder e um vice, sem acumular cargos. Quantas escolhas existem?",
      "resposta": 20,
      "resolucao": "5 × 4 = 20",
      "dica": "Os cargos são diferentes.",
      "alternativas": [
        15,
        18,
        19,
        20
      ]
    },
    {
      "enunciado": "Um código usa três dígitos distintos escolhidos de 1 a 5. Quantos códigos existem?",
      "resposta": 60,
      "resolucao": "5 × 4 × 3 = 60",
      "dica": "Não repita dígitos.",
      "alternativas": [
        30,
        60,
        75,
        120
      ]
    },
    {
      "enunciado": "Há 6 ferramentas diferentes. Escolha duas para levar, sem importar a ordem. Quantos pares existem?",
      "resposta": 15,
      "resolucao": "6 × 5 / 2 = 15",
      "dica": "Cada par seria contado duas vezes.",
      "alternativas": [
        13,
        15,
        16,
        17
      ]
    },
    {
      "enunciado": "Quatro corredores disputam primeiro e segundo lugar. Quantos resultados são possíveis sem empate?",
      "resposta": 12,
      "resolucao": "4 × 3 = 12",
      "dica": "As posições são diferentes.",
      "alternativas": [
        6,
        10,
        11,
        12
      ]
    },
    {
      "enunciado": "Escolha três entre cinco cartões distintos, sem importar a ordem. Quantos grupos existem?",
      "resposta": 10,
      "resolucao": "5 × 4 × 3 / 6 = 10",
      "dica": "Divida pelas ordens internas do grupo.",
      "alternativas": [
        5,
        8,
        10,
        20
      ]
    },
    {
      "enunciado": "Uma senha de duas letras distintas usa A, B, C, D. Quantas senhas começam com A?",
      "resposta": 3,
      "resolucao": "1 × 3 = 3",
      "dica": "A primeira letra está fixa.",
      "alternativas": [
        3,
        4,
        5,
        6
      ]
    },
    {
      "enunciado": "Sete sensores distintos estão disponíveis. Quantos pares podem ser selecionados para teste simultâneo?",
      "resposta": 21,
      "resolucao": "7 × 6 / 2 = 21",
      "dica": "A ordem não importa.",
      "alternativas": [
        20,
        21,
        22,
        26
      ]
    },
    {
      "enunciado": "Um painel tem 4 cores disponíveis. Quantas sequências de três cores existem se repetições são permitidas?",
      "resposta": 64,
      "resolucao": "4³ = 64",
      "dica": "Cada posição tem quatro opções.",
      "alternativas": [
        48,
        63,
        64,
        65
      ]
    },
    {
      "enunciado": "De seis pessoas, escolha um operador, um vigia e um mensageiro, todos diferentes. Quantas equipes com cargos existem?",
      "resposta": 120,
      "resolucao": "6 × 5 × 4 = 120",
      "dica": "Cada cargo reduz as opções.",
      "alternativas": [
        60,
        118,
        120,
        240
      ]
    },
    {
      "enunciado": "Uma equipe de quatro pessoas será escolhida entre seis, sem cargos. Quantas equipes existem?",
      "resposta": 15,
      "resolucao": "C(6,4) = 15",
      "dica": "Escolher quatro equivale a excluir duas.",
      "alternativas": [
        12,
        15,
        17,
        30
      ]
    }
  ],
  [
    {
      "enunciado": "Cinco chaves distintas serão alinhadas, com duas chaves específicas sempre juntas. Quantas ordens existem?",
      "resposta": 48,
      "resolucao": "4! × 2 = 48",
      "dica": "Trate as duas chaves como um bloco.",
      "alternativas": [
        36,
        46,
        48,
        60
      ]
    },
    {
      "enunciado": "Uma senha de três dígitos distintos usa 0 a 4 e não pode começar com zero. Quantas senhas existem?",
      "resposta": 48,
      "resolucao": "4 × 4 × 3 = 48",
      "dica": "Restrinja a primeira posição.",
      "alternativas": [
        24,
        48,
        49,
        50
      ]
    },
    {
      "enunciado": "Escolha dois técnicos entre quatro e um vigia entre três. Quantas equipes existem?",
      "resposta": 18,
      "resolucao": "C(4,2) × 3 = 18",
      "dica": "Combine escolhas de grupos distintos.",
      "alternativas": [
        14,
        18,
        20,
        36
      ]
    },
    {
      "enunciado": "Quantos anagramas de CASA começam com C?",
      "resposta": 3,
      "resolucao": "3!/2! = 3",
      "dica": "Fixe C e organize A, S, A.",
      "alternativas": [
        2,
        3,
        5,
        6
      ]
    },
    {
      "enunciado": "De cinco agentes, escolha três, incluindo obrigatoriamente Ana. Quantos grupos existem?",
      "resposta": 6,
      "resolucao": "C(4,2) = 6",
      "dica": "Ana já ocupa uma vaga.",
      "alternativas": [
        3,
        4,
        6,
        8
      ]
    },
    {
      "enunciado": "Quatro pessoas distintas devem ficar em fila. Duas pessoas específicas não podem ficar juntas. Quantas filas existem?",
      "resposta": 12,
      "resolucao": "4! − 3! × 2 = 12",
      "dica": "Subtraia as filas com a dupla junta.",
      "alternativas": [
        6,
        12,
        13,
        24
      ]
    },
    {
      "enunciado": "Um código tem duas letras distintas entre A, B, C e dois dígitos distintos entre 1, 2, 3, 4, nessa ordem. Quantos códigos existem?",
      "resposta": 72,
      "resolucao": "3 × 2 × 4 × 3 = 72",
      "dica": "Calcule cada bloco separadamente.",
      "alternativas": [
        70,
        71,
        72,
        74
      ]
    },
    {
      "enunciado": "Entre 5 ferramentas, duas estão quebradas. Quantos pares de ferramentas funcionais podem ser escolhidos?",
      "resposta": 3,
      "resolucao": "C(3,2) = 3",
      "dica": "Exclua as quebradas primeiro.",
      "alternativas": [
        3,
        4,
        5,
        6
      ]
    },
    {
      "enunciado": "Seis cartões distintos serão ordenados, com o rosa primeiro e o branco último. Quantas ordens existem?",
      "resposta": 24,
      "resolucao": "4! = 24",
      "dica": "As extremidades estão fixas.",
      "alternativas": [
        12,
        24,
        26,
        48
      ]
    },
    {
      "enunciado": "Uma equipe de três deve ter exatamente uma pessoa do grupo A de 3 e duas do grupo B de 4. Quantas equipes existem?",
      "resposta": 18,
      "resolucao": "3 × C(4,2) = 18",
      "dica": "Escolha separadamente em cada grupo.",
      "alternativas": [
        17,
        18,
        19,
        36
      ]
    }
  ],
  [
    {
      "enunciado": "Uma senha tem quatro dígitos distintos de 1 a 5 e termina em 2. Quantas senhas existem?",
      "resposta": 24,
      "resolucao": "4 × 3 × 2 = 24",
      "dica": "Fixe o último dígito.",
      "alternativas": [
        12,
        22,
        24,
        48
      ]
    },
    {
      "enunciado": "De seis agentes, escolha três, mas Ana e Bia não podem participar juntas. Quantas equipes existem?",
      "resposta": 16,
      "resolucao": "C(6,3) − 4 = 16",
      "dica": "Subtraia as equipes com ambas.",
      "alternativas": [
        12,
        15,
        16,
        18
      ]
    },
    {
      "enunciado": "Quantos anagramas de BANANA começam com B?",
      "resposta": 10,
      "resolucao": "5!/(3! × 2!) = 10",
      "dica": "Fixe B e conte as letras repetidas.",
      "alternativas": [
        8,
        10,
        12,
        13
      ]
    },
    {
      "enunciado": "Uma equipe escolhe dois de cinco técnicos e dois de quatro guardas. Quantas equipes existem?",
      "resposta": 60,
      "resolucao": "C(5,2) × C(4,2) = 60",
      "dica": "Multiplique as escolhas independentes.",
      "alternativas": [
        30,
        60,
        62,
        75
      ]
    },
    {
      "enunciado": "Cinco pessoas distintas ficam em fila. Ana deve estar antes de Bia, não necessariamente ao lado. Quantas filas existem?",
      "resposta": 60,
      "resolucao": "5!/2 = 60",
      "dica": "Metade das filas tem Ana antes de Bia.",
      "alternativas": [
        45,
        60,
        61,
        75
      ]
    },
    {
      "enunciado": "Um código usa três dígitos distintos de 0 a 5 e deve terminar em número par. Zero pode aparecer no início. Quantos códigos existem?",
      "resposta": 60,
      "resolucao": "3 × 5 × 4 = 60",
      "dica": "Escolha primeiro o último dígito.",
      "alternativas": [
        45,
        60,
        61,
        120
      ]
    },
    {
      "enunciado": "Entre quatro cartões rosas e três brancos, todos distintos, escolha três com pelo menos um branco. Quantos grupos existem?",
      "resposta": 31,
      "resolucao": "C(7,3) − C(4,3) = 31",
      "dica": "Retire os grupos exclusivamente rosas.",
      "alternativas": [
        30,
        31,
        38,
        62
      ]
    },
    {
      "enunciado": "Cinco objetos distintos serão alinhados, com dois objetos específicos nas extremidades, em qualquer ordem. Quantas filas existem?",
      "resposta": 12,
      "resolucao": "2 × 3! = 12",
      "dica": "Escolha a ordem das extremidades.",
      "alternativas": [
        6,
        10,
        12,
        13
      ]
    },
    {
      "enunciado": "Uma senha tem duas letras distintas entre A, B, C, D e um dígito de 1 a 5. A letra A não pode ocupar a primeira posição. Quantas senhas existem?",
      "resposta": 45,
      "resolucao": "3 × 3 × 5 = 45",
      "dica": "Restrinja a primeira letra.",
      "alternativas": [
        43,
        45,
        46,
        90
      ]
    },
    {
      "enunciado": "Seis pessoas distintas devem ocupar seis cadeiras em fila, com Ana e Bia juntas e Caio obrigatoriamente na primeira cadeira. Quantas ordens existem?",
      "resposta": 48,
      "resolucao": "4! × 2 = 48",
      "dica": "Fixe Caio e trate a dupla como bloco.",
      "alternativas": [
        46,
        47,
        48,
        60
      ]
    }
  ]
];
