// src/database/culturasDB.js

export const CULTURAS_DATABASE = [
  {
    id: 'alface',
    nome: 'Alface',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 24°C). Evitar sol forte do meio-dia.',
    solo: 'Frisável, rico em matéria orgânica. pH ideal: 6.0 a 6.8.',
    variedades: 'Crespa, Lisa, Americana, Mimosa e Roxa.',
    meses: 'Regiões frias: Ano todo. Regiões quentes: Março a Julho.',
    agua: 'Média de 4 a 5 litros de água por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 a 30 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de esterco de galinha ou curral por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro de canteiro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias nas laterais para oxigenar as raízes.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias após a semeadura.' }
    ],
    passos: [
      { 
        id: 1, 
        titulo: 'Limpar o terreno', 
        detalhe: 'Capinar a terra retirando todo o mato, pedras e as raízes do local a ser plantado.', 
        ferramentas: ['Roçadeira', 'Enxada', 'Foice'] 
      },
      { 
        id: 2, 
        titulo: 'Cavar e aerar a terra', 
        detalhe: 'Cavar a terra com 25 a 30 centímetros de profundidade para descompactar o solo.', 
        ferramentas: ['Enxadão', 'Picareta', 'Tratorito'] 
      },
      { 
        id: 3, 
        titulo: 'Fazer os canteiros', 
        detalhe: 'Elevar o solo a 15-20cm de altura para facilitar a drenagem e evitar encharcamento.', 
        ferramentas: ['Enxada', 'Rodo de horta'] 
      },
      { 
        id: 4, 
        titulo: 'Adubação e descanso', 
        detalhe: 'Misturar a adubação orgânica (esterco) na terra e deixar descansar por 7 dias antes de plantar.', 
        ferramentas: ['Enxada', 'Regador'] 
      },
      { 
        id: 5, 
        titulo: 'Plantar as mudas', 
        detalhe: 'Abrir pequenas covas com espaçamento de 25x25cm e posicionar as mudas sem enterrar o miolo.', 
        ferramentas: ['Colher de pedreiro/jardim'] 
      },
      { 
        id: 6, 
        titulo: 'Cuidados aos 7 dias', 
        detalhe: 'Irrigar diariamente (pela manhã e final da tarde) e checar presença de lagartas ou lemas.', 
        ferramentas: ['Regador', 'Mangueira com esguicho'] 
      },
      { 
        id: 7, 
        titulo: 'Manutenção aos 15 dias', 
        detalhe: 'Afofar delicadamente a terra nas laterais e realizar adubação de cobertura se necessário.', 
        ferramentas: ['Ancinho', 'Sacho'] 
      },
      { 
        id: 8, 
        titulo: 'Colheita', 
        detalhe: 'Corte a alface pela base do caule com uma faca afiada, preferencialmente nas horas mais frias do dia.', 
        ferramentas: ['Faca de cozinha', 'Tesoura de poda'] 
      }
    ]
  },
  {
    id: 'mandioca',
    nome: 'Mandioca',
    categoria: 'Tubérculos/Raízes',
    clima: 'Quente e úmido (20°C a 30°C).',
    solo: 'Arenoso ou franco-arenoso, profundo e bem drenado.',
    variedades: 'Manteiga, Cacau, Vassourinha.',
    meses: 'Outubro a Dezembro (início das chuvas).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 300,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 a 40 cm em leiras ou covas.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco de curral por cova.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Remover vegetação e restos culturais.', ferramentas: ['Roçadeira', 'Enxada'] },
      { id: 2, titulo: 'Preparo de leiras/covas', detalhe: 'Arar a 30cm e formar leiras elevadas.', ferramentas: ['Enxadão', 'Tratorito'] },
      { id: 3, titulo: 'Plantio das manivas', detalhe: 'Colocar manivas de 15-20cm na horizontal a 10cm de profundidade.', ferramentas: ['Enxada'] }
    ]
  }
];