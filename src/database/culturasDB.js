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
  },

  {
    id: 'acelga',
    nome: 'Acelga',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (10°C a 20°C). Tolera bem pequenas geadas.',
    solo: 'Profundo, bem drenado, rico em matéria orgânica. pH ideal: 6.0 a 7.0.',
    variedades: 'Verde de Talos Brancos, Acelga Vermelha (Ruby Red) e Acelga Amarela.',
    meses: 'Regiões frias: Ano todo. Regiões quentes: Outono e Inverno (Abril a Julho).',
    agua: 'Média de 4 a 5 litros por m² por dia. Manter o solo sempre úmido sem encharcar.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 a 25 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de esterco de galinha ou humos por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro de canteiro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias nas laterais do canteiro.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias após a semeadura.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Retirar matos, pedras e raízes da área de plantio.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Descompactar o solo até 25cm de profundidade.', ferramentas: ['Enxadão', 'Ancinho'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Elevar o canteiro em 15 a 20 cm para drenagem.', ferramentas: ['Enxada', 'Rodo de horta'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Misturar o esterco e NPK no solo 7 dias antes do plantio.', ferramentas: ['Enxada', 'Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 30x30cm entre mudas.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Manter a rega diária nas horas mais frescas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 20 dias', detalhe: 'Retirar ervas daninhas e aplicar adubação de cobertura.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas externas maiores cortando na base.', ferramentas: ['Faca de cozinha'] }
    ]
  },
  {
    id: 'agriao',
    nome: 'Agrião',
    categoria: 'Hortaliças',
    clima: 'Fresco a ameno (12°C a 20°C). Gosta de sombra parcial em locais quentes.',
    solo: 'Muito úmido, saturado de água e rico em matéria orgânica. pH ideal: 6.5 a 7.2.',
    variedades: 'Agrião-d’água, Agrião da terra e Agrião do brejo.',
    meses: 'Outono e Inverno (Março a Agosto).',
    agua: 'Abundante. O solo precisa estar constantemente encharcado.',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 a 20 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de húmus de minhoca por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 em doses leves (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Raramente necessário para não danificar talos finos.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias após o plantio.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Limpar a área próximo a fontes de água ou valas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Aerar a camada superficial do solo úmido.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer o leito úmido', detalhe: 'Criar valas ou canteiros rebaixados que retenham água.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Misturar o húmus rico em nitrogênio no leito.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar ramas/mudas', detalhe: 'Espaçamento de 15x15cm inserindo os talos na terra úmida.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Garantir irrigações constantes 2 a 3 vezes ao dia.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 20 dias', detalhe: 'Limpar plantas infestantes concorrentes.', ferramentas: ['Mão / Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os ramos superiores com 10-15cm de altura.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'aipo',
    nome: 'Aipo (Salsão)',
    categoria: 'Hortaliças',
    clima: 'Ameno e frio (15°C a 21°C). Sensível ao calor excessivo.',
    solo: 'Fértil, úmido e profundo, bem drenado. pH ideal: 6.0 a 6.8.',
    variedades: 'Aipo de Talos Verdes e Aipo Amarelo (Auto-branqueante).',
    meses: 'Outono e Inverno (Fevereiro a Junho).',
    agua: 'Alta exigência diária (5 a 6 litros por m²). Solo nunca deve secar.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias durante a amontoa dos talos.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias após a semeadura.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capinar removendo todas as ervas daninhas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Descompactar profundamente até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Montar canteiros bem adubados e nivelados.', ferramentas: ['Enxada', 'Rodo de horta'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Incorporar esterco rico em nitrogênio e potássio.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 30x30cm entre plantas.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Manter a umidade constante com irrigações suaves.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Amontoa aos 60 dias', detalhe: 'Puxar terra para a base dos talos para clareá-los e adoçá-los.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta inteira ou cortar rente à base.', ferramentas: ['Faca de cozinha'] }
    ]
  },
  {
    id: 'alface-americana',
    nome: 'Alface americana',
    categoria: 'Hortaliças',
    clima: 'Ameno (12°C a 22°C). Mais resistente ao transporte e calor moderado.',
    solo: 'Leve, solto, rico em matéria orgânica. pH ideal: 6.0 a 6.8.',
    variedades: 'Great Lakes, Raider e Lucy Brown.',
    meses: 'Ano todo em regiões amenas; Outono/Inverno no restante.',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 a 30 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco de galinha curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro de canteiro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias com cuidado perto da cabeça.' },
      { titulo: 'Início da colheita', valor: '65 a 75 dias após a semeadura.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Remover restos vegetais e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Descompactar bem o solo até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Formar canteiros altos de 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Misturar esterco e descansar por 7 dias.', ferramentas: ['Enxada', 'Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento maior: 35x35cm para formação da cabeça.', ferramentas: ['Colher de pedreiro'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Irrigação diária nas horas frias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 20 dias', detalhe: 'Mantenha o canteiro limpo sem ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça bem formada na base do caule.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'alface-crespa',
    nome: 'Alface crespa',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 24°C). Adaptada ao cultivo tropical.',
    solo: 'Frisável e fértil. pH ideal: 6.0 a 6.8.',
    variedades: 'Grand Rapids, Veneranda e Vanda.',
    meses: 'Ano todo.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco de galinha por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias nas laterais.' },
      { titulo: 'Início da colheita', valor: '45 a 55 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capinar o mato e limpar a área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Elevar canteiro a 15-20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Misturar esterco e regar por 7 dias.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 25x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Regar diariamente pela manhã e tarde.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 15 dias', detalhe: 'Afofar as bordas e remover invasoras.', ferramentas: ['Ancinho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a base do caule.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'alface-lisa',
    nome: 'Alface lisa',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 22°C). Folhas mais macias e delicadas.',
    solo: 'Fértil, leve e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Regina, Elisa e Caipira.',
    meses: 'Ano todo em clima ameno.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco de galinha por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capinar e retirar pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar a terra', detalhe: 'Descompactar o solo até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Montar canteiro elevado.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Adubar 7 dias antes do plantio.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 25x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Irrigação frequente e delicada.', ferramentas: ['Regador com crivo fino'] },
      { id: 7, titulo: 'Manutenção aos 15 dias', detalhe: 'Retirar ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Corte rente ao solo.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'alface-romana',
    nome: 'Alface romana',
    categoria: 'Hortaliças',
    clima: 'Ameno a fresco (14°C a 20°C). Folhas longas e crocantes.',
    solo: 'Rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Isabela, Romana Branca e Gallega.',
    meses: 'Outono e Inverno nas regiões mais quentes.',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '55 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Limpar mato e raízes antigas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Descompactar o solo.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Elevar o solo a 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar o canteiro', detalhe: 'Incorporar esterco e molhar por 1 semana.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x30cm.', ferramentas: ['Colher de pedreiro'] },
      { id: 6, titulo: 'Regas aos 7 dias', detalhe: 'Manter solo sempre úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 20 dias', detalhe: 'Remover invasoras e adubar cobertura.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar na base com a pé bem formado.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'alface-roxa',
    nome: 'Alface roxa',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 24°C). Necessita de sol direto para manter a cor roxa vibrante.',
    solo: 'Fértil, leve e bem drenado. pH ideal: 6.0 a 6.8.',
    variedades: 'Muir, Scarlet e Vermelha de Verona.',
    meses: 'Ano todo.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco de galinha por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Limpeza geral do solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Aerar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Formar canteiro drenado.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar e molhar', detalhe: 'Adubação pré-plantio 7 dias antes.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento 25x25cm sob pleno sol.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Rega diária', detalhe: 'Irrigar nas horas mais frias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 15 dias', detalhe: 'Afofar terra lateral.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Corte na base das folhas.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'almeirao',
    nome: 'Almeirão',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (15°C a 28°C). Rústico e resistente.',
    solo: 'Leve, profundo e rico em matéria orgânica. pH: 5.8 a 6.8.',
    variedades: 'Almeirão Amarelo, Folha de Folha Larga e Cabeça Pão de Açúcar.',
    meses: 'Ano todo.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '60 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Remover daninhas e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Canteiro com 15-20cm de altura.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar o solo', detalhe: 'Misturar o adubo orgânico.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 25x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados aos 7 dias', detalhe: 'Regar 1 a 2 vezes ao dia.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção aos 20 dias', detalhe: 'Limpeza de invasoras.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a touceira ou colher folhas externas.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'alho-poro',
    nome: 'Alho-poró',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 22°C). Tolerante ao frio moderado.',
    solo: 'Fértil, leve, rico em húmus e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Careentan, Giant Musselburgh e Lancelot.',
    meses: 'Outono e Inverno (Fevereiro a Junho).',
    agua: 'Média de 4 a 5 litros por m² por dia. Manter solo sempre úmido.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'Realizar amontoa puxando terra para o talo.' },
      { titulo: 'Início da colheita', valor: '120 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Limpeza completa da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar sulcos', detalhe: 'Cavar sulcos de 15cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar o fundo', detalhe: 'Colocar esterco curtido no fundo do sulco.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 15cm entre plantas e 30cm entre linhas.', ferramentas: ['Colher de pedreiro'] },
      { id: 5, titulo: 'Regas frequentes', detalhe: 'Manter o solo sempre úmido.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Amontoa aos 40 dias', detalhe: 'Puxar terra para cobrir o tacho branco.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Amontoa aos 80 dias', detalhe: 'Repetir amontoa para alongar a parte branca.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar com ajuda de garfo de jardim.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'alcachofra',
    nome: 'Alcachofra',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (12°C a 20°C). Exige inverno frio para florescer bem.',
    solo: 'Profundo, fértil e muito bem drenado. pH: 6.0 a 7.5.',
    variedades: 'Roxa da Romanha e Verde de Laon.',
    meses: 'Outono (Março a Maio).',
    agua: 'Regas moderadas de 3 a 4 litros por planta.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 a 5 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (80g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Ao redor da projeção da copa a cada mês.' },
      { titulo: 'Início da colheita', valor: '150 a 180 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar a área', detalhe: 'Planta grande, exige espaço limpo amplo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir covas grandes', detalhe: 'Covas de 40x40x40cm com grande espaçamento.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubar covas', detalhe: 'Misturar esterco, composto e fertilizante.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas ou mudas de rebento', detalhe: 'Espaçamento amplo de 1m x 1m.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Cuidados aos 15 dias', detalhe: 'Regar regularmente sem encharcar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Cobertura morta aos 30 dias', detalhe: 'Cobrir o solo ao redor com palhada.', ferramentas: ['Ancinho'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar nitrogênio/potássio aos 90 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os botões florais ainda fechados.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'almeirao-roxo',
    nome: 'Almeirão roxo',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (15°C a 28°C). Muito resistente.',
    solo: 'Rústico, tolera vários tipos mas prefere solos ricos em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Almeirão Roxo de Folha Larga e Folha Recortada.',
    meses: 'Ano todo.',
    agua: '3 a 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capina simples da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Canteiro simples de horta.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Misturar adubo', detalhe: 'Misturar esterco na terra.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar', detalhe: 'Espaçamento de 20x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Irrigar de manhã e ao fim da tarde.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Retirar ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Retirar folhas externas maiores.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'amaranto-folhas',
    nome: 'Amaranto (folhas)',
    categoria: 'Hortaliças',
    clima: 'Quente e tropical (20°C a 32°C). Não tolera geadas.',
    solo: 'Bem drenado, tolerante à seca moderada. pH: 6.0 a 7.5.',
    variedades: 'Amaranto Verde e Amaranto Vermelho (Caruru cultivado).',
    meses: 'Primavera e Verão (Setembro a Fevereiro).',
    agua: 'Moderada (2 a 3 litros por m² por dia).',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capina da área de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar a camada superficial.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Nivelar bem o solo.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Semear/Plantar', detalhe: 'Semear direto em linhas ou plantar mudas (20x20cm).', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar espaço de 20cm entre plantas fortes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regas', detalhe: 'Regar diariamente até o estabelecimento.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza de ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher ponteiros e folhas tenras.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'aspargo',
    nome: 'Aspargo',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (15°C a 25°C). Exige dormência no inverno.',
    solo: 'Arenoso, profundo, rico e muito bem drenado. pH: 6.5 a 7.5.',
    variedades: 'Mary Washington e UC 157.',
    meses: 'Fim do Inverno/Primavera.',
    agua: 'Moderada. Sensível ao encharcamento.',
    diasColheita: 365,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm em valas.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por metro de vala.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Cuidadoso para não rebentar as garras subterrâneas.' },
      { titulo: 'Início da colheita', valor: 'No 2º ano após o plantio das garras.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e preparação', detalhe: 'Eliminar plantas daninhas perenes.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir valas profundas', detalhe: 'Valas de 30cm de largura por 30cm de profundidade.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubação de fundo', detalhe: 'Preencher fundo da vala com esterco e composto.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar as garras', detalhe: 'Posicionar garras com raízes espalhadas a cada 30cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Cobertura gradual', detalhe: 'Ir cobrindo a vala à medida que brotam.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Cuidados no 1º ano', detalhe: 'Deixar crescer folhagem para fortalecer a raiz.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Corte de Inverno', detalhe: 'Podar ramagem seca no inverno.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita (2º ano)', detalhe: 'Cortar os brotos (turões) com 15-20cm rente ao solo.', ferramentas: ['Faca especial'] }
    ]
  },
  {
    id: 'azereda',
    nome: 'Azereda (Azedinha)',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 22°C). Tolera sombra parcial.',
    solo: 'Úmido, levemente ácido a neutro, rico em matéria orgânica. pH: 5.5 a 6.8.',
    variedades: 'Azedinha Folha Larga e Azedinha das Hortas.',
    meses: 'Outono e Primavera.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Retirar ervas e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Descompactar solo até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Canteiro bem nivelado.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar esterco bem curtido.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 20x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Manter solo úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Remover hastes florais para prolongar folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas jovens externas.', ferramentas: ['Faca de cozinha'] }
    ]
  },
  {
    id: 'beldroega',
    nome: 'Beldroega',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 32°C). Muito resistente ao calor e seca.',
    solo: 'Leve, arenoso, bem drenado. pH: 6.0 a 7.5.',
    variedades: 'Beldroega Dourada e Beldroega Verde de Folha Larga.',
    meses: 'Primavera e Verão.',
    agua: 'Baixa a moderada (2 a 3 litros por m²).',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1.5 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Raramente necessário.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza leve', detalhe: 'Remover plantas daninhas dominantes.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Aerar a terra', detalhe: 'Aerar levemente a superfície.', ferramentas: ['Ancinho'] },
      { id: 3, titulo: 'Semear ou plantar', detalhe: 'Sementes superficiais ou mudas a 20cm.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Regas iniciais', detalhe: 'Regar levemente até emergir.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Ajustar espaçamento para 15-20cm.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Exige poucos cuidados.', ferramentas: ['Sacho'] },
      { id: 7, titulo: 'Evitar floração', detalhe: 'Pincelar brotos superiores.', ferramentas: ['Tesoura'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar ramos tenros antes de florescer.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'bertalha',
    nome: 'Bertalha',
    categoria: 'Hortaliças',
    clima: 'Quente e úmido (22°C a 35°C). Trepadeira resistente ao calor.',
    solo: 'Fértil, rico em matéria orgânica e úmido. pH: 6.0 a 6.8.',
    variedades: 'Bertalha Verde e Bertalha Rubra (Caule roxo).',
    meses: 'Primavera e Verão.',
    agua: 'Moderada a alta (4 litros por m² por dia).',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'A cada 30 dias na base.' },
      { titulo: 'Início da colheita', valor: '60 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Limpar área próxima ao tutoramento.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar a área de plantio.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Instalar suporte/tutor', detalhe: 'Fazer cerca, treliça ou estaqueamento de 1,5m.', ferramentas: ['Bambus / Estacas / Arame'] },
      { id: 4, titulo: 'Adubar cova/linha', detalhe: 'Incorporar bastante esterco curtido.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar mudas ou ramas', detalhe: 'Espaçamento de 40cm entre plantas junto ao suporte.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Conduzir as guias', detalhe: 'Amarrar os primeiros ramos no tutor.', ferramentas: ['Barbante'] },
      { id: 7, titulo: 'Regas diárias', detalhe: 'Manter a terra sempre úmida.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas e ponteiros jovens continuamente.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'brocolis',
    nome: 'Brócolis',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 20°C). Sensível a calor extremo.',
    solo: 'Fértil, profundo, bem drenado, rico em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Brócolis Cabeça (Calabrês) e Brócolis Ramoso.',
    meses: 'Outono e Inverno (Março a Junho).',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova/muda).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias puxando terra para o caule.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capina profunda e retirada de pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Elevar canteiro em 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação e descanso', detalhe: 'Incorporar esterco e boro/NPK 10 dias antes.', ferramentas: ['Enxada', 'Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento amplo de 50x60cm.', ferramentas: ['Colher de pedreiro'] },
      { id: 6, titulo: 'Cuidados aos 15 dias', detalhe: 'Regar abundantemente sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar ureia ou esterco aos 30 e 60 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça principal bem fechada antes de abrir flores.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'broto-de-alfafa',
    nome: 'Broto de alfafa',
    categoria: 'Hortaliças',
    clima: 'Ambiente interno controlado (20°C a 25°C). Não exige solo.',
    solo: 'Cultivo germinado em recipientes de vidro ou bandejas aeradas.',
    variedades: 'Alfafa para germinação (livre de agrotóxicos).',
    meses: 'Ano todo (Ambiente interno).',
    agua: 'Enxágue 2 a 3 vezes ao dia com água filtrada.',
    diasColheita: 6,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: 'Não aplicável (cultivo em pote/vidro).' },
      { titulo: 'Adubação Orgânica', valor: 'Não utiliza adubo.' },
      { titulo: 'Adubação Química', valor: 'Não utiliza química.' },
      { titulo: 'Afofar a terra', valor: 'Não aplicável.' },
      { titulo: 'Início da colheita', valor: '5 a 7 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Higienização', detalhe: 'Lavar bem as sementes em água limpa.', ferramentas: ['Peneira fina'] },
      { id: 2, titulo: 'Deixar de molho', detalhe: 'Deixar sementes em pote com água por 8 a 12 horas.', ferramentas: ['Pote de vidro'] },
      { id: 3, titulo: 'Escorrer a água', detalhe: 'Drenar toda a água cobrindo o pote com filó/gaze.', ferramentas: ['Tecido filó / Elástico'] },
      { id: 4, titulo: 'Posicionar o pote', detalhe: 'Deixar o pote inclinado de cabeça para baixo no escuro.', ferramentas: ['Escorredor'] },
      { id: 5, titulo: 'Enxágue diário', detalhe: 'Lavar 2 a 3 vezes ao dia e escorrer muito bem.', ferramentas: ['Torneira / Água limpa'] },
      { id: 6, titulo: 'Luz indireta', detalhe: 'No 5º dia, expor à luz indireta para esverdear as folhas.', ferramentas: ['Local iluminado'] },
      { id: 7, titulo: 'Lavar brotos', detalhe: 'Lavar delicadamente em bacia para soltar as cascas.', ferramentas: ['Bacia com água'] },
      { id: 8, titulo: 'Colheita e uso', detalhe: 'Secar bem em papel toalha e consumir ou refrigerar.', ferramentas: ['Papel toalha'] }
    ]
  },
  {
    id: 'broto-de-bambu',
    nome: 'Broto de bambu',
    categoria: 'Hortaliças',
    clima: 'Tropical e Subtropical úmido (20°C a 30°C).',
    solo: 'Profundo, rico em húmus e com excelente umidade. pH: 5.5 a 6.5.',
    variedades: 'Bambu-Moso, Bambu-Dendrocalamus e Bambu-Gigante.',
    meses: 'Primavera e Verão (início das chuvas).',
    agua: 'Alta exigência na fase de brotação.',
    diasColheita: 365,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm para o plantio da muda original.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco por touceira anualmente.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (100g por touceira).' },
      { titulo: 'Afofar a terra', valor: 'Ao redor do bambuzal antes da brotação.' },
      { titulo: 'Início da colheita', valor: 'A partir do 3º ano da touceira estabelecida.' }
    ],
    passos: [
      { id: 1, titulo: 'Escolha do local', detalhe: 'Área espaçosa para touceiras adultas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Manejo da touceira', detalhe: 'Manter a base limpa e sem mato denso.', ferramentas: ['Foice', 'Enxadão'] },
      { id: 3, titulo: 'Adubação pré-chuva', detalhe: 'Adubar ao redor do bambuzal no fim do inverno.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Identificar brotos', detalhe: 'Localizar brotos despontando de 10 a 20cm fora do solo.', ferramentas: ['Atenção visual'] },
      { id: 5, titulo: 'Escavar ao redor', detalhe: 'Expor a base do broto debaixo do solo.', ferramentas: ['Enxadão / Pá'] },
      { id: 6, titulo: 'Corte do broto', detalhe: 'Cortar a base underground do broto com corte firme.', ferramentas: ['Cadeia / Enxadão afiado'] },
      { id: 7, titulo: 'Recobrir a cova', detalhe: 'Tapar novamente com terra e folhada seca.', ferramentas: ['Pá'] },
      { id: 8, titulo: 'Preparo alimentício', detalhe: 'Descascar e ferver obrigatoriamente antes do consumo.', ferramentas: ['Panela de cozimento'] }
    ]
  },
  {
    id: 'broto-de-feijao',
    nome: 'Broto de feijão (Moyashi)',
    categoria: 'Hortaliças',
    clima: 'Ambiente interno (20°C a 28°C). Sem luz solar.',
    solo: 'Cultivo sem solo (hidroponia caseira/germinação).',
    variedades: 'Feijão Mungo (Vigna radiata).',
    meses: 'Ano todo.',
    agua: 'Irrigação/Enxágue 3 a 4 vezes ao dia.',
    diasColheita: 5,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: 'Não aplicável.' },
      { titulo: 'Adubação Orgânica', valor: 'Não utiliza.' },
      { titulo: 'Adubação Química', valor: 'Não utiliza.' },
      { titulo: 'Afofar a terra', valor: 'Não aplicável.' },
      { titulo: 'Início da colheita', valor: '4 a 6 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Seleção', detalhe: 'Selecionar grãos inteiros de feijão Mungo.', ferramentas: ['Tigela'] },
      { id: 2, titulo: 'Molho inicial', detalhe: 'Deixar de molho em água por 8 a 12 horas.', ferramentas: ['Pote de vidro'] },
      { id: 3, titulo: 'Drenagem', detalhe: 'Escorrer toda a água.', ferramentas: ['Peneira'] },
      { id: 4, titulo: 'Montagem no escuro', detalhe: 'Colocar em escorredor coberto com pano escuro.', ferramentas: ['Pano escuro / Pote'] },
      { id: 5, titulo: 'Enxágue periódico', detalhe: 'Molhar e escorrer bem 3 a 4 vezes ao dia.', ferramentas: ['Torneira'] },
      { id: 6, titulo: 'Pressionar levemente', detalhe: 'Colocar um peso leve sobre os brotos para ficarem grossos.', ferramentas: ['Prato leve'] },
      { id: 7, titulo: 'Lavar cascas', detalhe: 'Lavar em água abundante para soltar casquinhas verdes.', ferramentas: ['Bacia com água'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Consumir os brotos brancos e crocantes.', ferramentas: ['Papel toalha'] }
    ]
  },
  {
    id: 'catalonha',
    nome: 'Catalonha',
    categoria: 'Hortaliças',
    clima: 'Ameno a fresco (15°C a 24°C). Tolerante ao calor moderado.',
    solo: 'Fértil, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Catalonha Folha Recortada e Catalonha Larga.',
    meses: 'Outono, Inverno e Primavera.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '65 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Capinar o terreno de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Aerar até 25cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Montar canteiro de 15 a 20cm de altura.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação inicial', detalhe: 'Misturar esterco e adubo mineral.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Rega constante', detalhe: 'Regar diariamente nas horas frescas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Limpeza de ervas', detalhe: 'Manter canteiro livre de invasoras.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a planta rente ao solo ou colher folhas externas.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'cebolinha',
    nome: 'Cebolinha',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (15°C a 28°C). Muito adaptável.',
    solo: 'Leve, fértil e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Cebolinha Todo Ano, Cebolinha Gigante e Cebolinha Francesa (Chives).',
    meses: 'Ano todo.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco ou húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias nas touceiras.' },
      { titulo: 'Início da colheita', valor: '60 dias pós-plantio.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Retirar matos e pedrinhas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar a terra até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Modelar o canteiro.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar solo', detalhe: 'Misturar esterco curtido.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar touceiras/mudas', detalhe: 'Espaçamento de 20x15cm em pequenos tufos.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Cuidados de rega', detalhe: 'Regar regularmente sem encharcar a base.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com esterco líquido a cada 30 dias.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas a 3cm do solo para rebrota.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'chicoria',
    nome: 'Chicória',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 22°C).',
    solo: 'Rico em matéria orgânica, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Chicória Crespa e Chicória Lisa (Escarola).',
    meses: 'Outono e Inverno.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '65 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza padrão da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Formar canteiros bem estruturados.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Misturar matéria orgânica.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x30cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Manter a terra úmida.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Retirar ervas concorrentes.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a planta inteira na base.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'coentro',
    nome: 'Coentro',
    categoria: 'Hortaliças',
    clima: 'Quente a ameno (20°C a 30°C). Gosta de sol direto.',
    solo: 'Fértil, leve, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Coentro Verdão, Taborda e Português.',
    meses: 'Ano todo (evitar frio extremo).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Com cuidado nas entrelinhas.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capinar e rastelar o solo.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Aerar a camada superficial até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Deixar a superfície bem plana e fofa.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Semeadura em sulcos', detalhe: 'Fazer sulquinhos rasos (1cm) com 15cm de distância.', ferramentas: ['Galfi / Veio'] },
      { id: 5, titulo: 'Regas suaves', detalhe: 'Regar com crivo muito fino para não arrastar sementes.', ferramentas: ['Regador com crivo fino'] },
      { id: 6, titulo: 'Desbaste', detalhe: 'Deixar espaço de 5-10cm entre plantinhas.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Manter limpo sem matos.', ferramentas: ['Sacho pequenos'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta inteira com raiz ou cortar talos.', ferramentas: ['Faca / Mão'] }
    ]
  },
  {
    id: 'couve-manteiga',
    nome: 'Couve-manteiga',
    categoria: 'Hortaliças',
    clima: 'Ameno (16°C a 25°C). Muito bem adaptada ao Brasil.',
    solo: 'Profundo, fértil, bem drenado e rico em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Couve-Manteiga da Geórgia e Couve de Tronco.',
    meses: 'Ano todo.',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias ao redor do caule.' },
      { titulo: 'Início da colheita', valor: '70 dias após o plantio.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Retirar mato e pedras da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar covas ou canteiro', detalhe: 'Aerar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar bem o solo', detalhe: 'Misturar esterco e NPK nas covas/canteiro.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar as mudas', detalhe: 'Espaçamento amplo de 50x50cm ou 80x50cm.', ferramentas: ['Colher de pedreiro'] },
      { id: 5, titulo: 'Regas frequentes', detalhe: 'Manter a terra sempre úmida nas primeiras semanas.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Retirar brotos laterais', detalhe: 'Quebrar os brotinhos laterais para o caule crescer forte.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Colocar esterco ou nitrogênio a cada 30 dias na base.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Quebrar as folhas grandes da base para cima deixando a haste.', ferramentas: ['Mão / Faca'] }
    ]
  },
  {
    id: 'couve-de-bruxelas',
    nome: 'Couve-de-bruxelas',
    categoria: 'Hortaliças',
    clima: 'Frio (10°C a 18°C). Exige clima frio prolongado.',
    solo: 'Fértil, pesado, bem drenado e firme. pH: 6.5 a 7.5.',
    variedades: 'Long Island e Jade Cross.',
    meses: 'Outono e Inverno em regiões de altitude/sul.',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 30 dias, firmando o solo ao redor da raiz.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Preparo profundo do solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação reforçada', detalhe: 'Incorporar matéria orgânica e fósforo.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento amplo de 60x50cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Fixar e Estaquear', detalhe: 'Usar estaca para dar suporte ao caule alto.', ferramentas: ['Bambu / Cordão'] },
      { id: 6, titulo: 'Desfolha inferior', detalhe: 'Remover folhas inferiores à medida que as repolhinhas crescem.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Rega e cobertura', detalhe: 'Regar e adubar a cada 30 dias.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Destaque as pequenas cabeças da base até o topo.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'couve-flor',
    nome: 'Couve-flor',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (15°C a 20°C). Sensível a geadas fortes e calor.',
    solo: 'Rico em matéria orgânica, profundo e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Couve-Flor de Inverno, Verona e Barcelona.',
    meses: 'Outono e Inverno (Março a Junho).',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova) + Boro.' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza do canteiro', detalhe: 'Limpar mato e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Elevar canteiro para garantir boa drenagem.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar e molhar', detalhe: 'Adubação pré-plantio completa 7 dias antes.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 60x50cm.', ferramentas: ['Colher de pedreiro'] },
      { id: 6, titulo: 'Proteção do inflorescência', detalhe: 'Quebrar folhas superiores sobre a cabeça branca para proteger do sol.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Regas constantes', detalhe: 'Nunca deixar o solo secar completamente.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça bem compacta antes dos botões se abrirem.', ferramentas: ['Faca grande'] }
    ]
  },
  {
    id: 'couve-galega',
    nome: 'Couve-galega',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 22°C). Muito tolerante ao frio.',
    solo: 'Fértil, bem drenado, com alta matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Couve Galega Portuguesa.',
    meses: 'Ano todo em regiões frias/amenas.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 25 dias.' },
      { titulo: 'Início da colheita', valor: '75 a 85 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza geral da área de horta.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar profundamente até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar cova', detalhe: 'Incorporar esterco bem curtido.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 60x60cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas regulares', detalhe: 'Regar sem encharcar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Retirar brotos laterais', detalhe: 'Manter um único caule principal ereto.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicações mensais de nitrogênio/esterco.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas grandes da base do caule.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'couve-chinesa',
    nome: 'Couve-chinesa',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (15°C a 20°C). Sensível ao calor que induz pendão floral precoce.',
    solo: 'Fértil, bem drenado e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Pe-Tsai e Pak-Choi.',
    meses: 'Outono e Inverno (Fevereiro a Junho).',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '55 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capina e retirada de sujidades.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer os canteiros', detalhe: 'Canteiros elevados de 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Incorporar o composto/esterco 7 dias antes.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar as mudas', detalhe: 'Espaçamento de 35x35cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas frequentes', detalhe: 'Manter a umidade constante.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Controle de pragas', detalhe: 'Inspecionar presença de lagartas e lesmas.', ferramentas: ['Catação manual'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a base da cabeça bem formada.', ferramentas: ['Faca afiada'] }
    ]
  }
];

[
  {
    id: 'endivia',
    nome: 'Endívia',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 18°C). Sensível ao calor forte.',
    solo: 'Leve, profundo, bem drenado e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Endívia de Bruxelas e Witloof.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Retirar ervas daninhas e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Montar canteiro elevado.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Incorporar esterco bem curtido.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Manter solo úmido sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Estiolamento (clareamento)', detalhe: 'Cobrimento/estiolamento da cabeça para eliminar amargor.', ferramentas: ['Vasos / Palhada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça rente ao solo.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'ervilha-torta',
    nome: 'Ervilha-torta (vagem comestível)',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (13°C a 20°C). Não tolera calor intenso.',
    solo: 'Leve, fértil e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Ervilha Torta de Flor Roxa e Torta de Flor Branca.',
    meses: 'Outono e Inverno (Abril a Julho).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Apenas nas entrelinhas com cuidado com as raízes.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capinar a área de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Instalar tutoramento', detalhe: 'Colocar rede, cerca de arame ou estacas de 1,5m.', ferramentas: ['Estacas', 'Rede/Arame'] },
      { id: 4, titulo: 'Semear', detalhe: 'Semear a 3cm de profundidade com espaçamento de 10cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas', detalhe: 'Manter solo úmido na fase inicial.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Condução', detalhe: 'Guiar os zarcillos da ervilha no tutor.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Manter limpo de plantas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens ainda ternas antes dos grãos incharem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'escarola',
    nome: 'Escarola',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (14°C a 22°C).',
    solo: 'Rico em matéria orgânica, leve e drenado. pH: 6.0 a 6.8.',
    variedades: 'Escarola Lisa e Escarola Crespa.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '55 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza padrão de horta.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar a terra.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Elevar o canteiro em 15cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar matéria orgânica.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Diariamente nas horas frescas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Remover mato concorrente.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a base do pé bem formado.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'espinafre',
    nome: 'Espinafre',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (10°C a 20°C). Calor induz floração precoce.',
    solo: 'Fértil, rico em matéria orgânica e nitrogênio. pH: 6.0 a 7.0.',
    variedades: 'Espinafre Nova Zelândia e Espinafre Verdadeiro (Viroflay).',
    meses: 'Outono e Inverno (Março a Julho).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '45 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capina de ervas e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Nivelar bem o solo.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Incorporar composto orgânico rico.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas/sementes', detalhe: 'Espaçamento de 25x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas diárias', detalhe: 'Manter solo constantemente úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Afofar laterais com cuidado.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher ramos externos ou cortar a touceira.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'funcho',
    nome: 'Funcho (Erva-doce folhas)',
    categoria: 'Hortaliças',
    clima: 'Ameno (15°C a 24°C). Adaptável a vários climas.',
    solo: 'Profundo, leve, bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Funcho de Florença (doce) e Funcho Amargo.',
    meses: 'Outono e Primavera.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Amontoa na base do bulbo se desejar clarear.', },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Remover vegetação indesejada.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar profundamente até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar canteiro', detalhe: 'Misturar esterco curtido.', ferramentas: ['Ancinho'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x30cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas constantes', detalhe: 'Manter umidade sem encharcar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Amontoa (se for cultivar o bulbo)', detalhe: 'Puxar terra para a base 2 a 3 semanas antes de colher.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Capina de ervas', detalhe: 'Manter o solo limpo.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as ramagens finas ou arrancar o bulbo.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'ganso-folhas',
    nome: 'Ganso (folhas)',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 28°C).',
    solo: 'Rústico, bem drenado e fértil. pH: 6.0 a 6.8.',
    variedades: 'Ganso tradicional de horta.',
    meses: 'Ano todo.',
    agua: '3 a 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza geral.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Aerar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Preparar canteiro', detalhe: 'Nivelar e adubar.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Plantar', detalhe: 'Espaçamento de 25x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regar', detalhe: 'Irrigação diária.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Remover invasoras.', ferramentas: ['Sacho'] },
      { id: 7, titulo: 'Adubação leve', detalhe: 'Aplicação de composto no desenvolvimento.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar folhas bem desenvolvidas.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'hortela',
    nome: 'Hortelã',
    categoria: 'Ervas e Condimentos',
    clima: 'Ameno a quente (15°C a 28°C). Aprecia sol pleno ou meia-sombra.',
    solo: 'Úmido, fértil e rico em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Hortelã-Pimenta, Hortelã Comum e Mentha spicata.',
    meses: 'Ano todo.',
    agua: 'Alta exigência. Manter o solo sempre úmido.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de húmus de minhoca por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Evitar afofar para não cortar os estolões subterrâneos.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Delimitar a área', detalhe: 'Planta invasora. Ideal conter em vasos ou canteiros isolados.', ferramentas: ['Enxada / Vaso'] },
      { id: 2, titulo: 'Preparar solo', detalhe: 'Aerar e adicionar húmus e composto.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantar mudas/estacas', detalhe: 'Plantio por mudas de raiz ou estacas de caule a 20cm.', ferramentas: ['Colher de jardim'] },
      { id: 4, titulo: 'Regas diárias', detalhe: 'Manter a terra sempre úmida.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Poda de estímulo', detalhe: 'Pincelar ponteiros para ramificar.', ferramentas: ['Mão / Tesoura'] },
      { id: 6, titulo: 'Controle de avanço', detalhe: 'Cortar ramos que saírem da área delimitada.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação mensal', detalhe: 'Adicionar composto orgânico na superfície.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Corte dos ramos superiores com tesoura.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'kailan',
    nome: 'Kailan (Couve-chinesa)',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 26°C). Tolera melhor o calor que a couve-flor.',
    solo: 'Fértil, rico em húmus e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Kailan Tradicional e Kailan Híbrido.',
    meses: 'Ano todo.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 55,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capinar o canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Montar canteiro elevado.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar matéria orgânica.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 25x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Irrigar diariamente.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza de ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os hastes com os botões florais jovens antes de abrirem.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'manjericao',
    nome: 'Manjericão',
    categoria: 'Ervas e Condimentos',
    clima: 'Quente (20°C a 30°C). Muito sensível ao frio e geadas.',
    solo: 'Fértil, leve e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Manjericão Genoês, Roxão, Limão e Tailandês.',
    meses: 'Primavera e Verão (Setembro a Março).',
    agua: 'Moderada (3 a 4 litros por m² por dia). Evitar encharcamento.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco ou húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias nas laterais.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o solo', detalhe: 'Retirar daninhas da área ensolarada.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Aerar bem o solo até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar', detalhe: 'Misturar adubo orgânico bem curtido.', ferramentas: ['Ancinho'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x30cm sob sol pleno.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas diárias', detalhe: 'Regar a base da planta (evitar molhar muito as folhas).', ferramentas: ['Regador sem crivo alto'] },
      { id: 6, titulo: 'Poda de beliscão (Poda apical)', detalhe: 'Cortar o topo do ramo principal para formar arbusto denso.', ferramentas: ['Mão / Tesoura'] },
      { id: 7, titulo: 'Retirar flores', detalhe: 'Podar hastes florais para manter o aroma e folhagem.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar ramos com folhas de cima para baixo.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'mostarda-folha',
    nome: 'Mostarda (folha)',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (14°C a 22°C).',
    solo: 'Fértil, rico em matéria orgânica, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Mostarda Crespa, Mostarda Lisa e Mostarda Roxa.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 15 dias.' },
      { titulo: 'Início da colheita', valor: '45 a 55 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capina de preparação.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Nivelar com o rodo.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Incorporar composto no solo.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 25x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Regas frequentes.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza do canteiro.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas externas ou cortar o pé.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'ora-pro-nobis',
    nome: 'Ora-pro-nóbis',
    categoria: 'PANC',
    clima: 'Quente e tropical (20°C a 35°C). Muito rústica e resistente.',
    solo: 'Adaptável a solos pobres, mas produz mais em solos férteis. pH: 5.5 a 7.0.',
    variedades: 'Ora-pro-nóbis de Flor Branca (Pereskia aculeata) e de Flor Rosa.',
    meses: 'Ano todo.',
    agua: 'Pouca a moderada. Resistente à seca.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Raramente necessário após estabelecida.' },
      { titulo: 'Início da colheita', valor: '90 dias pós-plantio das estacas.' }
    ],
    passos: [
      { id: 1, titulo: 'Escolher local', detalhe: 'Locais ensolarados e junto a cercas, muros ou tutores fortes.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir cova/trincheira', detalhe: 'Cavar cova de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar cova', detalhe: 'Misturar esterco curtido com a terra.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar estacas', detalhe: 'Plantar estacas de caule com 20cm sepultando metade na terra.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas iniciais', detalhe: 'Regar 2 a 3 vezes por semana até brotar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Guiar os ramos', detalhe: 'Conduzir os ramos no suporte ou cerca (Atenção aos espinhos!).', ferramentas: ['Luva grossa'] },
      { id: 7, titulo: 'Podas de condução', detalhe: 'Podar para estimular novos brotos e manter altura acessível.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas jovens com luvas de proteção.', ferramentas: ['Tesoura / Luvas'] }
    ]
  },
  {
    id: 'orejon',
    nome: 'Orejón',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 28°C).',
    solo: 'Fértil, rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Orejón Tradicional.',
    meses: 'Ano todo.',
    agua: '3 a 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza comum.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Preparar canteiro', detalhe: 'Modelar o canteiro.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Incorporar adubo orgânico.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 25x25cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Manter a umidade.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Sacho nas entrelinhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas desenvolvidas.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'radicchio',
    nome: 'Radicchio',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (10°C a 18°C). Frio intensifica a cor roxa.',
    solo: 'Profundo, bem drenado, rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Radicchio de Chioggia e Treviso.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '75 a 85 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Retirar pedras e restos.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Elevado para drenagem.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Adubar 7 dias antes do plantio.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 30x30cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas constantes', detalhe: 'Sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Limpeza de ervas', detalhe: 'Remover concorrência.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça roxa bem formada na base.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'rabanete-folhas',
    nome: 'Rabanete (folhas)',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (13°C a 22°C). Crescimento rapidíssimo.',
    solo: 'Leve, solto, sem pedras. pH: 6.0 a 7.0.',
    variedades: 'Crimson Giant e Saxa.',
    meses: 'Ano todo (melhor no Outono/Inverno).',
    agua: 'Média de 3 litros por m² por dia.',
    diasColheita: 30,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1.5 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Não necessário pelo ciclo curto.' },
      { titulo: 'Início da colheita', valor: '25 a 35 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar e peneirar solo', detalhe: 'Deixar o solo leve e livre de pedras.', ferramentas: ['Enxada', 'Peneira'] },
      { id: 2, titulo: 'Cavar levemente', detalhe: 'Descompactar os 20cm superiores.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Nivelar canteiro', detalhe: 'Deixar bem plano.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Semeadura direta', detalhe: 'Semear a 1cm de profundidade com linhas de 15cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar 5cm entre plantinhas aos 10 dias.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regas diárias', detalhe: 'Manter solo constantemente úmido para não amargar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza rápida de matos.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta inteira para aproveitar raiz e folhas.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'repolho-branco',
    nome: 'Repolho branco',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (13°C a 20°C).',
    solo: 'Fértil, pesado, rico em matéria orgânica e bem retenção de água. pH: 6.0 a 7.5.',
    variedades: 'Repolho Coração de Boi e 60 Dias.',
    meses: 'Outono e Inverno (Março a Junho).',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias firmando o pé.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Capinar profundamente a área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Elevar canteiro a 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação prévia', detalhe: 'Incorporar esterco bem curtido 7 dias antes.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento amplo de 50x40cm.', ferramentas: ['Colher de pedreiro'] },
      { id: 6, titulo: 'Regas abundantes', detalhe: 'Manter umidade firme no solo.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar nitrogênio aos 30 e 60 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça bem firme e dura na base.', ferramentas: ['Faca grande'] }
    ]
  },
  {
    id: 'repolho-roxo',
    nome: 'Repolho roxo',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 20°C).',
    solo: 'Fértil, rico em matéria orgânica e retentor de umidade. pH: 6.0 a 7.2.',
    variedades: 'Repolho Roxo Rubi e Roxo de Verão.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 4 a 5 litros por m² por dia.',
    diasColheita: 95,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '90 a 105 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Limpeza padrão da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiros', detalhe: 'Canteiro bem elevado e nivelado.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar solo', detalhe: 'Misturar esterco e adubo mineral.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 50x40cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas diárias', detalhe: 'Manter o solo sempre úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Amontoa na base do caule.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça roxa bem compacta na base.', ferramentas: ['Faca grande'] }
    ]
  },
  {
    id: 'repolho-crespo',
    nome: 'Repolho crespo (Savoy)',
    categoria: 'Hortaliças',
    clima: 'Frio (10°C a 18°C). Muito resistente ao frio intenso.',
    solo: 'Profundo, fértil, bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Repolho Crespo de Verona e Vertus.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '95 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Preparação do solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro', detalhe: 'Elevação de 20cm.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Misturar matéria orgânica.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 50x50cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Regas constantes.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Cobertura', detalhe: 'Adubação de cobertura aos 40 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a cabeça encorpada na base.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'rucula',
    nome: 'Rúcula',
    categoria: 'Hortaliças',
    clima: 'Ameno a fresco (15°C a 22°C). Calor intenso provoca sabor picante forte e floração rápida.',
    solo: 'Leve, fértil, rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Rúcula Cultivada, Rúcula Folha Larga e Rúcula Selvática.',
    meses: 'Ano todo (melhor desempenho no Outono/Inverno).',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco de galinha ou humos por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro de canteiro).' },
      { titulo: 'Afofar a terra', valor: 'Com cuidado nas entrelinhas.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capinar e rastelar o solo.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 20cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer o canteiro', detalhe: 'Deixar a terra bem fofa e plana.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Misturar o esterco bem incorporado.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Semear / Plantar', detalhe: 'Semear em sulcos rasos com 20cm de distância entre linhas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Rega constante', detalhe: 'Regar diariamente 2 vezes ao dia.', ferramentas: ['Regador com crivo fino'] },
      { id: 7, titulo: 'Desbaste', detalhe: 'Deixar 10cm entre plantas aos 12 dias.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a touceira a 2cm do solo para permitir rebrota.', ferramentas: ['Tesoura / Faca'] }
    ]
  },
  {
    id: 'salsa',
    nome: 'Salsa (Salsinha)',
    categoria: 'Ervas e Condimentos',
    clima: 'Ameno (15°C a 24°C). Adaptada a vários climas.',
    solo: 'Leve, fértil, profundo e rico em húmus. pH: 6.0 a 7.0.',
    variedades: 'Salsa Crespa e Salsa Lisa (Graúda).',
    meses: 'Ano todo.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco ou húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por metro).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Retirar mato e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar a terra', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer canteiro', detalhe: 'Canteiro fofo e bem drenado.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar solo', detalhe: 'Misturar o adubo orgânico.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas/sementes', detalhe: 'Geralmente demora para germinar. Mudas a 20x15cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas delicadas', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Retirar folhas amareladas da base.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as hastes externas completas pela base.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'salvia',
    nome: 'Sálvia',
    categoria: 'Ervas e Condimentos',
    clima: 'Ameno a quente (15°C a 25°C). Não tolera solos encharcados.',
    solo: 'Arenoso, leve, bem drenado e calcário. pH: 6.5 a 7.5.',
    variedades: 'Sálvia Comum (Salvia officinalis).',
    meses: 'Primavera e Outono.',
    agua: 'Baixa a moderada. Deixar o solo secar entre as regas.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1.5 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 30 dias.' },
      { titulo: 'Início da colheita', valor: '80 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar local', detalhe: 'Área com muito sol direto.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Adicionar areia se o solo for muito argiloso.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubar levemente', detalhe: 'Misturar composto bem decomposto.', ferramentas: ['Ancinho'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 40x40cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regar moderadamente', detalhe: 'Evitar excesso de água na raiz.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Poda de formação', detalhe: 'Podar pontas no primeiro ano para formar arbusto.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Manter livre de ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas ou ramos inteiros.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'serralha',
    nome: 'Serralha',
    categoria: 'PANC',
    clima: 'Ameno a quente (15°C a 28°C). Muito rústica.',
    solo: 'Qualquer tipo de solo, prefere os ricos em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Serralha Comum (Sonchus oleraceus).',
    meses: 'Ano todo.',
    agua: 'Moderada (2 a 3 litros por m² por dia).',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Raramente necessário.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza leve', detalhe: 'Preparo simples da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Aerar solo', detalhe: 'Descompactar camada superficial.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semear/Plantar', detalhe: 'Semeadura direta ou mudas a 20x20cm.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Regas', detalhe: 'Regar até o estabelecimento.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar espaço entre as touceiras.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Praticamente sem pragas.', ferramentas: ['Sacho'] },
      { id: 7, titulo: 'Evitar floração', detalhe: 'Retirar botões florais para manter folhas macias.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas tenras da base.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'taioba',
    nome: 'Taioba',
    categoria: 'PANC',
    clima: 'Quente e úmido (22°C a 32°C). Não tolera geadas.',
    solo: 'Fértil, muito rico em matéria orgânica e úmido. pH: 5.5 a 6.8.',
    variedades: 'Taioba-Mansa (comestível - talo verde e encaixe do limbo foliar na margem).',
    meses: 'Primavera e Verão (Setembro a Março).',
    agua: 'Alta exigência diária. Solo sempre bem úmido.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco ou composto por cova/m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Ao redor da touceira a cada 30 dias.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Área com meia-sombra ou sol filtrado.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir covas', detalhe: 'Covas de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar covas', detalhe: 'Incorporar bastante matéria orgânica.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar rizomas/mudas', detalhe: 'Plantar rizomas a 8cm de profundidade com 50x50cm de espaçamento.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Regas abundantes', detalhe: 'Manter a terra muito úmida.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Cobertura morta', detalhe: 'Adicionar palhada ao redor do pé para reter umidade.', ferramentas: ['Ancinho'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com esterco a cada 40 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas grandes mantendo ao menos 3 folhas no pé.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'vinagreira',
    nome: 'Vinagreira (Caxixó / Hibisco)',
    categoria: 'PANC',
    clima: 'Quente e tropical (22°C a 35°C). Muito sensível ao frio.',
    solo: 'Fértil, bem drenado. pH: 5.5 a 6.8.',
    variedades: 'Vinagreira Roxa e Vinagreira Verde.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada (3 a 4 litros por m² por dia).',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza do terreno', detalhe: 'Capinar a área de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar covas/canteiro', detalhe: 'Aerar o solo até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar', detalhe: 'Misturar esterco e adubo mineral.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento amplo de 50x50cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regar', detalhe: 'Regas regulares na fase inicial.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Poda de topo', detalhe: 'Podar broto apical aos 40cm para induzir ramificação.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza de plantas concorrentes.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas jovens para culinária (Cuchuco).', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'abobora-cabotia',
    nome: 'Abóbora cabotiá (Japonesa)',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 30°C). Sensível a geadas.',
    solo: 'Profundo, bem drenado, rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Tetsukabuto.',
    meses: 'Primavera e Verão (Setembro a Fevereiro).',
    agua: 'Média de 4 a 5 litros por cova por dia.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 a 5 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (80g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Apenas ao redor da cova inicial.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e espaço', detalhe: 'Planta de ramas longas. Exige grande área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir covas grandes', detalhe: 'Covas de 40x40x30cm.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubação de cova', detalhe: 'Misturar esterco e adubo fosfatado na terra da cova.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas/sementes', detalhe: 'Espaçamento de 2m x 2m. Necessita de abóbora comum próxima para polinização.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas abundantes', detalhe: 'Regar a cova sem molhar excessivamente as folhas.', ferramentas: ['Regador / Mangueira'] },
      { id: 6, titulo: 'Poda de ramas', detalhe: 'Guiar as ramas para a área desejada.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio e nitrogênio ao redor da cova aos 30 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher com o pedúnculo (cabinho) seco e casca bem dura.', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'abobora-menina',
    nome: 'Abóbora-menina',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 32°C).',
    solo: 'Fértil, rico em composto e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Menina Brasileira e Menina Rasteira.',
    meses: 'Primavera e Verão.',
    agua: 'Média de 4 litros por cova por dia.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Próximo à cova principal.' },
      { titulo: 'Início da colheita', valor: '70 a 90 dias (verde ou madura).' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Limpeza de grande área de rama.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir covas', detalhe: 'Covas de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar covas', detalhe: 'Incorporar esterco bem curtido.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar sementes/mudas', detalhe: 'Espaçamento de 2m x 1.5m.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas regulares', detalhe: 'Manter cova úmida.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Condução das ramas', detalhe: 'Ajeitar ramas na área de cultivo.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Cobertura', detalhe: 'Adubar aos 35 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Pode ser colhida verde (como abobrinha) ou madura.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'abobora-moranga',
    nome: 'Abóbora moranga',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 30°C).',
    solo: 'Profundo, fértil e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Moranga Coroa e Moranga de Leite.',
    meses: 'Primavera e Verão.',
    agua: '4 a 5 litros por cova por dia.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 a 5 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (80g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Na base da cova.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar espaço', detalhe: 'Exige área de alastramento de 3m.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Cova de 40x40cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação reforçada', detalhe: 'Misturar abundante matéria orgânica.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar', detalhe: 'Espaçamento de 3m x 2m.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas', detalhe: 'Regas constantes no desenvolvimento do fruto.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Proteger frutos', detalhe: 'Colocar palha ou madeira sob o fruto para não tocar o solo úmido.', ferramentas: ['Palhada / Madeira'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Capina ao redor das ramas principais.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando a casca estiver dura e cor alaranjada viva.', ferramentas: ['Faca / Tesoura'] }
    ]
  },
  {
    id: 'abobrinha-italiana',
    nome: 'Abobrinha italiana (Tronco)',
    categoria: 'Frutos e Legumes',
    clima: 'Ameno a quente (18°C a 28°C). Sensível ao frio intenso.',
    solo: 'Fértil, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Caserta e Clarita.',
    meses: 'Primavera e Verão (Setembro a Fevereiro).',
    agua: 'Média de 4 litros por planta por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias ao redor da moita.' },
      { titulo: 'Início da colheita', valor: '45 a 55 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Planta em moita de 1m de diâmetro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Cova de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar cova', detalhe: 'Misturar o esterco bem curtido e NPK.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 1m x 0.8m.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas constantes', detalhe: 'Regar o solo sem molhar o miolo das folhas.', ferramentas: ['Regador sem crivo'] },
      { id: 6, titulo: 'Controle do oídio', detalhe: 'Inspecionar manchas brancas nas folhas velhas.', ferramentas: ['Calda de leite / Poda'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar aos 20 e 40 dias com NPK 10-10-10.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos jovens (15 a 20cm) com frequência para estimular novos frutos.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'abobrinha-menina',
    nome: 'Abobrinha menina (Verde)',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 30°C).',
    solo: 'Fértil, rico em húmus. pH: 6.0 a 6.8.',
    variedades: 'Menina Brasileira de Tronco.',
    meses: 'Primavera e Verão.',
    agua: 'Média de 4 litros por cova por dia.',
    diasColheita: 55,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar local', detalhe: 'Preparação do terreno.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Cova de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar', detalhe: 'Misturar esterco e adubo mineral.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar', detalhe: 'Espaçamento de 1m x 1m.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regar', detalhe: 'Rega diária na base.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Retirar folhas velhas amareladas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação extra', detalhe: 'Adubar na fase de floração.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher frutos ainda verdes e tenros com 20cm.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'aipim',
    nome: 'Aipim (Mandioca / Macaxeira)',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e tropical (20°C a 30°C). Sensível a geadas.',
    solo: 'Profundo, solto, leve, arenoso e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Mandioca-Mansa, Vassourinha e Cacau.',
    meses: 'Início da época chuvosa (Setembro a Novembro).',
    agua: 'Resistente à seca após enraizar. Irrigação moderada.',
    diasColheita: 300,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 a 40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de esterco por cova/metro.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar bem para o crescimento das raízes.' },
      { titulo: 'Início da colheita', valor: '8 a 12 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Capina completa e eliminação de pedras.', ferramentas: ['Enxada', 'Foice'] },
      { id: 2, titulo: 'Cavar leiras ou covas', detalhe: 'Montar leiras (camas altas) ou covas profundas.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar o solo', detalhe: 'Misturar esterco e adubo fosfatado no solo.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar as manivas', detalhe: 'Plantar manivas (pedaços de caule de 15 a 20cm) na horizontal ou levemente inclinadas a 10cm de profundidade com espaçamento de 1m x 0.6m.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Regas iniciais', detalhe: 'Regar até a brotação das primeiras folhas.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Capina aos 30 e 60 dias', detalhe: 'Manter a área totalmente livre de mato concorrente.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Amontoa', detalhe: 'Chegar terra na base do caule para cobrir raízes expostas.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a rama a 20cm do solo e arrancar o pé puxando o caule com auxílio de alavanca se o solo estiver duro.', ferramentas: ['Enxadão / Alavanca'] }
    ]
  },
  {
    id: 'alho',
    nome: 'Alho',
    categoria: 'Bulbos e Condimentos',
    clima: 'Frio a ameno (10°C a 20°C). Exige frio na fase inicial para formar o bulbo.',
    solo: 'Leve, solto, fértil e muito bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Alho Roxo, Alho Branco e Chileninho.',
    meses: 'Outono e Inverno (Abril a Junho).',
    agua: 'Moderada. Reduzir e suspender regas próximo à colheita.',
    diasColheita: 130,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco ou composto bem decomposto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro de canteiro).' },
      { titulo: 'Afofar a terra', valor: 'Muito importante deixar a terra bem leve.' },
      { titulo: 'Início da colheita', valor: '120 a 150 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e destorroamento', detalhe: 'Deixar o canteiro sem torrões ou pedras.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Descompactar os primeiros 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Formar canteiro elevado', detalhe: 'Canteiro de 15 a 20cm de altura para drenagem perfeita.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Debulhar a cabeça de alho', detalhe: 'Selecionar os maiores dentes (dentes de ponta para cima).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Plantar os dentes', detalhe: 'Plantar a 3cm de profundidade com espaçamento de 15x10cm.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regas moderadas', detalhe: 'Manter úmido sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Limpeza manual', detalhe: 'Mantenha o canteiro totalmente limpo de ervas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Cura e colheita', detalhe: 'Suspender regas quando as folhas começarem a amarelar (100 dias). Arrancar e deixar secar ao sol (cura) por 7 a 10 dias.', ferramentas: ['Mão / Ancinho'] }
    ]
  }
];

[
  {
    id: 'araruta',
    nome: 'Araruta',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e úmido (20°C a 30°C). Sensível a geadas.',
    solo: 'Fértil, leve, solto, rico em matéria orgânica e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Araruta Comum e Araruta Caipira.',
    meses: 'Início da Primavera.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 270,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Garantir terra bem solta para expansão dos rizomas.' },
      { titulo: 'Início da colheita', valor: '8 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar o terreno', detalhe: 'Remover vegetação e pedras.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Preparar leiras ou canteiros', detalhe: 'Montar canteiros elevados.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Incorporar matéria orgânica bem decomposta.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar rizomas', detalhe: 'Plantar rizomas/rizomatos a 8cm de profundidade (espaçamento 80x40cm).', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Manter a umidade constante no início.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Capinas', detalhe: 'Manter o cultivo livre de mato.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar os rizomas quando a folhagem secar completamente.', ferramentas: ['Enxadão / Garfo de horta'] }
    ]
  },
  {
    id: 'batata-inglesa',
    nome: 'Batata-inglesa',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno a frio (15°C a 20°C). Sensível ao calor e geadas fortes.',
    solo: 'Solto, leve, profundo, bem drenado e fértil. pH: 5.0 a 6.0.',
    variedades: 'Ágata, Asterix e Atlantic.',
    meses: 'Outono/Inverno no SE/S ou Primavera em regiões mais frias.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por metro de sulco).' },
      { titulo: 'Afofar a terra', valor: 'Fundamental para não deformar os tubérculos.' },
      { titulo: 'Início da colheita', valor: '80 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Remover pedras e matos do canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Descompactar bem o solo até 30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Abrir sulcos', detalhe: 'Abrir sulcos de 10 a 12cm de profundidade.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Colocar composto e adubo no fundo do sulco e cobrir levemente com terra.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar batata-semente', detalhe: 'Colocar batatas brotadas com brotos para cima (espaçamento 40x80cm).', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regar', detalhe: 'Irrigar com frequência sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Amontoa', detalhe: 'Puxar terra na base das hastes aos 30 e 50 dias para cobrir tubérculos e evitar esverdeamento.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta quando a ramagem amarelar e secar.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'batata-doce-roxa',
    nome: 'Batata-doce roxa',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente (20°C a 30°C). Não suporta geadas.',
    solo: 'Arenoso ou franco-arenoso, bem drenado, profundo. pH: 5.5 a 6.5.',
    variedades: 'Roxa Tradicional e Beauregard Roxa.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada (2 a 3 litros por m² por dia). Resistente à seca moderada.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Indispensável para raízes lisas e bem formadas.' },
      { titulo: 'Início da colheita', valor: '110 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Capina geral da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar a terra profundamente.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Fazer camalhões/leiras', detalhe: 'Elevar leiras de 25 a 30cm de altura.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar leiras', detalhe: 'Misturar matéria orgânica na leira.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar ramas', detalhe: 'Enterrar estacas/ramas de 20 a 30cm na leira (espaçamento 80x30cm).', ferramentas: ['Mão / Colher de jardim'] },
      { id: 6, titulo: 'Regas iniciais', detalhe: 'Manter úmido nas primeiras 3 semanas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Manter livre de ervas invasoras no início.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar as raízes com cuidado para não danificar a casca.', ferramentas: ['Garfo de horta / Enxadão'] }
    ]
  },
  {
    id: 'batata-doce-branca',
    nome: 'Batata-doce branca',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e ensolarado (20°C a 30°C).',
    solo: 'Leve, arenoso, profundo e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Branca Comum e Rainha Branca.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada (2 a 3 litros por m² por dia).',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Preparar leiras altas e leves.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Remover vegetação concorrente.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar solo', detalhe: 'Descompactar bem.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Formar leiras', detalhe: 'Montar camalhões com 30cm de altura.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar o composto nas leiras.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar ramas', detalhe: 'Fixar ramos saudáveis na leira.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regas', detalhe: 'Irrigação regular até enraizar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Capina inicial', detalhe: 'Proteger o início do crescimento.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar as batatas com garfo de horta.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'batata-baroa',
    nome: 'Batata-baroa (Mandioquinha)',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno e ameno-frio (15°C a 21°C). Exige clima ameno constante.',
    solo: 'Fértil, leve, profundo, sem pedras e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Amarela de Carandaí e Senador Amaral.',
    meses: 'Outono e Inverno (Março a Junho).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Essencial descompactar até o fundo.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza minuciosa', detalhe: 'Retirar pedras e torrões.', ferramentas: ['Enxada', 'Peneira'] },
      { id: 2, titulo: 'Cavar profundamente', detalhe: 'Descompactar até 35cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Formar canteiro elevado', detalhe: 'Facilita a drenagem e desenvolvimento.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação balanceada', detalhe: 'Misturar esterco bem curtido.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar filhotes (filhotes/mudas)', detalhe: 'Destacar os filhotes da cabeça da planta e destacar topo (espaçamento 70x30cm).', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas frequentes', detalhe: 'Solo sempre ligeiramente úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manutenção e capina', detalhe: 'Limpeza constante.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar touceiras inteiras com cuidado para não quebrar raízes.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'batata-yacon',
    nome: 'Batata-yacon',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno a fresco (12°C a 22°C). Não Tolera geadas nem calor excessivo.',
    solo: 'Fértil, profundo, rico em matéria orgânica e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Yacon Tradicional.',
    meses: 'Inicio da Primavera ou Outono.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3.5 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Muito profundo para permitit raízes grandes.' },
      { titulo: 'Início da colheita', valor: '7 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Retirar detritos da área.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar profundo', detalhe: 'Aerar o solo até 40cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Preparar covas', detalhe: 'Abrir covas com espaçamento de 1m x 0.8m.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Adubar cova', detalhe: 'Misturar abundante adubo orgânico.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar propagábulos/rizomas', detalhe: 'Plantar as coroas/rizomas a 6cm de profundidade.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Manter a umidade frequente.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Amontoa', detalhe: 'Adicionar terra no tronco na metade do ciclo.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher após florada e secagem da parte aérea.', ferramentas: ['Garfo de horta / Enxadão'] }
    ]
  },
  {
    id: 'berinjela',
    nome: 'Berinjela',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 30°C). Exige bastante sol e calor.',
    solo: 'Fértil, leve, rico em matéria orgânica, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Berinjela Preta Comprida, Napolitana e Ciça.',
    meses: 'Primavera e Verão (Setembro a Fevereiro).',
    agua: 'Média de 4 litros por planta por dia.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias ao redor da copa.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar canteiro', detalhe: 'Capinar a área de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar covas', detalhe: 'Misturar esterco e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 80x50cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Tutoramento', detalhe: 'Instalar estaca de madeira ao lado para amarrar a planta.', ferramentas: ['Estaca', 'Barbante'] },
      { id: 6, titulo: 'Regas constantes', detalhe: 'Irrigar bem sem encharcar as raízes.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Desbrota baixa', detalhe: 'Remover brotos abaixo da primeira bifurcação.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar o fruto ainda brilhante com pedúnculo.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'beterraba',
    nome: 'Beterraba',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno a frio (15°C a 22°C). Tolerante a frio suave.',
    solo: 'Leve, profundo, sem pedras, rico em matéria orgânica. pH: 6.0 a 7.5.',
    variedades: 'Early Wonder, Tall Top e Detroit.',
    meses: 'Abril a Julho (Ano todo em regiões de altitude).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Indispensável solo solto sem pedras.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar e peneirar', detalhe: 'Retirar qualquer pedra para não deformar a raiz.', ferramentas: ['Enxada', 'Peneira'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Preparar canteiro', detalhe: 'Elevar canteiro em 15cm.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Incorporar adubo orgânico ao solo.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Semear / Transplantar', detalhe: 'Espaçamento de 25x10cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Desbaste', detalhe: 'Se semeado direto, desbastar para 10cm entre plantas.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Regar', detalhe: 'Rega regular diária.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar manualmente quando a raiz atingir 6 a 8cm de diâmetro.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cara',
    nome: 'Cará',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e úmido (22°C a 30°C).',
    solo: 'Fértil, profundo, leve, bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Cará Moela, Cará São Thomé e Cará da Terra.',
    meses: 'Primavera (Setembro a Novembro).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Terreno fofo garante túberas bem formadas.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar a área', detalhe: 'Capinar o local.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar profundo', detalhe: 'Aerar até 35cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar leiras ou covas', detalhe: 'Abrir covas espaçosas (1m x 0.5m).', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Misturar esterco e adubo no solo da cova.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar túberas-semente', detalhe: 'Enterrar os pedaços brotados a 8cm de profundidade.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Tutoramento', detalhe: 'Instalar varas/tutores para apoiar as trepadeiras.', ferramentas: ['Vara de bambu'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Limpeza de invasoras.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar quando a rama secar completamente.', ferramentas: ['Garfo de horta / Enxadão'] }
    ]
  },
  {
    id: 'cardo',
    nome: 'Cardo',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (10°C a 18°C). Resiste a baixas temperaturas.',
    solo: 'Profundo, rico em matéria orgânica, fresco e drenado. pH: 6.0 a 7.0.',
    variedades: 'Cardo Cheno e Cardo de Madrid.',
    meses: 'Outono.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Necessário para amontoa fácil.' },
      { titulo: 'Início da colheita', valor: '140 a 160 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza do local', detalhe: 'Preparação do solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar profundo', detalhe: 'Aerar até 35cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar solo', detalhe: 'Adicionar adubo orgânico ao canteiro.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento amplo de 1m x 0.8m.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas diárias', detalhe: 'Manter a umidade.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Estiolamento/Branqueamento', detalhe: 'Amarrar talos e envolver em papel pardo 3 semanas antes de colher para amaciar.', ferramentas: ['Barbante', 'Papel pardo'] },
      { id: 7, titulo: 'Amontoa', detalhe: 'Acumular terra ao redor da base protegida.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a planta inteira na base.', ferramentas: ['Faca grande'] }
    ]
  },
  {
    id: 'cebola-branca',
    nome: 'Cebola branca',
    categoria: 'Bulbos e Condimentos',
    clima: 'Ameno a frio na fase vegetativa e quente/seco no amadurecimento (13°C a 24°C).',
    solo: 'Leve, solto, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Empasc 352 e White Grano.',
    meses: 'Outono e Inverno (Abril a Junho).',
    agua: 'Média de 3 litros por m² por dia. Suspender antes da colheita.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Solo solto evita deformação dos bulbos.' },
      { titulo: 'Início da colheita', valor: '140 a 160 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e alinhamento', detalhe: 'Remover ervas e nivelar o canteiro.', ferramentas: ['Enxada', 'Rodo de horta'] },
      { id: 2, titulo: 'Cavar e soltar', detalhe: 'Descompactar os primeiros 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro elevado', detalhe: 'Canteiro de 15cm para drenagem.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubação', detalhe: 'Misturar o composto ao solo.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Transplantar mudas', detalhe: 'Plantar mudas finas com espaçamento de 15x10cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas moderadas', detalhe: 'Irrigar sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Capina manual', detalhe: 'Manter canteiro totalmente limpo.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Cura e Colheita', detalhe: 'Arrancar quando a rama "estalar" e tombar. Secar ao sol por 10 dias.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cebola-roxa',
    nome: 'Cebola roxa',
    categoria: 'Bulbos e Condimentos',
    clima: 'Ameno com dias longos para formação do bulbo (13°C a 25°C).',
    solo: 'Fértil, leve, solto e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Roxa do Barreiro e Red Creole.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 litros por m² por dia. Suspender na cura.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2.5 kg de esterco bem decomposto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Deixar a terra leve antes de plantar.' },
      { titulo: 'Início da colheita', valor: '140 a 160 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Retirar ervas daninhas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Canteiro elevado', detalhe: 'Construir canteiros para drenagem.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar composto bem curtido.', ferramentas: ['Ancinho'] },
      { id: 5, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 15x10cm.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Manter o solo levemente úmido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Limpeza de invasoras', detalhe: 'Limpeza com sacho suave.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita e cura', detalhe: 'Arrancar quando as folhas tombarem e secar ao sol.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cenoura',
    nome: 'Cenoura',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno (15°C a 22°C). Algumas variedades toleram calor.',
    solo: 'Muito leve, profundo, arenoso, sem pedras ou torrões. pH: 6.0 a 6.8.',
    variedades: 'Brasília (para calor), Nantes e Kuroda.',
    meses: 'Ano todo (varando a variedade conforme a época).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto muito bem decomposto (evitar esterco fresco).' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Crítico: peneirar os 30cm do solo.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Peneirar solo', detalhe: 'Remover absolutamente todas as pedras para evitar cenouras bifurcadas.', ferramentas: ['Enxada', 'Peneira'] },
      { id: 2, titulo: 'Cavar profundamente', detalhe: 'Descompactar a 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar canteiro plano', detalhe: 'Deixar o canteiro reto e macio.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Semeadura em sulcos', detalhe: 'Semear em sulcos rasos de 1cm (linhas separadas por 20cm).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas suaves', detalhe: 'Regas com chuveirinho fino para não enterrar a semente.', ferramentas: ['Regador com crivo fino'] },
      { id: 6, titulo: 'Primeiro e segundo desbaste', detalhe: 'Aos 15 e 30 dias, deixar 5cm entre as plantas.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Cobertura leve', detalhe: 'Manter a cabeça da cenoura coberta de terra para não esverdear.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Puxar as cenouras pela ramagem com a terra úmida.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'chuchu',
    nome: 'Chuchu',
    categoria: 'Frutos e Legumes',
    clima: 'Quente e úmido (18°C a 28°C). Sensível a geadas e frio prolongado.',
    solo: 'Fértil, rico em matéria orgânica, profundo e bem drenado. pH: 5.5 a 6.8.',
    variedades: 'Chuchu Verde Claro e Verde Escuro.',
    meses: 'Primavera (Setembro a Novembro).',
    agua: 'Alta exigência. Média de 5 litros por cova por dia.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (80g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Ao redor da cova no plantio.' },
      { titulo: 'Início da colheita', valor: '90 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Construir latada/pérgola', detalhe: 'Estrutura de arame ou bambu a 1,8m de altura para suporte.', ferramentas: ['Estacas', 'Arame'] },
      { id: 2, titulo: 'Cavar cova ampla', detalhe: 'Abrir cova de 40x40x40cm perto da estrutura.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubar a cova', detalhe: 'Incorporar esterco e adubo fosfatado 15 dias antes.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar o fruto brotado', detalhe: 'Deitar o chuchu brotado cobrindo metade dele com terra.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas abundantes', detalhe: 'Manter a cova sempre bem úmida.', ferramentas: ['Regador / Mangueira'] },
      { id: 6, titulo: 'Guiar as ramas', detalhe: 'Amarrar as primeiras ramas no tutor até subirem na latada.', ferramentas: ['Barbante'] },
      { id: 7, titulo: 'Adubação de manutenção', detalhe: 'Adubar ao redor da cova a cada 60 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os frutos macios antes que a casca endureça.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'cogumelo-paris',
    nome: 'Cogumelo Paris (Champignon)',
    categoria: 'Fungos Cultivados',
    clima: 'Ambiente controlado e frio (14°C a 18°C) sem luz solar direta.',
    solo: 'Substrato composto de palha e esterco pasteurizado coberto com turfa.',
    variedades: 'Agaricus bisporus (Paris / Champignon).',
    meses: 'Ano todo (em ambiente controlado).',
    agua: 'Nebulização leve para manter umidade relativa do ar acima de 85%.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: 'Não aplicável (cultivo em caixas/prateleiras).' },
      { titulo: 'Adubação Orgânica', valor: 'Substrato compostado específico.' },
      { titulo: 'Adubação Química', valor: 'Não se aplica.' },
      { titulo: 'Afofar a terra', valor: 'Não se aplica.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias após a inoculação.' }
    ],
    passos: [
      { id: 1, titulo: 'Adquirir substrato inoculado', detalhe: 'Utilizar composto pronto inoculado com o micélio.', ferramentas: ['Caixas de cultivo'] },
      { id: 2, titulo: 'Acomodar em local escuro', detalhe: 'Colocar em sala limpa, fresca e sem luz do sol.', ferramentas: ['Prateleiras'] },
      { id: 3, titulo: 'Aplicar camada de cobertura', detalhe: 'Cobrir com 4cm de camada de turfa/calcário úmida.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Controle de umidade', detalhe: 'Borrifar água nas paredes e superfície diariamente.', ferramentas: ['Borrifeador / Nebulizador'] },
      { id: 5, titulo: 'Aeração', detalhe: 'Garantir renovação suave de ar sem correntes frias secas.', ferramentas: ['Ventilador leve'] },
      { id: 6, titulo: 'Acompanhar "Pinnhead"', detalhe: 'Aguardar a aparição das cabeças dos cogumelos.', ferramentas: ['Olho nu'] },
      { id: 7, titulo: 'Manutenção de temperatura', detalhe: 'Manter estritamente entre 15°C e 18°C.', ferramentas: ['Termômetro'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Girar e destacar o cogumelo fechado sem cortar a base.', ferramentas: ['Mão (com luva)'] }
    ]
  },
  {
    id: 'cogumelo-shimeji',
    nome: 'Cogumelo Shimeji',
    categoria: 'Fungos Cultivados',
    clima: 'Ambiente úmido e fresco (18°C a 24°C) com sombra ou luz indireta.',
    solo: 'Substrato de serragem de madeira de lei, bagaço de cana ou palha pasteurizados.',
    variedades: 'Shimeji Branco e Shimeji Preto (Pleurotus ostreatus).',
    meses: 'Ano todo.',
    agua: 'Borrife de água 3 a 4 vezes ao dia para manter umidade > 80%.',
    diasColheita: 25,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: 'Não aplicável (cultivo em blocos/sacos).' },
      { titulo: 'Adubação Orgânica', valor: 'Substrato lignocelulósico suplementado.' },
      { titulo: 'Adubação Química', valor: 'Não se aplica.' },
      { titulo: 'Afofar a terra', valor: 'Não se aplica.' },
      { titulo: 'Início da colheita', valor: '20 a 30 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparar/Adquirir blocos', detalhe: 'Utilizar sacos de substrato colonizados por micélio.', ferramentas: ['Sacos de cultivo'] },
      { id: 2, titulo: 'Fazer aberturas', detalhe: 'Efetuar pequenos cortes em X no saco plástico.', ferramentas: ['Estilete higienizado'] },
      { id: 3, titulo: 'Posicionar em local úmido', detalhe: 'Ambiente sombreado com ventilação indireta.', ferramentas: ['Estufa / Prateleira'] },
      { id: 4, titulo: 'Borrifação constante', detalhe: 'Borrifar água em névoa sobre os sacos várias vezes ao dia.', ferramentas: ['Borrifador'] },
      { id: 5, titulo: 'Indução de frutificação', detalhe: 'Aguardar o aparecimento dos buquês de primórdios.', ferramentas: ['Olho nu'] },
      { id: 6, titulo: 'Crescimento dos buquês', detalhe: 'Os cogumelos crescem rapidamente em 4 a 6 dias.', ferramentas: ['Borrifador'] },
      { id: 7, titulo: 'Aeração regular', detalhe: 'Manter renovação de ar para evitar chapéus deformados.', ferramentas: ['Exaustor / Janela'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Destacar o buquê inteiro puxando pela base com as mãos limpas.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cogumelo-shiitake',
    nome: 'Cogumelo Shiitake',
    categoria: 'Fungos Cultivados',
    clima: 'Fresco e úmido (15°C a 22°C). Tolerante a choques térmicos.',
    solo: 'Toras de eucalipto/carvalho ou blocos axênicos de serragem.',
    variedades: 'Lentinula edodes (Shiitake).',
    meses: 'Ano todo.',
    agua: 'Imersão de toras em água gelada ou regas em blocos.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: 'Não aplicável (cultivo em toras ou blocos).' },
      { titulo: 'Adubação Orgânica', valor: 'Madeira/serragem lignificada.' },
      { titulo: 'Adubação Química', valor: 'Não se aplica.' },
      { titulo: 'Afofar a terra', valor: 'Não se aplica.' },
      { titulo: 'Início da colheita', valor: '6 a 12 meses (toras) ou 60 dias (blocos).' }
    ],
    passos: [
      { id: 1, titulo: 'Inocular toras/blocos', detalhe: 'Introduzir cavilhas de micélio nos furos das toras e selar com cera.', ferramentas: ['Furadeira', 'Cera de abelha'] },
      { id: 2, titulo: 'Incubação', detalhe: 'Descansar as toras em local escuro e úmido por 6 a 9 meses.', ferramentas: ['Terreiro sombreado'] },
      { id: 3, titulo: 'Choque térmico e hídrico', detalhe: 'Submergir toras em água fria por 24 horas para induzir frutificação.', ferramentas: ['Tanque de água'] },
      { id: 4, titulo: 'Disposição vertical', detalhe: 'Acomodar as toras inclinadas em local úmido.', ferramentas: ['Suporte de madeira'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Manter as toras molhadas diariamente.', ferramentas: ['Mangueira / Aspersor'] },
      { id: 6, titulo: 'Frutificação', detalhe: 'Observar o surgimento dos cogumelos nos furos.', ferramentas: ['Olho nu'] },
      { id: 7, titulo: 'Repouso', detalhe: 'Após colheita, descansar a tora por 60 dias antes de novo choque.', ferramentas: ['Sombrite'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar o cabinho do cogumelo bem rente à tora.', ferramentas: ['Faca ou Tesoura'] }
    ]
  },
  {
    id: 'ervilha-em-grao',
    nome: 'Ervilha em grão',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (13°C a 18°C). Sensível a altas temperaturas e secas.',
    solo: 'Leve, fértil, bem drenado, com boa matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Ervilha Triunfo e Torta de Flor Branca (para grãos).',
    meses: 'Outono e Inverno (Abril a Junho).',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 85,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Cuidado ao redor das raízes frágeis.' },
      { titulo: 'Início da colheita', valor: '80 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e capina', detalhe: 'Limpar a área de cultivo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Aerar a terra até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Instalar estaqueamento', detalhe: 'Montar tutores/redes de apoio para variedades trepadeiras.', ferramentas: ['Estacas', 'Rede'] },
      { id: 4, titulo: 'Semeadura', detalhe: 'Semear a 3cm de profundidade (espaçamento 40x10cm).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas', detalhe: 'Manter a terra úmida durante germinação e floração.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Condução', detalhe: 'Guiar as gavinhas nas estacas.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Eliminar plantas daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens quando os grãos estiverem bem estufados.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'fava',
    nome: 'Fava',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 20°C). Rústica.',
    solo: 'Fértil, argilo-arenoso, bem drenado. pH: 6.0 a 7.5.',
    variedades: 'Fava Orelha de Padre e Fava Branca.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 litros por m² por dia.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Garantir boa drenagem.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar terreno', detalhe: 'Preparo padrão.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar solo', detalhe: 'Descompactar a 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Colocar suporte', detalhe: 'Estaquear se for variedade trepadeira.', ferramentas: ['Estacas'] },
      { id: 4, titulo: 'Semear', detalhe: 'Plantar sementes a 4cm de profundidade (espaçamento 60x30cm).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regar', detalhe: 'Irrigação regular.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Amontoa', detalhe: 'Achegar terra ao caule no início do crescimento.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Capinas', detalhe: 'Manter limpo.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher vagens cheias para grão verde ou secas para guardar.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'gengibre',
    nome: 'Gengibre',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e úmido (22°C a 30°C). Requer meia-sombra ou sol filtrado.',
    solo: 'Rico em matéria orgânica, leve, profundo e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Gengibre Gigante e Gengibre Caipira.',
    meses: 'Inicio da Primavera (Setembro a Outubro).',
    agua: 'Elevada. Manter o solo constantemente úmido sem encharcar.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Terra solta é essencial para os rizomas expandirem.' },
      { titulo: 'Início da colheita', valor: '7 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar e sombrear', detalhe: 'Escolher local com luz filtrada.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar profundamente', detalhe: 'Aerar até 30cm de profundidade.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar sulcos/leiras', detalhe: 'Criar leiras de 20cm de altura.', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar', detalhe: 'Misturar bastante matéria orgânica.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar rizomas', detalhe: 'Plantar pedaços de rizoma com gemas a 5cm de profundidade (espaçamento 40x20cm).', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regar', detalhe: 'Regas frequentes mantendo umidade firme.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Amontoa periódica', detalhe: 'Cobrir rizomas expostos com terra/composto aos 60 e 120 dias.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar os rizomas quando a folhagem secar e amarelar.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'gari',
    nome: 'Gari (Gengibre conserva)',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e úmido (22°C a 30°C). Cultivo focado em colheita jovem.',
    solo: 'Leve, fértil, muito solto e drenado. pH: 5.5 a 6.5.',
    variedades: 'Gengibre Rosa / Gigante.',
    meses: 'Primavera.',
    agua: 'Manter solo constantemente úmido.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Essencial para rizomas tenros e sem fibras.' },
      { titulo: 'Início da colheita', valor: '5 a 6 meses (colheita precoce).' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local', detalhe: 'Solo leve em meia-sombra.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e aerar', detalhe: 'Descompactar bem o canteiro.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação rica', detalhe: 'Incorporar matéria orgânica bem decomposta.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar rizomas', detalhe: 'Plantar pedaços com brotos jovens.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas constantes', detalhe: 'Garantir umidade para crescimento rápido.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Amontoa', detalhe: 'Puxar terra para cobrir novos brotos rosa.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Monitoramento', detalhe: 'Acompanhar brotação sem deixar criar fibras duras.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita jovem', detalhe: 'Arrancar os rizomas ainda rosados e sem fibras para conserva.', ferramentas: ['Garfo de horta'] }
    ]
  },
  {
    id: 'inhame',
    nome: 'Inhame',
    categoria: 'Raízes e Tubérculos',
    clima: 'Quente e úmido (20°C a 30°C). Sensível a geadas.',
    solo: 'Profundo, franco-arenoso, solto e rico em matéria orgânica. pH: 5.5 a 6.5.',
    variedades: 'Inhame Chinês, Da Costa e São Tomé.',
    meses: 'Setembro a Novembro.',
    agua: 'Média de 4 litros por m² por dia.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Crucial para o desenvolvimento dos túberes.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Limpeza profunda do solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e soltar', detalhe: 'Descompactar até 35cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Montar matumbas/covas', detalhe: 'Fazer morrotes de terra de 30cm de altura (espaçamento 80x40cm).', ferramentas: ['Enxada'] },
      { id: 4, titulo: 'Adubar morrotes', detalhe: 'Incorporar esterco bem curtido.', ferramentas: ['Pá'] },
      { id: 5, titulo: 'Plantar taro/cormos', detalhe: 'Plantar cormos-semente no topo do morrote a 8cm de profundidade.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Regas', detalhe: 'Manter a terra úmida.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Amontoa', detalhe: 'Chegar terra na base aos 60 dias.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar os cormos quando as folhas secarem.', ferramentas: ['Garfo de horta / Enxadão'] }
    ]
  },
  {
    id: 'jilo',
    nome: 'Jiló',
    categoria: 'Frutos e Legumes',
    clima: 'Quente (20°C a 32°C). Muito sensível ao frio e geadas.',
    solo: 'Fértil, leve, bem drenado e rico em matéria orgânica. pH: 5.5 a 6.5.',
    variedades: 'Jiló Morro Redondo e Comprido Green.',
    meses: 'Primavera e Verão (Ano todo em regiões quentes).',
    agua: 'Média de 3 a 4 litros por planta por dia.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'A cada 20 dias ao redor da moita.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Limpeza e capina do local.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Aerar a terra até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar cova', detalhe: 'Incorporar o adubo orgânico e NPK.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Espaçamento de 1m x 0.8m em sol pleno.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Tutoramento', detalhe: 'Atar a planta a uma estaca para suportar a carga de frutos.', ferramentas: ['Estaca', 'Barbante'] },
      { id: 6, titulo: 'Regas regulares', detalhe: 'Irrigar o solo sem encharcar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar NPK 10-10-10 aos 30 e 60 dias pós-plantio.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher frutos verdes e firmes (antes de amarelarem).', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'labaca',
    nome: 'Labaça (Azededa-crespa)',
    categoria: 'PANC',
    clima: 'Ameno a frio (12°C a 22°C). Muito rústica.',
    solo: 'Adaptável, prefere solos úmidos e férteis. pH: 5.5 a 6.8.',
    variedades: 'Labaça Comum (Rumex crispus).',
    meses: 'Outono e Primavera.',
    agua: 'Média a alta. Aprecia umidade.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Soltar a camada superficial.' },
      { titulo: 'Início da colheita', valor: '45 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar canteiro', detalhe: 'Retirar matos indesejados.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar solo', detalhe: 'Aerar até 20cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar', detalhe: 'Incorporar adubo orgânico.', ferramentas: ['Ancinho'] },
      { id: 4, titulo: 'Semear / Plantar', detalhe: 'Espaçamento de 30x20cm.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regas diárias', detalhe: 'Manter a terra bem úmida.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Poda de hastes florais', detalhe: 'Cortar pendões florais para estimular folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Capina', detalhe: 'Limpeza ao redor da touceira.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas jovens da base.', ferramentas: ['Faca'] }
    ]
  },
  {
    id: 'maxixe',
    nome: 'Maxixe',
    categoria: 'Frutos e Legumes',
    clima: 'Quente e tropical (22°C a 32°C). Não suporta frio.',
    solo: 'Fértil, leve, rico em matéria orgânica, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Maxixe do Norte e Maxixe Liso.',
    meses: 'Primavera e Verão.',
    agua: 'Média de 3 a 4 litros por m² por dia.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Ao redor da cova inicial.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Planta de hábito prostrado/trepador.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar covas', detalhe: 'Covas de 30x30cm (espaçamento 1m x 1m).', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar covas', detalhe: 'Misturar esterco curtido no solo.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Semear/Plantar', detalhe: 'Colocar 3 sementes ou 1 muda por cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas', detalhe: 'Regar diariamente sem encharcar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Condução (Opcional)', detalhe: 'Pode crescer rasteiro ou tutorado em cercas.', ferramentas: ['Cerca / Barbante'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Capina das entrelinhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos tenros e verdes com frequência.', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'milho-verde',
    nome: 'Milho-verde',
    categoria: 'Cereais e Grãos',
    clima: 'Quente (20°C a 30°C). Exige sol pleno durante todo o ciclo.',
    solo: 'Fértil, profundo, rico em matéria orgânica e nitrogênio. pH: 5.5 a 6.8.',
    variedades: 'BR 106, AG 1051 e Milho Doce.',
    meses: 'Outubro a Fevereiro (Época das chuvas).',
    agua: 'Média de 4 a 5 litros por m² por dia (crítico no pendamento).',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por metro de sulco.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por metro de sulco).' },
      { titulo: 'Afofar a terra', valor: 'Aerar bem as linhas de plantio.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área ampla', detalhe: 'Plantio deve ser feito em blocos (linhas paralelas) para boa polinização pelo vento.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar e preparar sulcos', detalhe: 'Abrir sulcos de 5cm de profundidade com 80cm de distância entre linhas.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação de plantio', detalhe: 'Incorporar esterco e adubo fosfatado no sulco e cobrir com leve camada de terra.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Semear', detalhe: 'Colocar sementes a cada 20cm ao longo do sulco.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas abundantes', detalhe: 'Garantir boa irrigação, principalmente na fase da floração e formação de espigas.', ferramentas: ['Regador / Mangueira'] },
      { id: 6, titulo: 'Amontoa e adubação de cobertura', detalhe: 'Aos 30 dias, aplicar adubo nitrogenado (Ureia ou Esterco de Galinha) e chegar terra na base das plantas.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Capina', detalhe: 'Manter a área limpa de ervas daninhas até o fechamento das folhas.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando os cabelos da espiga estiverem marrom-escuros e os grãos soltarem "leite" ao pressionar.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'nabo',
    nome: 'Nabo',
    categoria: 'Raízes e Tubérculos',
    clima: 'Ameno a frio (12°C a 20°C).',
    solo: 'Leve, solto, sem pedras e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Nabo Comprido de Milão e Nabo Redondo.',
    meses: 'Outono e Inverno.',
    agua: 'Média de 3 litros por m² por dia.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro).' },
      { titulo: 'Afofar a terra', valor: 'Solo solto para raiz uniforme.' },
      { titulo: 'Início da colheita', valor: '45 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e peneiramento', detalhe: 'Deixar o solo fofo e sem pedras.', ferramentas: ['Enxada', 'Peneira'] },
      { id: 2, titulo: 'Cavar o solo', detalhe: 'Descompactar até 25cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Nivelar canteiro', detalhe: 'Montar canteiro plano.', ferramentas: ['Rodo de horta'] },
      { id: 4, titulo: 'Semeadura', detalhe: 'Semear em sulcos rasos de 1cm (linhas separadas por 25cm).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar 10cm entre plantas aos 15 dias.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Regas diárias', detalhe: 'Manter umidade uniforme para não amargar.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Capina leve', detalhe: 'Remover daninhas.', ferramentas: ['Sacho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar quando a raiz atingir tamanho médio.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'palmito',
    nome: 'Palmito (Juçara / Pupunha)',
    categoria: 'Hortaliças',
    clima: 'Quente e úmido (22°C a 30°C). Exige alta pluviosidade.',
    solo: 'Profundo, fértil, rico em matéria orgânica e bem drenado. pH: 5.0 a 6.0.',
    variedades: 'Palmito Pupunha (multi-haste) e Palmito Juçara.',
    meses: 'Inicio da época chuvosa.',
    agua: 'Elevada. Necessita de irrigação constante ou chuva alta.',
    diasColheita: 540,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (100g por cova).' },
      { titulo: 'Afofar a terra', valor: 'No momento da abertura das covas.' },
      { titulo: 'Início da colheita', valor: '18 a 24 meses (Pupunha).' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza da área', detalhe: 'Limpar a área florestal ou de plantio.', ferramentas: ['Roçadeira / Enxada'] },
      { id: 2, titulo: 'Abrir covas profundas', detalhe: 'Covas de 40x40x40cm (espaçamento 2m x 1m).', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubação de cova', detalhe: 'Incorporar esterco e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar mudas', detalhe: 'Acomodar a muda com o torrão intacto.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Regas/Irrigação', detalhe: 'Irrigar com frequência em períodos secos.', ferramentas: ['Aspersor / Mangueira'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com NPK 10-10-10 a cada 4 meses.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Roçadas', detalhe: 'Manter a vegetação rasteira sob controle.', ferramentas: ['Roçadeira'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a haste do palmito a 20cm do solo quando o estipe atingir 8-10cm de diâmetro.', ferramentas: ['Serrote de poda / Machadinha'] }
    ]
  },
  {
    id: 'pampa',
    nome: 'Pampa (Pampas grass / Capim-dos-pampas)',
    categoria: 'Ornamentais / Fibras',
    clima: 'Ameno a quente (15°C a 28°C). Muito resistente e rústico.',
    solo: 'Adaptável a diversos solos, prefere bem drenados. pH: 5.5 a 7.0.',
    variedades: 'Cortaderia selloana.',
    meses: 'Primavera.',
    agua: 'Baixa a moderada. Muito resistente à seca após estabelecido.',
    diasColheita: 180,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Soltar a terra ao redor da cova.' },
      { titulo: 'Início da colheita', valor: '6 meses (para plumas ornamentais).' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área', detalhe: 'Escolher área isolada por ter folhas cortantes.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Cova de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubar cova', detalhe: 'Misturar o composto.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar muda', detalhe: 'Acomodar a muda no centro da cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Regas iniciais', detalhe: 'Regar até enraizar bem.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Poda anual', detalhe: 'Realizar poda drástica no final do inverno para renovação foliar.', ferramentas: ['Tesourão de poda / Luva grossa'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Praticamente isento de pragas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita de plumas', detalhe: 'Cortar as hastes com as plumas plumosas para arranjos.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pequi',
    nome: 'Pequi',
    categoria: 'Frutas / Árvores',
    clima: 'Quente e semiúmido (22°C a 34°C). Típico do Cerrado.',
    solo: 'Profundo, bem drenado, ácido a neutro. pH: 5.0 a 6.0.',
    variedades: 'Pequi do Cerrado (Caryocar brasiliense) com e sem espinho.',
    meses: 'Inicio da época chuvosa (Outubro a Dezembro).',
    agua: 'Baixa após o estabelecimento. Irrigar bem quando muda jovem.',
    diasColheita: 1460,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm.' },
      { titulo: 'Adubação Orgânica', valor: '8 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (150g por cova) + calcário.' },
      { titulo: 'Afofar a terra', valor: 'Cova grande e bem aerada para o pio da raiz pivotante.' },
      { titulo: 'Início da colheita', valor: '4 a 5 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpar área de pomar', detalhe: 'Árvore de grande porte. Reservar área de 8m x 8m.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Abrir cova grande', detalhe: 'Cova de 50x50x50cm.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 3, titulo: 'Adubação e calagem', detalhe: 'Misturar esterco, adubo e calcário 30 dias antes do plantio.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantar muda', detalhe: 'Retirar do saquinho sem quebrar o torrão e acomodar a muda.', ferramentas: ['Colher de jardim'] },
      { id: 5, titulo: 'Regar', detalhe: 'Regar 2 a 3 vezes por semana no primeiro ano.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Proteção/Coroa', detalhe: 'Fazer coroamento ao redor da muda para reter água e evitar mato.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Podas de formação', detalhe: 'Retirar galhos secos ou mal posicionados nos primeiros anos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Aguardar os frutos caírem naturalmente no chão quando maduros.', ferramentas: ['Mão / Luva'] }
    ]
  }
];

[
  {
    id: 'pepino-japones',
    nome: 'Pepino japonês',
    categoria: 'Hortaliças',
    clima: 'Quente e ameno (20°C a 30°C). Sensível a geadas.',
    solo: 'Fértil, leve, rico em matéria orgânica e bem drenado. pH: 5.8 a 6.8.',
    variedades: 'Aodake, Yoshinari, Tsuyotaro.',
    meses: 'Setembro a Fevereiro (Sul/Sudeste) / Ano todo (Norte/Nordeste).',
    agua: 'Moderada a alta. Manter o solo sempre úmido sem encharcar.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Até 25 cm de profundidade.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do solo', detalhe: 'Limpar e afofar o solo incorporando matéria orgânica.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Abertura de covas/sulcos', detalhe: 'Espaçamento de 1m entre linhas e 40cm entre plantas.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Tutoramento', detalhe: 'Instalar estaques ou redes para condução vertical da planta.', ferramentas: ['Bambu/Estatas', 'Fitilho'] },
      { id: 4, titulo: 'Plantio/Semeadura', detalhe: 'Semear de 2 a 3 sementes por cova (1,5 cm de profundidade).', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar apenas a muda mais vigorosa após germinação.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Irrigação', detalhe: 'Regar diariamente, preferencialmente no solo sem molhar as folhas.', ferramentas: ['Gotejamento / Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar NPK 10-10-10 a cada 15 dias após o florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos firmes e verdes antes que amarelem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pepino-caipira',
    nome: 'Pepino caipira',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 32°C). Não tolera frio intenso.',
    solo: 'Arenoso a argiloso, profundo, fértil e rico em matéria orgânica. pH: 5.5 a 6.5.',
    variedades: 'Caipira verde, Caipira paulista.',
    meses: 'Agosto a Março.',
    agua: 'Frequente. Irrigar para evitar amargor nos frutos.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo profundo do leito de plantio.' },
      { titulo: 'Início da colheita', valor: '55 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Descompactar o solo e aplicar calcário se necessário.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Espaçamento de 1m x 0,5m.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Adubação de cova', detalhe: 'Misturar esterco curtido e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantio', detalhe: 'Plantar sementes a 2 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Manter a umidade constante na fase de frutificação.', ferramentas: ['Mangueira / Aspersor'] },
      { id: 6, titulo: 'Tratos culturais', detalhe: 'Controlar ervas daninhas ao redor da planta.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio e nitrogênio durante o crescimento.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher frutos com 12 a 15 cm de comprimento.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimenta-biquinho',
    nome: 'Pimenta-biquinho',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente (20°C a 30°C). Requer boa luminosidade.',
    solo: 'Leve, bem drenado, fértil e rico em matéria orgânica. pH: 5.5 a 6.8.',
    variedades: 'Biquinho vermelha, Biquinho amarela.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada. Evitar o encharcamento das raízes.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de humos de minhoca ou esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar bem para facilitar enraizamento.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Formação de mudas', detalhe: 'Semear em sapatilhas ou copos plásticos.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo do local', detalhe: 'Misturar matéria orgânica e adubo na cova.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Transplantar quando as mudas tiverem 6 folhas (espaçamento 80cm x 50cm).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega', detalhe: 'Regar regularmente, sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoria', detalhe: 'Se necessário, estaquear para apoiar o peso dos frutos.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar mensalmente com NPK 10-10-10.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle de pragas', detalhe: 'Inspecionar presença de pulgões e lagartas.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando os frutos estiverem totalmente vermelhos/amarelos.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimenta-cambuci',
    nome: 'Pimenta-cambuci',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente e úmido (20°C a 30°C). Favorable ao sol pleno.',
    solo: 'Fértil, permeável e bem provido de matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Chapéu-de-bispo, Cambuci doce.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada. Regas regulares nas horas mais frias.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Sim, preparando leitos bem aerados.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura', detalhe: 'Germinar sementes em sapatilhas mantendo a umidade.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo das covas', detalhe: 'Covar com espaçamento de 1m x 0,6m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante de mudas', detalhe: 'Mudar para o local definitivo com cerca de 10cm de altura.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Cobertura morta', detalhe: 'Adicionar palhada ao redor para reter a umidade.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação', detalhe: 'Aplicar adubo rico em potássio na fase de frutificação.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Poda de condução', detalhe: 'Retirar ramos inferiores muito baixos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os frutos pelo pedúnculo quando maduros.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimentao-verde',
    nome: 'Pimentão verde',
    categoria: 'Hortaliças',
    clima: 'Quente (21°C a 27°C). Muito sensível a geadas e frio.',
    solo: 'Proporção equilibrada de areia/argila, rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Ikeda, Dahra, Rubia.',
    meses: 'Agosto a Março.',
    agua: 'Moderada a alta. Exige fornecimento regular de água.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro bem trabalhado e descompactado.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Produção de mudas', detalhe: 'Semeie em ambiente protegido.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo dos canteiros', detalhe: 'Incorpore o adubo e esterco ao solo.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Espaçamento de 80cm x 40cm quando a muda tiver 4 a 6 folhas.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Amarrar as hastes em estacas para não quebrarem com o peso.', ferramentas: ['Estacas', 'Fitilho'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Frequente sem molhar a parte aérea para evitar fungos.', ferramentas: ['Gotejamento'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar NPK 10-10-10 a cada 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Desbrota', detalhe: 'Remover brotos laterais abaixo da primeira bifurcação.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher frutos bem desenvolvidos e firmes, ainda verdes.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimentao-amarelo',
    nome: 'Pimentão amarelo',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 28°C). Exige boa exposição solar.',
    solo: 'Fértil, leve, bem drenado e rico em húmus. pH: 6.0 a 6.5.',
    variedades: 'Amarelo Zarco, Eolo.',
    meses: 'Agosto a Fevereiro.',
    agua: 'Alta e constante. Sensível ao estresse hídrico.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova) + cálcio.' },
      { titulo: 'Afofar a terra', valor: 'Afofar bem os canteiros antes do plantio.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias (fruto maduro).' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura', detalhe: 'Germinar sementes em ambiente protegido.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Adubação da cova', detalhe: 'Misturar composto orgânico, fósforo e cálcio.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Transplantar no espaçamento de 80cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Estaqueamento', detalhe: 'Fixar estacas para tutorar a planta.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Irrigar no pé da planta mantendo a umidade regular.', ferramentas: ['Gotejamento'] },
      { id: 6, titulo: 'Adubação complementar', detalhe: 'Repor potássio e cálcio periodicamente.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Tratos de pragas', detalhe: 'Monitorar lagartas e moscas-brancas.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando o fruto atingir a cor amarela intensa.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimentao-vermelho',
    nome: 'Pimentão vermelho',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 28°C). Necessita de calor para maturação da cor.',
    solo: 'Profundo, fértil, bem drenado e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'All Big, Magali R, Rubia.',
    meses: 'Agosto a Fevereiro.',
    agua: 'Alta. Exige irrigação contínua na fase de maturação.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para garantir desenvolvimento radicular.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio em mudas', detalhe: 'Semeie em sapatilhas até germinar.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo do solo', detalhe: 'Incorporar esterco e adubo no canteiro.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Colocar mudas em covas espaçadas de 80cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Amarração/Tutoria', detalhe: 'Tutorar as hastes principais.', ferramentas: ['Bambu', 'Fitilho'] },
      { id: 5, titulo: 'Regas diárias', detalhe: 'Manter a terra úmida sem encharcamento.', ferramentas: ['Gotejamento / Regador'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Foco em Nitrogênio e Potássio a cada 15 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Limpeza de brotos', detalhe: 'Retirar folhagem velha ou doente no pé da planta.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Aguardar o fruto ficar totalmente vermelho para colher.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'quiabo',
    nome: 'Quiabo',
    categoria: 'Hortaliças',
    clima: 'Quente a muito quente (22°C a 35°C). Não suporta frio ou geada.',
    solo: 'Fértil, bem drenado, arenoso ou argiloso. pH: 6.0 a 6.8.',
    variedades: 'Santa Cruz 47, Amarelinho.',
    meses: 'Setembro a Março.',
    agua: 'Moderada. Resistente a breves secas, mas produz melhor com água regular.',
    diasColheita: 75,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por cova/m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Garantir boa aeração do solo.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Limpeza e canteiros', detalhe: 'Limpar a área e preparar os sulcos.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Plantio direto', detalhe: 'Semear diretamente no local final em covas (espaçamento 1m x 0,4m).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Desbaste', detalhe: 'Deixar 1 a 2 plantas mais fortes por cova após a emergência.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Irrigação', detalhe: 'Regar de 2 a 3 vezes por semana.', ferramentas: ['Regador / Mangueira'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Chegar terra ao pé da planta para dar mais sustentação.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com ureia/potássio no início do florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle sanitário', detalhe: 'Observar o aparecimento de oídio e pulgões.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita contínua', detalhe: 'Colher os frutos tenros (8 a 12cm) a cada 2 ou 3 dias.', ferramentas: ['Tesoura de poda / Luva'] }
    ]
  },
  {
    id: 'rabanete',
    nome: 'Rabanete',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno a frio (13°C a 20°C). Altas temperaturas fazem a raiz ficar amarga e raquítica.',
    solo: 'Leve, solto, sem pedras e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Crimson Giant, Sparkler, Saxa.',
    meses: 'Ano todo (em regiões amenas) / Outono e Inverno (regiões quentes).',
    agua: 'Frequente e moderada. A falta de água deixa a raiz muito picante.',
    diasColheita: 30,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Fundamental solo sem obstáculos para formação da raiz.' },
      { titulo: 'Início da colheita', valor: '25 a 35 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo fino do canteiro', detalhe: 'Destroçar torrões e remover pedras do solo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Semear em sulcos rasos de 1cm de profundidade (espaçamento 20cm x 5cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Desbaste', detalhe: 'Ajustar o espaço entre plantas para 5 a 8 cm.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Regas constantes', detalhe: 'Regar diariamente para rápido crescimento.', ferramentas: ['Regador crivo fino'] },
      { id: 5, titulo: 'Controle de ervas', detalhe: 'Mantenha o canteiro livre de mato.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Sem cobertura pesada', detalhe: 'Não há necessidade de adubações pesadas de cobertura devido ao ciclo curto.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Proteção contra pragas', detalhe: 'Cuidar contra vaquinhas e lagartas das folhas.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta toda quando a raiz atingir 2 a 3 cm de diâmetro.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'raiz-forte',
    nome: 'Raiz-forte',
    categoria: 'Hortaliças / Raízes / Condimentos',
    clima: 'Frio a ameno (10°C a 20°C). Precisa de frio no inverno para desenvolver a raiz.',
    solo: 'Profundo, fértil, leve e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Armoracia rusticana.',
    meses: 'Outono.',
    agua: 'Moderada. Solo levemente úmido durante todo o ciclo.',
    diasColheita: 300,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Profunda descompactação para alinhamento da raiz principal.' },
      { titulo: 'Início da colheita', valor: '9 a 12 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo profundo do solo', detalhe: 'Cavar fundo e remover todos os obstáculos.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 2, titulo: 'Plantio por estaquia de raiz', detalhe: 'Plantar pedaços de raiz em ângulo de 45° a 10cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Espaçamento', detalhe: 'Manter 60cm entre linhas e 40cm entre plantas.', ferramentas: ['Fita métrica'] },
      { id: 4, titulo: 'Regas', detalhe: 'Manter o solo úmido, principalmente no verão.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Aplicar cobertura vegetal morta no solo.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de apoio', detalhe: 'Adubar com composto no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle de folhas', detalhe: 'Remover folhas amareladas ou secas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar a raiz principal no final do outono/inverno.', ferramentas: ['Enxadão', 'Garfo de jardim'] }
    ]
  },
  {
    id: 'serralha-raiz',
    nome: 'Serralha (raiz)',
    categoria: 'PANC / Raízes',
    clima: 'Ameno a quente (15°C a 28°C). Muito rústica.',
    solo: 'Pouco exigente, prefere solos leves e descompactados. pH: 5.5 a 7.0.',
    variedades: 'Sonchus oleraceus.',
    meses: 'Ano todo.',
    agua: 'Baixa a moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 a 2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Facilita a extração da raiz pivotante.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo simples', detalhe: 'Afofar levemente a terra do canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a lanço ou em linhas rasas.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de emergência', detalhe: 'Umidificar para estimular a germinação rápida.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter cerca de 15 a 20 cm entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manutenção', detalhe: 'Retirar ervas espontâneas concorrentes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Irrigação esporádica', detalhe: 'Regar em períodos longos de seca.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Poda de flores', detalhe: 'Retirar pendões florais se o foco for o desenvolvimento da raiz.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita da raiz', detalhe: 'Cavar cuidadosamente ao redor para extrair a raiz inteira.', ferramentas: ['Pá de jardim'] }
    ]
  },
  {
    id: 'taia',
    nome: 'Taiá',
    categoria: 'Hortaliças / Raízes / PANC',
    clima: 'Quente e úmido (22°C a 32°C). Não tolera frio intenso.',
    solo: 'Fértil, rico em matéria orgânica e bem úmido. pH: 5.5 a 6.5.',
    variedades: 'Xanthosoma sagittifolium.',
    meses: 'Setembro a Novembro.',
    agua: 'Elevada. Desenvolve-se bem em solos quase encharcados.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para expansão dos rizomas.' },
      { titulo: 'Início da colheita', valor: '7 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Escolher local ensolarado ou meia sombra com boa retenção de água.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Covas de 30x30cm (espaçamento 1m x 0,5m).', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação de cova', detalhe: 'Misturar esterco e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantio de rizomas', detalhe: 'Colocar o rizoma (túbera) no centro da cova e cobrir com terra.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Regas frequentes', detalhe: 'Manter a terra sempre muito bem irrigada.', ferramentas: ['Mangueira'] },
      { id: 6, titulo: 'Amontoa', detalhe: 'Adicionar terra na base das plantas à medida que crescem.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com nitrogênio aos 3 e 6 meses.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar os cormos/rizomas quando as folhas começarem a amarelar.', ferramentas: ['Enxadão'] }
    ]
  },
  {
    id: 'tomate-italiano',
    nome: 'Tomate italiano',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 26°C). Sensível a geadas e chuvas excessivas.',
    solo: 'Fértil, bem drenado, profundo e rico em matéria orgânica. pH: 6.0 a 6.5.',
    variedades: 'San Marzano, Pietro, Giuliana.',
    meses: 'Março a Julho (regiões quentes) / Agosto a Novembro (regiões frias).',
    agua: 'Moderada e constante. Evitar oscilações para prevenir rachaduras.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de composto/esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova) + Calcário.' },
      { titulo: 'Afofar a terra', valor: 'Solo muito bem trabalhado até 30 cm.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio em sapatilhas', detalhe: 'Produzir mudas sadias sob proteção.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparar leito', detalhe: 'Misturar adubo, cálcio e matéria orgânica nas covas.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Transplantar quando as mudas tiverem 15 cm (espaçamento 1m x 0,5m).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento e condução', detalhe: 'Amarrar a haste principal em estacas altas ou fios de ráfia.', ferramentas: ['Estacas de bambu', 'Fitilho'] },
      { id: 5, titulo: 'Desbrota (Esgafa)', detalhe: 'Remover brotos axilares ("ladrões") quinzenalmente.', ferramentas: ['Mão / Tesoura de poda'] },
      { id: 6, titulo: 'Irrigação no pé', detalhe: 'Irrigar por gotejamento sem molhar a folhagem.', ferramentas: ['Gotejamento'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com cálcio, potássio e nitrogênio periodicamente.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos maduros ou no estágio "de vez".', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'tomate-cereja',
    nome: 'Tomate-cereja',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (20°C a 28°C). Bastante produtivo ao sol pleno.',
    solo: 'Leve, fértil, bem drenado e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Sweet Grape, Red Cherry, Carolina.',
    meses: 'Ano todo (evitando meses de geada).',
    agua: 'Moderada. Frequente no início e regular na maturação.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar canteiros ou vasos grandes (mínimo 20L).' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Germinação', detalhe: 'Semeie em sapatilhas ou pequenos copos.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da cova/vaso', detalhe: 'Adubar o solo com composto e farinha de ossos.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Mudar com 10cm de altura para o local definitivo (espaçamento 80cm x 40cm).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento simples', detalhe: 'Colocar estaca para suporte do crescimento vertical.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 5, titulo: 'Regas diárias', detalhe: 'Regar a base da planta sem encharcar.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Poda leve', detalhe: 'Remover galhos muito baixos em contato com a terra.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação mensal', detalhe: 'Adubar com composto ou NPK 10-10-10.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita farta', detalhe: 'Colher os pequenos frutos individualmente conforme fiquem bem vermelhos.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'tomate-carmem',
    nome: 'Tomate carmem',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 26°C). Sensível ao frio extremo e chuvas fortes.',
    solo: 'Argilo-arenoso, profundo, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.5.',
    variedades: 'Carmem (Longa Vida).',
    meses: 'Fevereiro a Julho.',
    agua: 'Constante e bem distribuída por todo o ciclo.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova) + Cálcio/Boro.' },
      { titulo: 'Afofar a terra', valor: 'Trabalhar o solo com antecedência.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Formação de mudas', detalhe: 'Semear em bandejas sob estufa.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo dos sulcos/covas', detalhe: 'Abertura de covas com espaçamento de 1m x 0,5m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante com torrão', detalhe: 'Acomodar a muda mantendo o torrão intacto.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento e amarra', detalhe: 'Conduzir em fita ou bambu alto.', ferramentas: ['Estacas', 'Fitilho'] },
      { id: 5, titulo: 'Desbrota lateral', detalhe: 'Eliminar todos os brotos das axilas foliares.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Irrigação orientada', detalhe: 'Regar via gotejamento mantendo o solo equilibrado.', ferramentas: ['Gotejamento'] },
      { id: 7, titulo: 'Adubação periódica', detalhe: 'Injeção de fertirrigação ou adubação manual a cada 15 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher frutos grandes e firmes quando começarem a avermelhar.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'vagem-macarrao',
    nome: 'Vagem macarrão',
    categoria: 'Hortaliças',
    clima: 'Quente e ameno (20°C a 30°C). Sensível a geadas.',
    solo: 'Leve, bem drenado e fértil. pH: 5.5 a 6.5.',
    variedades: 'Macarrão trepador, Macarrão rasteiro.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a frequente. Não tolera encharcamento nem seca prolongada.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar levemente a linha de plantio.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Incorporar adubação e nivelar o solo.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Instalação de tutores', detalhe: 'Se for a variedade trepadora, montar espalheiras de bambu ou rede.', ferramentas: ['Bambu', 'Arame/Fitilho'] },
      { id: 3, titulo: 'Semeadura direta', detalhe: 'Semear 2 a 3 sementes por cova (2 cm de profundidade), espaçamento de 80cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega inicial', detalhe: 'Manter a terra úmida para germinação uniforme.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Condução das guias', detalhe: 'Encaminhar as ramas iniciais para o suporte.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de reforço', detalhe: 'Aplicar adubo rico em potássio durante a floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Inspeção de pragas', detalhe: 'Verificar presenças de vaquinhas e lagartas das vens.', ferramentas: ['Mão / Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens tenras antes que os grãos estufem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'vagem-metro',
    nome: 'Vagem metro',
    categoria: 'Hortaliças',
    clima: 'Quente e úmido (22°C a 35°C). Desenvolve-se muito bem no calor.',
    solo: 'Fértil, leve, rico em matéria orgânica. pH: 5.8 a 6.8.',
    variedades: 'Vigna unguiculata subsp. sesquipedalis (Feijão-metro).',
    meses: 'Outubro a Março.',
    agua: 'Moderada. Regas regulares ao longo do ciclo.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Sim, na linha de plantio.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Estruturação da rede', detalhe: 'Montar suporte alto (mínimo 2 metros) por ser uma trepadeira vigorosa.', ferramentas: ['Bambu', 'Rede de suporte'] },
      { id: 2, titulo: 'Adubação do solo', detalhe: 'Misturar esterco e adubo nas linhas de plantio.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2cm de profundidade (espaçamento 1m x 0,5m).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega de manutenção', detalhe: 'Regar de 2 a 3 vezes por semana.', ferramentas: ['Regador / Mangueira'] },
      { id: 5, titulo: 'Guiamento', detalhe: 'Enrolar os primeiros ramos nos tutores.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar no início da produção de vagens.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Eliminar plantas invasoras ao redor da base.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens compridas (40 a 60cm) ainda flexíveis e tenras.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'azedinha',
    nome: 'Azedinha',
    categoria: 'PANC / Hortaliças',
    clima: 'Ameno a fresco (15°C a 25°C). Tolera bem a meia-sombra.',
    solo: 'Úmido, fértil e rico em matéria orgânica. pH: 5.5 a 6.8.',
    variedades: 'Rumex acetosa.',
    meses: 'Ano todo (melhor na Primavera/Outono).',
    agua: 'Alta. Gosta de solo constantemente úmido.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente dispensável ou NPK 10-10-10 bem leve.' },
      { titulo: 'Afofar a terra', valor: 'Afofar a camada superficial.' },
      { titulo: 'Início da colheita', valor: '40 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Escolha do local', detalhe: 'Preferencialmente local com sombra parcial no período mais quente.', ferramentas: ['Nenhuma'] },
      { id: 2, titulo: 'Preparo da terra', detalhe: 'Misturar bastante composto orgânico ao solo.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Plantio', detalhe: 'Por sementes ou divisão de touceiras (espaçamento 30cm x 20cm).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega contínua', detalhe: 'Manter a terra sempre úmida.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Cobertura de solo', detalhe: 'Usar folhas secas para reter umidade.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Corte de flores', detalhe: 'Remover pendões florais para estimular o nascimento de novas folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação leve', detalhe: 'Adicionar húmus de minhoca a cada 2 meses.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita foliar', detalhe: 'Cortar as folhas externas maiores na base.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'almeirao-de-arvore',
    nome: 'Almeirão-de-árvore',
    categoria: 'PANC / Hortaliças',
    clima: 'Ameno a quente (18°C a 30°C). Planta perene e rústica.',
    solo: 'Adaptável, prefere solos drenados e ricos em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Lactuca canadensis / Lactuca indica.',
    meses: 'Ano todo.',
    agua: 'Moderada. Muito resistente após estabelecida.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Soltar a terra da cova de plantio.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da cova', detalhe: 'Abrir covas com espaçamento de 80cm x 80cm.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Adubação inicial', detalhe: 'Misturar matéria orgânica no solo retido.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio por estaquia/muda', detalhe: 'Plantar mudas ou estaques de galhos semi-lenhosos.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de estabelecimento', detalhe: 'Regar em dias alternados até enraizar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Podas de topo', detalhe: 'Pode o ponteiro principal para incentivar a ramificação arbustiva.', ferramentas: ['Tesoura de poda'] },
      { id: 6, titulo: 'Limpeza do pé', detalhe: 'Manter a base livre de mato invasor.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Adubar anualmente com esterco curtido.', ferramentas: ['Pá'] },
      { id: 8, titulo: 'Colheita contínua', detalhe: 'Retirar as folhas individuais verdes para consumo.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'anredera',
    nome: 'Anredera (Folha-gorda)',
    categoria: 'PANC',
    clima: 'Quente a ameno (18°C a 30°C). Trepadeira muito resistente.',
    solo: 'Tolera solos pobres, mas prefere solos leves e drenados. pH: 5.5 a 6.8.',
    variedades: 'Anredera cordifolia / Anredera vesicaria.',
    meses: 'Primavera e Verão.',
    agua: 'Baixa a moderada. Folhas suculentas acumulam água.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente desnecessária.' },
      { titulo: 'Afofar a terra', valor: 'Afofar levemente a área.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Escolha do local e suporte', detalhe: 'Instalar perto de cercas, treliças ou estacas por ser trepadeira.', ferramentas: ['Treliça / Estacas'] },
      { id: 2, titulo: 'Plantio de tubérculos aéreos', detalhe: 'Plantar os bulbilhos/tubérculos a 3 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega de início', detalhe: 'Regar até a emergência das primeiras brotações.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução', detalhe: 'Direcionar as ramas para o suporte.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Controle de expansão', detalhe: 'Planta de crescimento rápido, conter galhos indesejados.', ferramentas: ['Tesoura de poda'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Praticamente isenta de pragas graves.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Adubação anual', detalhe: 'Adicionar matéria orgânica ao redor das raízes.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas carnosas para refogados.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'capuchinha',
    nome: 'Capuchinha',
    categoria: 'PANC / Flores Comestíveis',
    clima: 'Ameno (15°C a 24°C). Sensível ao calor extremo e geadas fortes.',
    solo: 'Pouco exigente, drenado, prefere solos não muito ricos em nitrogênio. pH: 6.0 a 7.0.',
    variedades: 'Tropaeolum majus.',
    meses: 'Março a Junho (regiões quentes) / Setembro a Novembro (regiões frias).',
    agua: 'Moderada. Regar sem encharcar.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m² (evitar excesso).' },
      { titulo: 'Adubação Química', valor: 'Pouco exigente.' },
      { titulo: 'Afofar a terra', valor: 'Afofar a camada superior.' },
      { titulo: 'Início da colheita', valor: '50 dias (folhas e flores).' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo leve do canteiro', detalhe: 'Descompactar a camada superficial do solo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Plantar sementes a 1 cm de profundidade (espaçamento 40cm x 40cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas regulares', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução ou rastejo', detalhe: 'Deixar alastrar no chão ou tutorar em cercas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Retirar excesso de mudas muito próximas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manejo de pragas', detalhe: 'Atrai lagartas que podem ser cadas manualmente.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Retirar folhas velhas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas jovens e flores abertas para consumo fresco.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'caruru',
    nome: 'Caruru',
    categoria: 'PANC',
    clima: 'Quente (22°C a 35°C). Cresce espontaneamente no verão.',
    solo: 'Adaptável a praticamente qualquer solo, prefere os férteis. pH: 5.5 a 7.0.',
    variedades: 'Amaranthus viridis / Amaranthus hybridus.',
    meses: 'Primavera e Verão.',
    agua: 'Baixa a moderada.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 a 2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Desnecessária.' },
      { titulo: 'Afofar a terra', valor: 'Preparo mínimo do canteiro.' },
      { titulo: 'Início da colheita', valor: '30 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Limpar e afofar a terra do canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a lanço sementes muito finas e cobrir levemente.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de germinação', detalhe: 'Manter o solo úmido com borrifador ou crivo fino.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Espaçar em cerca de 20cm as plantas que crescerem.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Regar periodicamente em dias secos.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Controle de pendões', detalhe: 'Poder as flores se desejar retardar o fim do ciclo.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Capina', detalhe: 'Manter a área ao redor sem outras ervas concorrentes.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os ramos e folhas tenras do topo da planta.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'couve-kale',
    nome: 'Couve-kale',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (10°C a 20°C). O frio melhora seu sabor.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado. pH: 6.0 a 7.5.',
    variedades: 'Curly Kale, Red Russian.',
    meses: 'Outono e Inverno.',
    agua: 'Moderada e constante.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro bem trabalhado.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio em mudas', detalhe: 'Semeie em sapatilhas até 4 folhas definitivas.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo dos canteiros', detalhe: 'Misturar composto orgânico e calcário.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Transplantar no espaçamento de 50cm x 50cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega diária', detalhe: 'Manter a terra sempre úmida.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Adicionar terra no caule para reforçar a estrutura.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação rica em nitrogênio', detalhe: 'Aplicar húmus ou ureia a cada 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manejo de pragas', detalhe: 'Proteger contra lagartas verdes da couve.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita de folhas', detalhe: 'Destacar as folhas externas crespas de baixo para cima.', ferramentas: ['Mão / Tesoura de poda'] }
    ]
  },
  {
    id: 'cavolo-nero',
    nome: 'Cavolo nero (Couve-toscana)',
    categoria: 'Hortaliças',
    clima: 'Frio a ameno (8°C a 18°C). Tolera geadas fracas.',
    solo: 'Fértil, profundo, pesado-argiloso ou misto, rico em matéria orgânica. pH: 6.0 a 7.2.',
    variedades: 'Lacinato, Tuscan Kale.',
    meses: 'Outono e Inverno.',
    agua: 'Moderada a alta.',
    diasColheita: 75,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Soltar o solo profundamente.' },
      { titulo: 'Início da colheita', valor: '70 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Produção de mudas', detalhe: 'Semear em ambiente protegido.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Adubação da cova', detalhe: 'Misturar bastante esterco ou composto ao solo.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Plantar mudas no espaçamento de 60cm x 50cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega constante', detalhe: 'Regar regularmente no pé.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Proteger o solo com palhada.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar mensalmente com adubos nitrogenados.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle de lagartas', detalhe: 'Cadar manualmente lagartas nas folhas escuras.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Retirar as folhas inferiores longas e rugosas.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'cana-do-brejo',
    nome: 'Cana-do-brejo',
    categoria: 'PANC / Medicinais',
    clima: 'Quente e úmido (20°C a 32°C). Prefere locais sombreados ou meia-sombra.',
    solo: 'Úmido, encharcado, rico em matéria orgânica. pH: 5.5 a 6.5.',
    variedades: 'Costus spicatus.',
    meses: 'Ano todo.',
    agua: 'Alta a abundante. Exige solo constantemente molhado.',
    diasColheita: 180,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'Pouco exigente.' },
      { titulo: 'Afofar a terra', valor: 'Garantir boa aeração na cova.' },
      { titulo: 'Início da colheita', valor: '6 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Escolha da área', detalhe: 'Procurar áreas próximas a cursos d\'água ou locais muito úmidos.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Cavar cova', detalhe: 'Cova de 30x30cm.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantio por estacas/rizomas', detalhe: 'Plantar pedaços das hastes enterrados na horizontal ou vertical.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Irrigação pesada', detalhe: 'Manter a área encharcada nos primeiros dias.', ferramentas: ['Mangueira'] },
      { id: 5, titulo: 'Limpeza do mato', detalhe: 'Remover vegetação concorrente enquanto a muda for pequena.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Manutenção do maciço', detalhe: 'Adicionar matéria orgânica anualmente.', ferramentas: ['Pá'] },
      { id: 7, titulo: 'Poda de hastes velhas', detalhe: 'Cortar hastes secas na base.', ferramentas: ['Tesourão de poda'] },
      { id: 8, titulo: 'Colheita de hastes e flores', detalhe: 'Cortar as hastes macias e colher flores vermelhas comestíveis.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'dente-de-leao',
    nome: 'Dente-de-leão',
    categoria: 'PANC / Medicinais / Hortaliças',
    clima: 'Ameno a frio (10°C a 22°C). Muito resistente.',
    solo: 'Leve, profundo, bem drenado e fértil. pH: 6.0 a 7.0.',
    variedades: 'Taraxacum officinale.',
    meses: 'Outono e Primavera.',
    agua: 'Moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Afofar para permitir descida da raiz.' },
      { titulo: 'Início da colheita', valor: '60 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do solo', detalhe: 'Remover pedras do canteiro para o bom desenvolvimento da raiz.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semeie em sulcos rasos (0,5 cm) com espaçamento de 20cm x 15cm.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas leves', detalhe: 'Umidificar a superfície do solo sem arrastar as sementes.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar apenas as plantas mais fortes espaçadas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Sombreamento leve (Opcional)', detalhe: 'Cobrir parcialmente para obter folhas menos amargas.', ferramentas: ['Tela sombrite'] },
      { id: 6, titulo: 'Manutenção simples', detalhe: 'Retirar plantas daninhas.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação orgânica', detalhe: 'Regar com xorume ou adubo líquido caseiro.', ferramentas: ['Regador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas rente à base antes do florescimento pleno.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'jambu',
    nome: 'Jambu',
    categoria: 'PANC / Condimentos',
    clima: 'Quente e úmido (25°C a 32°C). Típico de clima tropical.',
    solo: 'Fértil, rico em matéria orgânica e muito úmido. pH: 5.5 a 6.5.',
    variedades: 'Acmella oleracea.',
    meses: 'Ano todo (em regiões quentes).',
    agua: 'Alta. Exige solo sempre bem molhado.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou humos por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Canteiros fofos e bem nivelados.' },
      { titulo: 'Início da colheita', valor: '45 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio em canteiro/vaso', detalhe: 'Semear as pequenas sementes na superfície do solo e cobrir levemente.', ferramentas: ['Mão'] },
      { id: 2, titulo: 'Rega delicada', detalhe: 'Borrifar água para não afundar ou arrastar sementes.', ferramentas: ['Borrifador / Regador fino'] },
      { id: 3, titulo: 'Transplante (se em mudas)', detalhe: 'Espaçar 20cm x 20cm quando atingirem 5cm de altura.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Irrigação diária', detalhe: 'Regar abundantemente 1 a 2 vezes ao dia.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Adubação de reforço', detalhe: 'Aplicar húmus de minhoca a cada 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Proteção contra sol forte', detalhe: 'Meia-sombra no verão prolongado evita a queima das folhas.', ferramentas: ['Tela sombrite'] },
      { id: 7, titulo: 'Beliscão (Pinch)', detalhe: 'Poder brotos terminais para ramificar a touceira.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os ramos superiores com folhas e botões florais amarelos.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'lingua-de-vaca',
    nome: 'Língua-de-vaca',
    categoria: 'PANC',
    clima: 'Ameno a quente (15°C a 28°C). Muito rústica.',
    solo: 'Pouco exigente, se adapta a solos compactados, mas prefere férteis. pH: 5.5 a 7.0.',
    variedades: 'Rumex obtunsifolius / Rumex crispus.',
    meses: 'Ano todo.',
    agua: 'Moderada a alta.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Soltar o solo para permitir crescimento do pivô central.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Afofar a terra onde será feito o plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura ou divisão', detalhe: 'Semear a 1 cm de profundidade ou plantar mudas espontâneas.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas de estabelecimento', detalhe: 'Manter a terra úmida nas primeiras semanas.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Espaçar as plantas em 30 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Limpeza de ervas', detalhe: 'Eliminar plantas invasoras jovens no canteiro.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Poda de flor', detalhe: 'Cortar a haste floral assim que surgir para prolongar a vida das folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação', detalhe: 'Composto orgânico na base da planta.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Retirar as folhas jovens e macias por corte individual.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'major-gomes',
    nome: 'Major-gomes (Maria-gorda)',
    categoria: 'PANC',
    clima: 'Quente (20°C a 32°C). Muito resistente à seca.',
    solo: 'Leve, permeável, adaptável a solos fracos. pH: 5.5 a 6.8.',
    variedades: 'Talinum paniculatum / Talinum fruticosum.',
    meses: 'Ano todo.',
    agua: 'Baixa a moderada. Planta suculenta.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 a 2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Desnecessária.' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples do solo.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local', detalhe: 'Afofar levemente a terra de canteiros ou vasos.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura / Estaquia', detalhe: 'Espalhar sementes superficiais ou fincar ramos no solo.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega leve', detalhe: 'Umidificar até enraizamento.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Dar espaçamento de 25cm entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Pouca manutenção', detalhe: 'Retirar ervas espontâneas concorrentes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Poda de ramos', detalhe: 'Estimula a formação de hastes mais carnosas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Coleta de sementes', detalhe: 'Permitir que algumas flores deem sementes para ressemeadura espontânea.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita de folhas', detalhe: 'Cortar ramos tenros e folhas suculentas.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'mentrasto',
    nome: 'Mentrasto',
    categoria: 'PANC / Medicinais / Aromáticas',
    clima: 'Quente e ameno (18°C a 30°C). Rústico e espontâneo.',
    solo: 'Adaptável a múltiplos solos, prefere bem drenados. pH: 5.5 a 7.0.',
    variedades: 'Ageratum conyzoides.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Desnecessária.' },
      { titulo: 'Afofar a terra', valor: 'Afofar levemente o canteiro.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo básico', detalhe: 'Limpar a área de plantio.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a lanço cobrindo com fina camada de terra.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação', detalhe: 'Regar periodicamente para manter umidade.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar 20cm entre cada muda.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manejo', detalhe: 'Planta rústica que dispensa grandes cuidados.', ferramentas: ['Nenhuma'] },
      { id: 6, titulo: 'Poda de ramos', detalhe: 'Incentiva o crescimento lateral.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Controle de expansão', detalhe: 'Evitar que tome conta do canteiro se propagando demais.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher ramos floridos e folhas para uso aromático ou infusões.', ferramentas: ['Tesoura de poda'] }
    ]
  }
]

[
  {
    id: 'peixinho-da-horta',
    nome: 'Peixinho-da-horta',
    categoria: 'PANC',
    clima: 'Ameno a frio (12°C a 22°C). Sensível ao calor forte e umidade excessiva.',
    solo: 'Fértil, bem drenado, leve e rico em matéria orgânica. pH: 6.0 a 7.0.',
    variedades: 'Stachys byzantina.',
    meses: 'Outono e Primavera.',
    agua: 'Moderada. Evitar molhar as folhas peludas para não apodrecerem.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Soltar o solo para boa drenagem.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Garantir solo bem drenado e local com sol da manhã.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Plantio por mudas', detalhe: 'Plantar mudas ou divisão de touceiras (espaçamento 30cm x 30cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega na base', detalhe: 'Regar direto no solo sem molhar a folhagem.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Cobertura morta', detalhe: 'Proteger o solo com palhada seca.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Limpeza de folhas', detalhe: 'Remover folhas inferiores amareladas em contato com o solo.', ferramentas: ['Tesoura de poda'] },
      { id: 6, titulo: 'Adubação orgânica', detalhe: 'Adicionar húmus de minhoca a cada 2 meses.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle de fungos', detalhe: 'Garantir boa ventilação entre as plantas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas aveludadas de tamanho médio.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'punarnava',
    nome: 'Punarnava',
    categoria: 'PANC / Medicinais',
    clima: 'Quente e tropical (22°C a 35°C). Muito resistente à seca.',
    solo: 'Arenoso, leve, adaptável a solos pobres e secos. pH: 5.5 a 7.2.',
    variedades: 'Boerhavia diffusa.',
    meses: 'Primavera e Verão.',
    agua: 'Baixa a moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Desnecessária.' },
      { titulo: 'Afofar a terra', valor: 'Afofar levemente a superfície.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local', detalhe: 'Descompactar levemente o solo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura / Estaquia', detalhe: 'Semear a lanço ou fincar estacas de ramos rasteiros.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas iniciais', detalhe: 'Umidificar até a emergência das brotações.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Espaçamento', detalhe: 'Manter 30 cm entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina leve', detalhe: 'Retirar ervas invasoras até o alastramento da planta.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manejo rústico', detalhe: 'Planta autossuficiente que requer pouca intervenção.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Poda de contenção', detalhe: 'Limitar a expansão se necessário.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os ramos jovens e folhas comestíveis.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'tanchagem',
    nome: 'Tanchagem',
    categoria: 'PANC / Medicinais',
    clima: 'Ameno a fresco (15°C a 25°C). Tolera frio e meia-sombra.',
    solo: 'Compacto a leve, fértil e com boa umidade. pH: 6.0 a 7.5.',
    variedades: 'Plantago major / Plantago lanceolata.',
    meses: 'Ano todo.',
    agua: 'Moderada a alta.',
    diasColheita: 50,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Geralmente dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples de canteiro.' },
      { titulo: 'Início da colheita', valor: '40 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do solo', detalhe: 'Nivelar e afofar a terra do canteiro.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear em linhas rasas ou a lanço (15cm x 15cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Manter o solo sempre levemente úmido.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Remover mudas em excesso para dar espaço à roseta de folhas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manutenção', detalhe: 'Manter livre de ervas concorrentes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Corte de hastes florais', detalhe: 'Retirar pendões florais para concentrar energia nas folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Adubação leve', detalhe: 'Aplicar húmus de minhoca periodicamente.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas externas mais desenvolvidas.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'trepadeira-limao',
    nome: 'Trepadeira-limão (Ora-pro-nóbis com espinhos)',
    categoria: 'PANC / Cactos',
    clima: 'Quente (20°C a 32°C). Muito resistente ao calor e seca.',
    solo: 'Bem drenado, arenoso ou de textura média. pH: 5.5 a 6.8.',
    variedades: 'Pereskia aculeata.',
    meses: 'Ano todo.',
    agua: 'Baixa a moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Garantir boa aeração na cova.' },
      { titulo: 'Início da colheita', valor: '90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de covas', detalhe: 'Covas próximas a cercas, muros ou tutores resistentes.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio por estaquia', detalhe: 'Fincar estacas de ramos de 20 cm diretamente no solo.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega inicial', detalhe: 'Regar até o aparecimento dos primeiros brotos.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução', detalhe: 'Amarrar ramos aos suportes (cuidado com os espinhos).', ferramentas: ['Fitilho', 'Luva de raspa'] },
      { id: 5, titulo: 'Poda de formação', detalhe: 'Modelar a planta para facilitar a colheita.', ferramentas: ['Tesourão de poda'] },
      { id: 6, titulo: 'Adubação anual', detalhe: 'Aplicar composto orgânico ao redor da base.', ferramentas: ['Pá'] },
      { id: 7, titulo: 'Manejo de espinhos', detalhe: 'Manter caminhos limpos ao redor.', ferramentas: ['Tesourão de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher folhas jovens verdes usando luvas de proteção.', ferramentas: ['Tesoura de poda', 'Luva de raspa'] }
    ]
  },
  {
    id: 'urtiga-dioica',
    nome: 'Urtiga-dióica',
    categoria: 'PANC / Medicinais',
    clima: 'Ameno a frio (10°C a 20°C). Desenvolve-se bem em locais sombreados.',
    solo: 'Fértil, rico em nitrogênio, úmido e profundo. pH: 6.0 a 7.2.',
    variedades: 'Urtica dioica.',
    meses: 'Outono e Primavera.',
    agua: 'Moderada a alta.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco ou composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar para expansão dos rizomas.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Escolher local isolado do canteiro principal e bem adubado.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura / Rizomas', detalhe: 'Plantar sementes rasas ou pedaços de rizoma.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega constante', detalhe: 'Manter a umidade do solo elevada.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Controle de área', detalhe: 'Contiver a expansão subterrânea das raízes.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Adubação de topo', detalhe: 'Aplicar composto rico em nitrogênio.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Poda de flores', detalhe: 'Cortar pendões para incentivar novos brotos foliares.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Proteção pessoal', detalhe: 'Manusear a planta sempre com luvas grossas.', ferramentas: ['Luva de raspa'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os brotos e folhas jovens no topo usando luva.', ferramentas: ['Tesoura de poda', 'Luva de raspa'] }
    ]
  },
  {
    id: 'arachacha',
    nome: 'Arachachá (Batata-baroa)',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno e ameno-frio (15°C a 22°C). Sensível ao calor excessivo e geadas.',
    solo: 'Fértil, leve, solto, bem drenado e sem pedras. pH: 5.5 a 6.5.',
    variedades: 'Amarela de Carandaí, Senador Amaral.',
    meses: 'Março a Maio.',
    agua: 'Moderada. Solo levemente úmido durante todo o ciclo.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 a 4 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação profunda obrigatória.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo das mudas (Filhotes)', detalhe: 'Destaque e destaque da base de plantas adultas.', ferramentas: ['Canivete / Faca'] },
      { id: 2, titulo: 'Preparo do solo', detalhe: 'Cavar camalhões altos e fofos.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantio', detalhe: 'Plantar os filhotes na vertical nos camalhões (40cm entre plantas).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de estabelecimento', detalhe: 'Regar regularmente sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Chegar terra na base das plantas no meio do ciclo.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio e fósforo aos 3 e 5 meses.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Capina manual', detalhe: 'Manter canteiros limpos com cuidado.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as raízes tuberosas quando a folhagem amarelar.', ferramentas: ['Enxadão', 'Garfo de jardim'] }
    ]
  },
  {
    id: 'batata-doce-laranja',
    nome: 'Batata-doce laranja',
    categoria: 'Hortaliças / Tubérculos',
    clima: 'Quente (20°C a 30°C). Necessita de calor e sol pleno.',
    solo: 'Arenoso ou franco-arenoso, solto, profundo e drenado. pH: 5.5 a 6.5.',
    variedades: 'Beauregard, BRS Cuia.',
    meses: 'Setembro a Janeiro.',
    agua: 'Moderada. Tolera curtos períodos de seca.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro de leira).' },
      { titulo: 'Afofar a terra', valor: 'Montagem de leiras fofas com 30 cm de altura.' },
      { titulo: 'Início da colheita', valor: '110 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Construção de leiras', detalhe: 'Formar leiras elevadas no canteiro.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Preparo das ramas', detalhe: 'Cortar ramas sadias com 30 a 40 cm de comprimento.', ferramentas: ['Tesoura de poda'] },
      { id: 3, titulo: 'Plantio das ramas', detalhe: 'Enterrar metade da rama na leira (espaçamento 80cm x 30cm).', ferramentas: ['Mão / Pá'] },
      { id: 4, titulo: 'Irrigação inicial', detalhe: 'Regar diariamente até o enraizamento.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Controle de invasoras', detalhe: 'Capinar até que as ramas cubram o solo.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Virada de ramas (se necessário)', detalhe: 'Evitar enraizamento fora da leira principal.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação complementar', detalhe: 'Aplicar adubo rico em potássio aos 45 dias.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cavar a leira com garfo para retirar as batatas alaranjadas sem cortá-las.', ferramentas: ['Garfo de jardim', 'Enxadão'] }
    ]
  },
  {
    id: 'bambu-da-sorte-brotos',
    nome: 'Bambu-da-sorte (Brotos)',
    categoria: 'Hortaliças / Brotos',
    clima: 'Quente e úmido (22°C a 32°C). Sensível a frios intensos.',
    solo: 'Fértil, bem drenado, profundo e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Dendrocalamus asper (Nota: usar espécie comestível e não ornamental).',
    meses: 'Outubro a Março (época de chuva).',
    agua: 'Alta. Exige boa disponibilidade hídrica na fase de brotação.',
    diasColheita: 365,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm.' },
      { titulo: 'Adubação Orgânica', valor: '10 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (100g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cova ampla e bem trabalhada.' },
      { titulo: 'Início da colheita', valor: '2 a 3 anos após o plantio do touceira.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de covas amplas', detalhe: 'Cavar covas de 50x50x50 cm para expansão da touceira.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 2, titulo: 'Mistura de adubação', detalhe: 'Incorporar bastante esterco e composto.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio de muda/rizoma', detalhe: 'Acomodar a muda e firmar a terra ao redor.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas abundantes', detalhe: 'Regar com frequência, mantendo o solo úmido.', ferramentas: ['Mangueira'] },
      { id: 5, titulo: 'Mulching pesado', detalhe: 'Adicionar espessa camada de folhas secas ao redor da touceira.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Limpeza e desbaste', detalhe: 'Remover colmos velhos ou secos.', ferramentas: ['Serrote de poda'] },
      { id: 7, titulo: 'Adubação de manutenção', detalhe: 'Adubar no início da estação chuvosa.', ferramentas: ['Pá'] },
      { id: 8, titulo: 'Colheita dos brotos', detalhe: 'Corte os brotos novos que emergem do solo antes que fiquem rígidos.', ferramentas: ['Faca afiada / Serrote'] }
    ]
  },
  {
    id: 'chuchu-de-vento',
    nome: 'Chuchu-de-vento',
    categoria: 'Hortaliças / PANC',
    clima: 'Quente e úmido (20°C a 30°C). Trepadeira muito vigorosa.',
    solo: 'Leve, fértil, rico em matéria orgânica e bem drenado. pH: 5.8 a 6.8.',
    variedades: 'Cyclanthera pedata (Achocha / Caigua).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta. Irrigar em dias quentes.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar ao redor da área da cova.' },
      { titulo: 'Início da colheita', valor: '70 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação da latada/treliça', detalhe: 'Montar estrutura forte para a trepadeira se alastrar.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Adubação da cova', detalhe: 'Misturar esterco curtido no solo.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantio por sementes', detalhe: 'Semear de 2 a 3 sementes a 2cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega de emergência', detalhe: 'Manter a cova úmida até a germinação.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Condução inicial', detalhe: 'Encaminhar as primeiras ramas para a treliça.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com NPK 10-10-10 na fase de floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manejo foliar', detalhe: 'Poder ramas secas ou emaranhadas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos verdes e ocos antes de ficarem amarelados.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'cebola-echalote',
    nome: 'Cebola echalote',
    categoria: 'Hortaliças / Bulbos',
    clima: 'Ameno a frio (13°C a 24°C). Requer dias mais curtos para início e longos para bulbificação.',
    solo: 'Leve, franco-arenoso, bem drenado e livre de pedras. pH: 6.0 a 7.0.',
    variedades: 'Allium cepa var. aggregatum (Echalote / Shallot).',
    meses: 'Abril a Julho.',
    agua: 'Moderada. Reduzir regas na fase final de maturação.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Trabalhar bem o canteiro até 15 cm.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo fino do canteiro', detalhe: 'Nivelar e desfazer todos os torrões do solo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Plantio por mini-bulbos', detalhe: 'Pressionar os bulbos no solo com a ponta para cima (espaçamento 20cm x 10cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de enraizamento', detalhe: 'Regar logo após o plantio.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desherbação', detalhe: 'Manter a área completamente livre de plantas daninhas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Irrigação regular', detalhe: 'Regar periodicamente na fase de crescimento.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Suspensão de regas', detalhe: 'Parar de regar quando as folhas começarem a tombar e secar.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Cura', detalhe: 'Deixar os bulbos secarem ao sol após arrancar.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita e armazenamento', detalhe: 'Arrancar a touceira de bulbos delicados e trançar ou armazenar em local seco.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cara-moela',
    nome: 'Cará-moela',
    categoria: 'Hortaliças / Tubérculos Aéreos / PANC',
    clima: 'Quente e úmido (20°C a 32°C). Sensível ao frio e geadas.',
    solo: 'Fértil, bem drenado, leve e rico em matéria orgânica. pH: 5.5 a 6.5.',
    variedades: 'Dioscorea bulbifera.',
    meses: 'Setembro a Novembro.',
    agua: 'Moderada a alta durante a fase de crescimento.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Soltar a terra ao redor da cova.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação do suporte', detalhe: 'Montar caramanchão ou treliça forte para a rama subida.', ferramentas: ['Bambu', 'Estatas'] },
      { id: 2, titulo: 'Abertura da cova', detalhe: 'Covar com espaçamento de 1m x 1m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantio do tubérculo', detalhe: 'Plantar um cará-moela (aéreo) a 5cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de brotação', detalhe: 'Manter a cova úmida até brotar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoria das ramas', detalhe: 'Guiar as primeiras ramas até a treliça.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de topo', detalhe: 'Adubar com potássio e composto no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Acompanhamento da maturação', detalhe: 'Aguardar as folhas secarem no outono.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita aérea', detalhe: 'Apanhar os tubérculos que crescem nas ramas ou os que caírem no chão.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cara-roxo',
    nome: 'Cará-roxo',
    categoria: 'Hortaliças / Tubérculos',
    clima: 'Quente e úmido (22°C a 32°C). Não tolera baixas temperaturas.',
    solo: 'Arenoso ou franco-arenoso, solto, profundo e fértil. pH: 5.5 a 6.5.',
    variedades: 'Dioscorea trifida.',
    meses: 'Setembro a Dezembro.',
    agua: 'Moderada a alta na fase de vegetação.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação profunda para o crescimento dos tubérculos.' },
      { titulo: 'Início da colheita', valor: '8 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo de leiras/covas', detalhe: 'Criar covas profundas ou leiras elevadas.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio das batatas-semente', detalhe: 'Plantar pedaços de tubérculos sadios a 8cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Tutoramento', detalhe: 'Fixar estacas para apoio da ramagem.', ferramentas: ['Estacas de madeira'] },
      { id: 4, titulo: 'Regas periódicas', detalhe: 'Regar regular sem deixar o solo encharcado.', ferramentas: ['Regador / Mangueira'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Adicionar terra ao pé da planta aos 90 dias.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com composto e cinzas de madeira.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Limpeza do mato', detalhe: 'Capinar a área para evitar competição.', ferramentas: ['Enxada'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cavar o solo com garfo e extrair os tubérculos de polpa roxa.', ferramentas: ['Garfo de jardim', 'Enxadão'] }
    ]
  },
  {
    id: 'cebolinha-francesa',
    nome: 'Cebolinha-francesa (Chives)',
    categoria: 'Hortaliças / Ervas / Condimentos',
    clima: 'Ameno a frio (10°C a 22°C). Desenvolve-se bem também a meia-sombra.',
    solo: 'Fértil, leve, rico em matéria orgânica e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Allium schoenoprasum.',
    meses: 'Ano todo.',
    agua: 'Moderada a frequente. Solo levemente úmido.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de humos de minhoca por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (15g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo delicado da camada superior.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro/vaso', detalhe: 'Misturar terra vegetal e húmus.', ferramentas: ['Ancinho', 'Pá'] },
      { id: 2, titulo: 'Semeadura ou touceira', detalhe: 'Semear superficialmente ou dividir touceiras.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega fina', detalhe: 'Regar delicadamente sem remover as sementes.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Agrupar as finas hastes em pequenas touceiras espaçadas (15cm x 15cm).', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Irrigação regular', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Adubação fluida', detalhe: 'Adubar quinzenalmente com adubo orgânico líquido.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Poda de flores', detalhe: 'Cortar hastes florais para manter a brotação de finas folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Corta-se a folhagem fina a 2 cm acima do solo.', ferramentas: ['Tesoura de cozinha / Poda'] }
    ]
  },
  {
    id: 'cebola-perola',
    nome: 'Cebola-pérola',
    categoria: 'Hortaliças / Bulbos',
    clima: 'Ameno a frio (12°C a 22°C). Necessita de densidade alta para manter frutos pequenos.',
    solo: 'Arenoso, fértil, bem drenado e solto. pH: 6.0 a 6.8.',
    variedades: 'White Lisbon, Pearl Onion.',
    meses: 'Abril a Junho.',
    agua: 'Moderada. Frequente no início do cultivo.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Nivelar e afofar perfeitamente o canteiro.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo minucioso', detalhe: 'Solo bem nivelado e destorroado.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura adensada', detalhe: 'Semear com alta densidade (espaçamento 10cm x 3cm) para limitar o tamanho dos bulbos.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Regar diariamente até a emergência.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Controle rigoroso de mato', detalhe: 'Mão leve para retirar ervas daninhas sem mover as cebolinhas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Manter o solo úmido sem encharcamento.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Sem adubação pesada de cobertura', detalhe: 'Evitar excesso de nitrogênio para não engrossar o bulbo.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Parada de rega', detalhe: 'Cessar a água ao observar o início da secagem das ramagens.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar os minúsculos bulbos inteiros para conserva.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'couve-rabano',
    nome: 'Couve-rábano (Kohlrabi)',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 20°C). Sensível a calor extremo.',
    solo: 'Fértil, rico em matéria orgânica, leve e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Roxa de Viena, Branca de Viena.',
    meses: 'Março a Agosto.',
    agua: 'Moderada a frequente. Regas regulares evitam rachaduras no bulbo.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo cuidadoso do leito de plantio.' },
      { titulo: 'Início da colheita', valor: '55 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura em mudas', detalhe: 'Semear em sapatilhas e transplantar com 4 folhas.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo do canteiro', detalhe: 'Misturar matéria orgânica ao solo.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Espaçar 30cm x 20cm sem afundar o caule.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas equilibradas', detalhe: 'Regar com frequência para rápido desenvolvimento do caule bulboso.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Aplicar adubo com nitrogênio e potássio aos 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Manejo de pragas', detalhe: 'Observar aparecimento de lagartas da couve.', ferramentas: ['Mão / Borrifador'] },
      { id: 7, titulo: 'Limpeza de ervas', detalhe: 'Retirar daninhas que façam sombra no bulbo.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando o caule bulboso atingir o tamanho de uma bola de tênis (6 a 8 cm).', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'gari',
    nome: 'Gari (Gengibre jovem)',
    categoria: 'Hortaliças / Rizomas',
    clima: 'Quente e úmido (22°C a 32°C). Requer época longa sem geadas.',
    solo: 'Fértil, bem drenado, leve, franco-arenoso, rico em húmus. pH: 5.5 a 6.5.',
    variedades: 'Zingiber officinale (Cultivo focado no rizoma jovem).',
    meses: 'Setembro a Novembro.',
    agua: 'Alta e constante durante a vegetação.',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para fácil expansão do rizoma macio.' },
      { titulo: 'Início da colheita', valor: '5 a 6 meses (rizoma jovem e sem fibras).' }
    ],
    passos: [
      { id: 1, titulo: 'Seleção do rizoma-semente', detalhe: 'Usar pedaços de gengibre com brotos ativos.', ferramentas: ['Mão'] },
      { id: 2, titulo: 'Abertura de sulcos', detalhe: 'Sulcos de 10cm de profundidade com espaçamento de 40cm entre linhas.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Plantio', detalhe: 'Acomodar brotos para cima a cada 20cm e cobrir.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas frequentes', detalhe: 'Manter a umidade sempre elevada.', ferramentas: ['Regador / Mangueira'] },
      { id: 5, titulo: 'Amontoa continuada', detalhe: 'Cubra os rizomas com terra à medida que sobem para manter a pele fina e rosada.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio aos 60 e 120 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Sombreamento parcial', detalhe: 'Tolera e se beneficia de meia-sombra.', ferramentas: ['Sombrite'] },
      { id: 8, titulo: 'Colheita precoce', detalhe: 'Colher os rizomas tenros, rosados e sem fibras aos 5 meses para fatiar e fazer a conserva.', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'inhame-chines',
    nome: 'Inhame-chinês',
    categoria: 'Hortaliças / Tubérculos',
    clima: 'Quente e úmido (20°C a 30°C). Sensível a geadas.',
    solo: 'Profundo, fértil, bem drenado e leve. pH: 5.5 a 6.5.',
    variedades: 'Dioscorea polystachya (Nagaimo).',
    meses: 'Setembro a Dezembro.',
    agua: 'Moderada a alta.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo muito profundo para raízes compridas.' },
      { titulo: 'Início da colheita', valor: '7 a 9 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo profundo', detalhe: 'Aprofundar a cavação para a raiz crescer reta e longa.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 2, titulo: 'Montagem de suporte', detalhe: 'Instalar rede ou varas para a ramagem trepadeira.', ferramentas: ['Bambu', 'Rede'] },
      { id: 3, titulo: 'Plantio', detalhe: 'Plantar seções de tubérculos a 8 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de crescimento', detalhe: 'Manter a umidade constante.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Adubação de reforço', detalhe: 'Adubar com fósforo e potássio durante o desenvolvimento.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Condução das guias', detalhe: 'Trançar as ramas na rede de suporte.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Manejo', detalhe: 'Aguardar a secagem total da parte aérea.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita delicada', detalhe: 'Escavar ao lado da raiz longa para removê-la sem quebrar.', ferramentas: ['Pá', 'Garfo de jardim'] }
    ]
  },
  {
    id: 'jacatupe',
    nome: 'Jacatupé',
    categoria: 'Hortaliças / Raízes / PANC',
    clima: 'Quente e tropical (22°C a 32°C). Sensível ao frio.',
    solo: 'Fértil, arenoso ou franco, bem drenado. pH: 5.8 a 6.8.',
    variedades: 'Pachyrhizus tuberosus.',
    meses: 'Setembro a Novembro.',
    agua: 'Moderada. Evitar o encharcamento das raízes.',
    diasColheita: 180,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar o solo para garantir expansão da raiz.' },
      { titulo: 'Início da colheita', valor: '6 a 8 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Cavar e incorporar matéria orgânica no solo.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar as sementes diretamente a 3cm de profundidade (espaçamento 80cm x 40cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Tutoramento', detalhe: 'Estruturar suportes para a planta trepadeira.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 4, titulo: 'Rega regular', detalhe: 'Regar periodicamente na fase vegetativa.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Eliminação de flores (Capação)', detalhe: 'Retirar as flores para redirecionar a energia para a raiz tuberosa.', ferramentas: ['Tesoura de poda'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio aos 90 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Cuidado extra', detalhe: 'Nota: Apenas a raiz é comestível; sementes e folhas são tóxicas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as raízes tuberosas suculentas e crocantes.', ferramentas: ['Enxadão'] }
    ]
  },
  {
    id: 'mangarito',
    nome: 'Mangarito',
    categoria: 'Hortaliças / Raízes / PANC',
    clima: 'Quente e úmido (20°C a 30°C). Exige sombra parcial ou luz filtrada.',
    solo: 'Fértil, rico em matéria orgânica, leve, úmido e fofo. pH: 5.5 a 6.5.',
    variedades: 'Xanthosoma riedelianum.',
    meses: 'Setembro a Novembro.',
    agua: 'Alta. Exige solo constantemente úmido.',
    diasColheita: 270,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de compostagem/esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Solo extremamente solto.' },
      { titulo: 'Início da colheita', valor: '8 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo dos canteiros', detalhe: 'Canteiros sob meia-sombra com solo super fofo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Plantio das cormelas', detalhe: 'Plantar os pequenos cormos a 5cm de profundidade (espaçamento 30cm x 20cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Irrigação frequente', detalhe: 'Regar diariamente para simular ambiente de mata úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Mulching alto', detalhe: 'Manter espessa camada de folhas secas no solo.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Chegar terra na base dos pecíolos.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação periódica', detalhe: 'Adicionar composto orgânico e húmus a cada 3 meses.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Secagem natural', detalhe: 'Aguardar as folhas secarem totalmente no outono/inverno.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Peneirar o solo cuidadosamente para recolher os minúsculos e saborosos tubérculos.', ferramentas: ['Pá de jardim', 'Peneira'] }
    ]
  },
  {
    id: 'nabo-da-suecia',
    nome: 'Nabo-da-suécia (Rutabaga)',
    categoria: 'Hortaliças / Raízes',
    clima: 'Frio a ameno (10°C a 18°C). Resiste bem ao frio prolongado.',
    solo: 'Fértil, franco-arenoso, profundo, sem pedras e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Brassica napus var. napobrassica.',
    meses: 'Abril a Julho.',
    agua: 'Moderada a constante.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação da camada de enraizamento.' },
      { titulo: 'Início da colheita', valor: '85 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Cavar e nivelar o solo retirando pedras.', ferramentas: ['Ancinho', 'Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a 1 cm de profundidade em linhas (espaçamento 40cm x 20cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de emergência', detalhe: 'Umidificar suavemente o canteiro.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar apenas uma muda a cada 20 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina manual', detalhe: 'Remover plantas daninhas ao redor.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Irrigação', detalhe: 'Manter a umidade constante para evitar raízes lenhosas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as raízes arredondadas quando atingirem o tamanho desejado.', ferramentas: ['Mão / Enxadão'] }
    ]
  },
  {
    id: 'pimenta-jalapeno',
    nome: 'Pimenta-jalapeño',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente (20°C a 30°C). Exige boa luminosidade e sol pleno.',
    solo: 'Leve, profundo, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Jalapeño M, Early Jalapeño.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada. Evitar o encharcamento.',
    diasColheita: 85,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para boa aeração das raízes.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio em mudas', detalhe: 'Germinar em sapatilhas até atingir 10 cm.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Misturar esterco e adubo fosfatado na cova.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Transplantar com espaçamento de 60cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Estarquear se as plantas ficarem carregadas de frutos.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 5, titulo: 'Regas periódicas', detalhe: 'Regar a base da planta 2 a 3 vezes por semana.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Adubação de floração', detalhe: 'Adubar com potássio e fósforo no florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manejo sanitário', detalhe: 'Verificar presenças de pulgões e ácaros.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos verdes e firmes (ou vermelhos maduros) cortando o pedúnculo.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimenta-cambuci',
    nome: 'Pimenta-cambuci',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente e úmido (20°C a 30°C). Requer sol direto.',
    solo: 'Fértil, permeável e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Chapéu-de-bispo, Cambuci Doce.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada. Regas regulares sem encharcar.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar bem para facilitar enraizamento.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura', detalhe: 'Germinar sementes em sapatilhas.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo das covas', detalhe: 'Covar com espaçamento de 1m x 0,6m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante de mudas', detalhe: 'Transplantar quando a muda tiver 6 folhas definitivas.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas', detalhe: 'Manter o solo levemente úmido.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Cobrir o solo para reter umidade.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação', detalhe: 'Aplicar adubo de cobertura quinzenalmente.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Tutoria', detalhe: 'Fixar estacas para apoiar o peso dos frutos.', ferramentas: ['Bambu', 'Fitilho'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos em formato de chapéu verdes ou vermelhos.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimentao-roxo',
    nome: 'Pimentão-roxo',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 28°C). Sensível ao frio e geadas.',
    solo: 'Fértil, leve, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Purple Beauty, Quadrato Roxo.',
    meses: 'Agosto a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro profundamente descompactado.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Produção de mudas', detalhe: 'Semear em ambiente protegido.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Adubação da cova', detalhe: 'Misturar esterco e adubo no canteiro.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Espaçamento de 80cm x 40cm ao atingir 12cm de altura.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Amarrar as hastes principais em estacas.', ferramentas: ['Estacas', 'Fitilho'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Regar a base da planta mantendo o solo úmido.', ferramentas: ['Gotejamento / Regador'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar NPK 10-10-10 a cada 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Desbrota', detalhe: 'Remover brotos abaixo da primeira bifurcação.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando os frutos apresentarem coloração roxa bem escura e brilhante.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pequi',
    nome: 'Pequi',
    categoria: 'Frutíferas / Nativas do Cerrado',
    clima: 'Quente e seco/subúmido (22°C a 34°C). Adaptado ao clima do Cerrado.',
    solo: 'Profundo, bem drenado, ácido a neutro, arenoso ou argiloso. pH: 5.0 a 6.5.',
    variedades: 'Caryocar brasiliense.',
    meses: 'Outubro a Dezembro (início das chuvas).',
    agua: 'Baixa a moderada. Resistente à seca prolongada.',
    diasColheita: 1825,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '60 cm.' },
      { titulo: 'Adubação Orgânica', valor: '10 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (100g por cova) + Calcário.' },
      { titulo: 'Afofar a terra', valor: 'Abertura de cova ampla.' },
      { titulo: 'Início da colheita', valor: '4 a 6 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de cova grande', detalhe: 'Cavar cova de 60x60x60 cm com bastante antecedência.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 2, titulo: 'Correção e adubação', detalhe: 'Misturar esterco, fosfato e calcário no solo retirado.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio da muda', detalhe: 'Plantar muda bem formada no centro da cova (espaçamento 8m x 8m).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Irrigação inicial', detalhe: 'Regar nos primeiros meses até a adaptação completa.', ferramentas: ['Regador / Balde'] },
      { id: 5, titulo: 'Proteção', detalhe: 'Proteger a muda jovem de pisoteio e pragas com gradil.', ferramentas: ['Tela de proteção'] },
      { id: 6, titulo: 'Limpeza de coroamento', detalhe: 'Manter o entorno do tronco limpo de mato.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Adubação anual', detalhe: 'Adubar no início de cada estação chuvosa.', ferramentas: ['Pá'] },
      { id: 8, titulo: 'Colheita do chão', detalhe: 'Apanhar os frutos maduros caídos naturalmente no chão sob a copa.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'serralha-raiz',
    nome: 'Serralha (raiz)',
    categoria: 'PANC / Raízes',
    clima: 'Ameno a quente (15°C a 28°C). Planta extremamente rústica.',
    solo: 'Pouco exigente, se adapta bem a solos leves e descompactados. pH: 5.5 a 7.0.',
    variedades: 'Sonchus oleraceus.',
    meses: 'Ano todo.',
    agua: 'Baixa a moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 a 2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Facilita a remoção da raiz principal.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo simples', detalhe: 'Afofar a terra para evitar raízes tortas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a lanço ou em linhas rasas cobrindo levemente.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas', detalhe: 'Umidificar até a emergência.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter 15 cm entre as plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manutenção de canteiro', detalhe: 'Retirar ervas espontâneas concorrentes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Rega esporádica', detalhe: 'Irrigar apenas em estiagens longas.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Poda de pendão', detalhe: 'Remover flores para concentrar nutrientes na raiz.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Escavar o entorno com cuidado para extrair a raiz inteira.', ferramentas: ['Pá de jardim'] }
    ]
  },
  {
    id: 'taia',
    nome: 'Taiá',
    categoria: 'Hortaliças / Raízes / PANC',
    clima: 'Quente e úmido (22°C a 32°C). Não suporta frio severo.',
    solo: 'Fértil, rico em matéria orgânica e retentor de umidade. pH: 5.5 a 6.5.',
    variedades: 'Xanthosoma sagittifolium.',
    meses: 'Setembro a Novembro.',
    agua: 'Elevada. Prospera em solos bastante úmidos.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para garantir desenvolvimento dos cormos.' },
      { titulo: 'Início da colheita', valor: '7 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Escolher local bem ensolarado com boa retenção de umidade.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Covas de 30x30 cm com espaçamento de 1m x 0,5m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Adubação de cova', detalhe: 'Misturar esterco bem curtido e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 4, titulo: 'Plantio dos rizomas', detalhe: 'Posicionar a túbera no centro da cova e cobrir com terra.', ferramentas: ['Pá de jardim'] },
      { id: 5, titulo: 'Regas frequentes', detalhe: 'Manter a terra abundante em umidade.', ferramentas: ['Mangueira / Regador'] },
      { id: 6, titulo: 'Amontoa', detalhe: 'Adicionar terra ao pé da planta conforme o crescimento.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com nitrogênio aos 3 e 6 meses.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar os cormos/rizomas laterais quando as folhas amarelarem.', ferramentas: ['Enxadão'] }
    ]
  },
  {
    id: 'tomate-caqui',
    nome: 'Tomate-caqui',
    categoria: 'Hortaliças',
    clima: 'Ameno a quente (18°C a 26°C). Sensível ao excesso de chuvas e geadas.',
    solo: 'Fértil, bem drenado, profundo e rico em matéria orgânica. pH: 6.0 a 6.5.',
    variedades: 'Gaúcho, Debora Caqui, Appaloosa.',
    meses: 'Fevereiro a Julho (regiões quentes) / Agosto a Novembro (regiões frias).',
    agua: 'Moderada a constante. Evitar oscilações hídricas para não rachar os frutos.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova) + Calcário.' },
      { titulo: 'Afofar a terra', valor: 'Descompactação até 30 cm de profundidade.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Formação de mudas', detalhe: 'Semear em bandejas sob abrigo protegido.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Misturar esterco, cálcio e fósforo ao solo.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Mudar com espaçamento de 1m x 0,6m.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento reforçado', detalhe: 'Amarra forte em bambus altos devido ao peso dos grandes frutos.', ferramentas: ['Bambu', 'Fitilho'] },
      { id: 5, titulo: 'Desbrota', detalhe: 'Remover brotos axilares quinzenalmente.', ferramentas: ['Mão / Tesoura de poda'] },
      { id: 6, titulo: 'Irrigação no pé', detalhe: 'Regar por gotejamento sem molhar a folhagem.', ferramentas: ['Gotejamento'] },
      { id: 7, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio e cálcio na fase de frutificação.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os tomates grandes e firmes quando começarem a colorir.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'tomate-holandes',
    nome: 'Tomate-holandês',
    categoria: 'Hortaliças',
    clima: 'Ameno (18°C a 24°C). Desenvolve-se muito bem sob cultivo protegido.',
    solo: 'Fértil, leve, rico em matéria orgânica e perfeitamente drenado. pH: 6.0 a 6.5.',
    variedades: 'Brioso, Cluster, Campanella.',
    meses: 'Ano todo (em ambiente protegido).',
    agua: 'Moderada e frequente via sistema controlado.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de composto de alta qualidade por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova) + Micronutrientes.' },
      { titulo: 'Afofar a terra', valor: 'Leito fofo ou substrato preparado.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeio e germinação', detalhe: 'Germinar sementes em estufa.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da área/substrato', detalhe: 'Montar canteiros bem nutridos.', ferramentas: ['Pá', 'Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Plantar mudas no espaçamento de 1m x 0,4m.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Condução vertical', detalhe: 'Tutorar com fitilho preso no teto/estutura.', ferramentas: ['Fitilho', 'Ganchos'] },
      { id: 5, titulo: 'Desbrota rigorosa', detalhe: 'Eliminar todos os brotos laterais.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Fertirrigação', detalhe: 'Fornecer nutrientes diariamente via irrigação.', ferramentas: ['Sistema de fertirrigação'] },
      { id: 7, titulo: 'Raleio de pencas', detalhe: 'Padronizar o número de frutos por penca.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita em ramo', detalhe: 'Cortar a penca inteira com os frutos bem maduros e o ramo verde.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'taruma-fruto-verde',
    nome: 'Tarumá (Fruto verde)',
    categoria: 'Frutíferas / Nativas / Conservas',
    clima: 'Quente e subtropical (18°C a 30°C). Encontrado em áreas úmidas.',
    solo: 'Fértil, pesado ou úmido, rico em matéria orgânica. pH: 5.5 a 6.8.',
    variedades: 'Vitex megapotamica.',
    meses: 'Primavera.',
    agua: 'Alta. Aprecia solos próximos a rios ou brejos.',
    diasColheita: 1095,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (60g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Abertura de cova ampla.' },
      { titulo: 'Início da colheita', valor: '3 a 4 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da cova', detalhe: 'Abertura de cova de 50x50x50 cm.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Adubação', detalhe: 'Incorporar matéria orgânica e fósforo.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio da muda', detalhe: 'Acomodar a muda e irrigar abundantemente (espaçamento de 6m x 6m).', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de estabelecimento', detalhe: 'Manter a umidade constante.', ferramentas: ['Regador / Balde'] },
      { id: 5, titulo: 'Tutoria inicial', detalhe: 'Estaquear para garantir crescimento ereto.', ferramentas: ['Estaca', 'Barbante'] },
      { id: 6, titulo: 'Adubação de manutenção', detalhe: 'Adubar anualmente antes da floração.', ferramentas: ['Pá'] },
      { id: 7, titulo: 'Poda de formação', detalhe: 'Eliminar ramos secos e baixos.', ferramentas: ['Tesourão de poda'] },
      { id: 8, titulo: 'Colheita verde', detalhe: 'Colher os frutos ainda verdes e firmes para o preparo de conservas.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'yam',
    nome: 'Yam (Cará internacional)',
    categoria: 'Hortaliças / Tubérculos',
    clima: 'Quente e tropical (22°C a 32°C). Não tolera geadas.',
    solo: 'Arenoso, profundo, fértil e muito bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Dioscorea alata, Dioscorea cayennensis.',
    meses: 'Setembro a Novembro.',
    agua: 'Moderada a alta.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cavação profunda e montagem de leiras altas.' },
      { titulo: 'Início da colheita', valor: '8 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Montagem das leiras', detalhe: 'Construir leiras de 40 cm de altura para crescimento dos grandes tubérculos.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Adubação da linha', detalhe: 'Incorporar composto orgânico e fósforo.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio de batata-semente', detalhe: 'Plantar pedaços de rizomas/tubérculos a 10cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Instalação de tutores', detalhe: 'Instalar varas altas para suportar a densa ramagem.', ferramentas: ['Bambu', 'Estacas'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Manter a terra levemente úmida durante toda a fase vegetativa.', ferramentas: ['Mangueira / Regador'] },
      { id: 6, titulo: 'Amontoa', detalhe: 'Chegar terra ao pé do cará aos 90 e 150 dias.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Aguardar secagem', detalhe: 'Reduzir as regas quando a parte aérea começar a secar.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Escavar delicadamente com garfo de jardim para extrair o tubérculo inteiro.', ferramentas: ['Garfo de jardim', 'Enxadão'] }
    ]
  }
]

[
  {
    id: 'alfarroba',
    nome: 'Alfarroba',
    categoria: 'Leguminosas / Árvores',
    clima: 'Mediterrâneo / Quente e seco (18°C a 30°C). Altamente resistente à seca.',
    solo: 'Calcário, seco, bem drenado e profundo. pH: 6.5 a 8.0.',
    variedades: 'Ceratonia siliqua.',
    meses: 'Outono e Primavera.',
    agua: 'Baixa. Tolera longos períodos de estiagem após estabelecida.',
    diasColheita: 1825,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '60 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (80g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar cova ampla.' },
      { titulo: 'Início da colheita', valor: '5 a 6 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da cova', detalhe: 'Cavar cova ampla de 60x60 cm em local ensolarado.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio da muda', detalhe: 'Acomodar o terrão no centro (espaçamento 7m x 7m).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega de estabelecimento', detalhe: 'Regar semanalmente nos primeiros 6 meses.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Fixar estaca reta para conduzir o tronco principal.', ferramentas: ['Estaca', 'Barbante'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Proteger a base com matéria seca.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Poda de formação', detalhe: 'Conduzir a copa limpando os ramos inferiores.', ferramentas: ['Tesourão de poda'] },
      { id: 7, titulo: 'Manejo rústico', detalhe: 'Dispensa adubações constantes após adulta.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Varetar ou apanhar as vagens marrons quando totalmente secas.', ferramentas: ['Vara', 'Mão'] }
    ]
  },
  {
    id: 'feijao-andu',
    nome: 'Feijão-andu',
    categoria: 'Leguminosas',
    clima: 'Quente e árido a tropical (20°C a 35°C). Muito resistente à seca.',
    solo: 'Pobre a fértil, bem drenado e profundo. pH: 5.0 a 7.0.',
    variedades: 'Cajanus cajan (Andu/Guandu).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Baixa a moderada.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples de sulcos.' },
      { titulo: 'Início da colheita', valor: '110 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de sulcos', detalhe: 'Abrir sulcos rasos com espaçamento de 1m entre linhas.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Depositar sementes a 3 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação inicial', detalhe: 'Regar até a germinação das mudas.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter 40 cm entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina de apoio', detalhe: 'Manter limpo até o arbusto fechar a copa.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação simples', detalhe: 'Fixa nitrogênio no solo, dispensando adubos nitrogenados.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Poda de rejuvenescimento', detalhe: 'Pode os ramos após a primeira safra para estimular novos brotos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens verdes para grãos frescos ou secas para armazenar.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-fradinho',
    nome: 'Feijão-fradinho',
    categoria: 'Leguminosas',
    clima: 'Quente (22°C a 35°C). Desenvolve-se rapidamente no calor.',
    solo: 'Arenoso ou franco, bem drenado, de fertilidade média. pH: 5.5 a 6.8.',
    variedades: 'Vigna unguiculata (Feijão-caupi / Fradinho).',
    meses: 'Setembro a Março.',
    agua: 'Moderada. Tolera secas moderadas.',
    diasColheita: 75,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação leve da linha.' },
      { titulo: 'Início da colheita', valor: '65 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo dos sulcos', detalhe: 'Sulcos de 3 cm de profundidade espaçados em 50 cm.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Colocar 2 a 3 sementes a cada 20 cm.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de emergência', detalhe: 'Manter o solo úmido nos primeiros 7 dias.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Manejo de daninhas', detalhe: 'Capinar entre as fileiras na fase inicial.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Amontoa leve', detalhe: 'Chegar terra no caule para sustentação.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Irrigação periódica', detalhe: 'Regar durante o florescimento.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Acompanhamento de grão', detalhe: 'Observar o enchimento das vagens.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens ainda verdes para saladas ou secas para estocar.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-azuki',
    nome: 'Feijão-azuki',
    categoria: 'Leguminosas',
    clima: 'Ameno a quente (18°C a 28°C). Sensível a secas extremas.',
    solo: 'Fértil, rico em matéria orgânica, leve e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Vigna angularis.',
    meses: 'Outubro a Fevereiro.',
    agua: 'Moderada a frequente.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo uniforme do canteiro.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do leito', detalhe: 'Canteiro bem descompactado e nivelado.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Sementes a 2 cm de profundidade (espaçamento 40cm x 15cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega regular', detalhe: 'Manter umidade constante para rápida germinação.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Ajustar o espaço entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina manual', detalhe: 'Retirar ervas espontâneas com cuidado.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação fosfatada', detalhe: 'Reforçar adubação na floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Proteção contra pragas', detalhe: 'Monitorar vaquinhas e lagartas.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens finas e avermelhadas ao secarem.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-manteiga',
    nome: 'Feijão-manteiga',
    categoria: 'Leguminosas',
    clima: 'Ameno a quente (18°C a 28°C). Sensível a geadas.',
    solo: 'Fértil, rico em matéria orgânica, fofo e bem drenado. pH: 5.8 a 6.8.',
    variedades: 'Phaseolus vulgaris (Manteiga trepador/anão).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada.',
    diasColheita: 85,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para fácil enraizamento.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Incorporar esterco e adubo fosfatado ao solo.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Instalação de suportes', detalhe: 'Se for variedade trepadora, colocar varas de bambu.', ferramentas: ['Bambu'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar sementes a 3 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Rega inicial', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoramento das guias', detalhe: 'Guiar as ramas iniciais nas varas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio no início do florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Controle de umidade', detalhe: 'Evitar encharcar no final do ciclo.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher vagens amarelas e macias para consumo de grãos cremosos.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-guandu',
    nome: 'Feijão-guandu',
    categoria: 'Leguminosas / Adubação Verde',
    clima: 'Quente e tropical (20°C a 35°C). Altamente tolerante à seca e solos pobres.',
    solo: 'Descompactado, adaptável a solos ácidos e secos. pH: 5.0 a 7.0.',
    variedades: 'Cajanus cajan (Anão ou Arbóreo).',
    meses: 'Setembro a Março.',
    agua: 'Baixa.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m² (opcional).' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Quebrar a camada compactada superficial.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Cavação de covas', detalhe: 'Espaçamento de 80 cm entre covas.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Depositar de 2 a 3 sementes a 3 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de estabelecimento', detalhe: 'Regar até a consolidação da muda.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar apenas a planta mais forte por cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina de formação', detalhe: 'Limpar mato competitivo ao redor do caule.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Fixação biológica', detalhe: 'Planta melhora a estrutura do solo naturalmente.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Poda de condução', detalhe: 'Podar galhos secos no inverno.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Apanhar vagens cheias para debulhar grãos verdes ou secos.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-de-metro',
    nome: 'Feijão-de-metro',
    categoria: 'Hortaliças / Leguminosas / PANC',
    clima: 'Quente e úmido (22°C a 35°C). Exige sol pleno e calor.',
    solo: 'Fértil, rico em matéria orgânica, leve e drenado. pH: 5.8 a 6.8.',
    variedades: 'Vigna unguiculata sesquipedalis.',
    meses: 'Setembro a Março.',
    agua: 'Moderada a alta.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo bem solto para expansão de raízes.' },
      { titulo: 'Início da colheita', valor: '50 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Estruturação da treliça', detalhe: 'Montar suporte com bambu de pelo menos 2m de altura.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2 cm de profundidade junto às estacas.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega abundante', detalhe: 'Manter a terra sempre úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução das ramas', detalhe: 'Enrolar as guias principais nos bambus.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Aplicar composto orgânico a cada 20 dias.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Desbrota inferior', detalhe: 'Limpar ramificações nos primeiros 30 cm do solo.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Inspeção sanitária', detalhe: 'Controlar pulgões que atacam os brotos.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens compridas ainda tenras e flexíveis antes dos grãos estufarem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'grao-de-bico',
    nome: 'Grão-de-bico',
    categoria: 'Leguminosas',
    clima: 'Ameno a frio, seco (10°C a 22°C). Não tolera umidade excessiva e chuvas no amadurecimento.',
    solo: 'Arenoso, leve, bem drenado e de fertilidade média. pH: 6.0 a 7.5.',
    variedades: 'Cicer arietinum (Grupo Kabuli / Desi).',
    meses: 'Abril a Junho.',
    agua: 'Baixa a moderada.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 a 2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Garantir solo solto e sem empoçamento.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Drenar e soltar o solo perfeitamente.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes a 4 cm de profundidade (espaçamento 40cm x 10cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas moderadas', detalhe: 'Regar levemente apenas quando a camada superior secar.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Capina leve', detalhe: 'Manter a área livre de ervas invasoras.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Suspensão de água', detalhe: 'Interromper regas ao amarelar a planta.', ferramentas: ['Nenhuma'] },
      { id: 6, titulo: 'Acompanhamento', detalhe: 'Observar a formação das pequenas vagens globosas.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Secagem no pé', detalhe: 'Deixar as plantas secarem no canteiro.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta inteira para debulhar os grãos secos.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'lentilha-castanha',
    nome: 'Lentilha castanha',
    categoria: 'Leguminosas',
    clima: 'Frio a ameno (10°C a 20°C). Tolera geadas leves.',
    solo: 'Leve, franco-arenoso, bem drenado e calcarizado. pH: 6.0 a 7.2.',
    variedades: 'Lens culinaris (Lentilha marrom/castanha).',
    meses: 'Abril a Junho.',
    agua: 'Baixa.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Nivelar e refinar a camada superficial.' },
      { titulo: 'Início da colheita', valor: '90 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Nivelamento de canteiro', detalhe: 'Criar superfície uniforme.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura em linhas', detalhe: 'Semear a 2 cm de profundidade (linhas a cada 25 cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação suave', detalhe: 'Regar delicadamente após o plantio.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar plantas a cada 5 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Controle de ervas', detalhe: 'Capina manual constante devido ao pequeno porte.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manejo de umidade', detalhe: 'Evitar solos encharcados.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Maturação', detalhe: 'Observar a mudança de cor do folhedo para amarelo.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as plantas secas e debulhar as pequenas vagens.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'lentilha-vermelha',
    nome: 'Lentilha vermelha',
    categoria: 'Leguminosas',
    clima: 'Frio a ameno (10°C a 20°C). Requer clima seco no amadurecimento.',
    solo: 'Bem drenado, solto, arenoso e de fertilidade baixa a média. pH: 6.0 a 7.5.',
    variedades: 'Lens culinaris (Red Chief / Coral).',
    meses: 'Abril a Junho.',
    agua: 'Baixa.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo fino do canteiro.' },
      { titulo: 'Início da colheita', valor: '85 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Nivelar bem e eliminar torrões.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear em linhas com 20 cm de separação.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Umidificar a superfície do solo.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Limpeza de canteiro', detalhe: 'Manter livre de plantas concorrentes.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Rega mínima', detalhe: 'Irrigar somente durante estiagens severas.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Secagem natural', detalhe: 'Parar regas quando as vagens dourarem.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Corte', detalhe: 'Cortar a planta rente ao solo ao amarelar por completo.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Debulha e colheita', detalhe: 'Debulhar as vagens secas para extrair as lentilhas avermelhadas.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'tremopo',
    nome: 'Tremoço',
    categoria: 'Leguminosas',
    clima: 'Frio a ameno (10°C a 20°C). Resistente a geadas.',
    solo: 'Arenoso, ácido ou neutro, bem drenado e pobre. pH: 5.0 a 6.5.',
    variedades: 'Lupinus albus (Tremoço-branco).',
    meses: 'Março a Junho.',
    agua: 'Baixa a moderada.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de Composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação simples do solo.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do solo', detalhe: 'Afofar o canteiro e acertar o nível.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes a 3 cm de profundidade (espaçamento 30cm x 15cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de germinação', detalhe: 'Regar periodicamente na fase inicial.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Capina', detalhe: 'Limpar mato até a planta atingir 30 cm.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Acompanhamento', detalhe: 'Observar a bonita floração em espiga.', ferramentas: ['Nenhuma'] },
      { id: 6, titulo: 'Adubação', detalhe: 'Desnecessária a aplicação de nitrogênio.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Secagem', detalhe: 'Aguardar as vagens dourarem e secarem.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita e preparo', detalhe: 'Colher as vagens secas e debulhar os grãos (exigem cozimento e dessalga prolongada antes do consumo).', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'soja-verde-edamame',
    nome: 'Soja verde (Edamame)',
    categoria: 'Hortaliças / Leguminosas',
    clima: 'Quente (20°C a 30°C). Exige sol pleno.',
    solo: 'Fértil, bem drenado, franco-argiloso e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Glycine max (Variedades específicas para Edamame / BRS 267).',
    meses: 'Setembro a Janeiro.',
    agua: 'Moderada e frequente.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Solo levemente afofado.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Incorporar matéria orgânica ao canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Sementes a 3 cm de profundidade (espaçamento 40cm x 10cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação', detalhe: 'Manter a umidade constante durante o ciclo.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Ajustar o espaço se houver plantas muito agrupadas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Controle de daninhas', detalhe: 'Capinar as entrelinhas com cuidado.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de enchimento', detalhe: 'Adubar no início da formação de vagens.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Ponto de colheita', detalhe: 'Inspecionar vagens gordinhas e verdes brilhantes.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita precocíssima', detalhe: 'Arrancar a planta inteira ou cortar as vagens ainda bem verdes antes de começarem a amarelar.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'bok-choy',
    nome: 'Bok Choy (Pak Choi)',
    categoria: 'Hortaliças / Foliáceas Orientais',
    clima: 'Ameno a frio (13°C a 20°C). Tende a pendoar precocemente no calor.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e úmido. pH: 6.0 a 7.5.',
    variedades: 'Brassica rapa subsp. chinensis (Baby Pak Choi, Shanghai).',
    meses: 'Março a Agosto.',
    agua: 'Moderada a frequente.',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco/húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro leve e descompactado.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Nivelar e adubar bem o canteiro.', ferramentas: ['Ancinho', 'Enxada'] },
      { id: 2, titulo: 'Semeadura/Transplante', detalhe: 'Semear em bandejas e transplantar com 10 cm (espaçamento 25cm x 20cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas diárias', detalhe: 'Manter a terra levemente úmida sem encharcar.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Mulching fino', detalhe: 'Adicionar palhada fina para reter umidade.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação nitrogenada', detalhe: 'Aplicar húmus líquido quinzenalmente.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Proteção contra lagartas', detalhe: 'Cobrir com tNT/manta de proteção se necessário.', ferramentas: ['Manta agrícola'] },
      { id: 7, titulo: 'Inspeção de talos', detalhe: 'Observar a formação do maço crocante.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a roseta rente ao solo com talos suculentos e brancos ou verdes.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'komatsuna',
    nome: 'Komatsuna',
    categoria: 'Hortaliças / Foliáceas Orientais',
    clima: 'Ameno (15°C a 24°C). Muito resistente tanto ao frio quanto ao calor moderado.',
    solo: 'Fértil, bem drenado, solto e rico em húmus. pH: 6.0 a 7.0.',
    variedades: 'Brassica rapa var. perviridis.',
    meses: 'Ano todo (evitando picos de calor extremo).',
    agua: 'Moderada.',
    diasColheita: 35,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo rápido do canteiro.' },
      { titulo: 'Início da colheita', valor: '30 a 40 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da terra', detalhe: 'Desfazer torrões e nivelar o solo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura em sulcos', detalhe: 'Semear a 1 cm de profundidade (linhas a cada 20 cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega de emergência', detalhe: 'Umidificar a superfície suavemente.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar 15 cm entre as plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação foliar', detalhe: 'Aplicar adubo nitrogenado leve aos 15 dias.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Manejo de invasoras', detalhe: 'Retirar ervas daninhas manualmente.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Cuidado sanitário', detalhe: 'Borrifar calda natural contra besouros e pulgões.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Corte as folhas jovens ou a planta inteira rente à base.', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'mizuna',
    nome: 'Mizuna',
    categoria: 'Hortaliças / Foliáceas Orientais',
    clima: 'Frio a ameno (10°C a 20°C). Tolera geadas e frio intenso.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e retentor de umidade. pH: 6.0 a 7.0.',
    variedades: 'Brassica rapa var. nipposinica (Mizuna verde / roxa).',
    meses: 'Março a Setembro.',
    agua: 'Moderada a frequente.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 a 3 kg de composto/húmus por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Afofar a camada superficial.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do solo', detalhe: 'Incorporar composto orgânico e soltar a terra.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura/Transplante', detalhe: 'Semear a lanço ou transplantar mudas (20cm x 20cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega constante', detalhe: 'Garantir que o solo não seque.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Aproveitar as mudinhas desbastadas na salada.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Proteger o solo com palha fina.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de reforço', detalhe: 'Adubar com esterco líquido diluído a cada 10 dias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Corte contínuo', detalhe: 'Planta no sistema de corte e brotação.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar as folhas recortadas a 3 cm da base para incentivar novas brotações.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'shiso',
    nome: 'Shiso (Perila)',
    categoria: 'Hortaliças / Ervas Aromaticas',
    clima: 'Ameno a quente (18°C a 28°C). Sensível ao frio rigoroso.',
    solo: 'Fértil, rico em matéria orgânica, leve e drenado. pH: 5.5 a 6.5.',
    variedades: 'Perilla frutescens (Shiso verde / Shiso roxo).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada. Manter o solo levemente úmido.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo para raízes delicadas.' },
      { titulo: 'Início da colheita', valor: '50 a 65 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Germinação', detalhe: 'Semear em ambiente iluminado (sementes necessitam de luz para germinar).', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da área', detalhe: 'Misturar terra vegetal e matéria orgânica.', ferramentas: ['Ancinho'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Mudar para o canteiro no espaçamento de 30cm x 30cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas periódicas', detalhe: 'Regar de manhã sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Poda de beliscão (Pinch)', detalhe: 'Cortar a ponta do ramo principal para incentivar ramificação ramificada.', ferramentas: ['Tesoura de poda'] },
      { id: 6, titulo: 'Adubação de manutenção', detalhe: 'Adubar com húmus de minhoca a cada mês.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Retirada de flores', detalhe: 'Cortar pendões florais para prolongar a colheita de folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas aromáticas individualmente conforme a necessidade.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'gai-lan',
    nome: 'Gai Lan (Brócolis chinês)',
    categoria: 'Hortaliças',
    clima: 'Ameno a frio (12°C a 22°C). Pendoa rapidamente sob calor elevado.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e fofo. pH: 6.0 a 7.2.',
    variedades: 'Brassica oleracea var. alboglabra.',
    meses: 'Março a Agosto.',
    agua: 'Moderada a frequente.',
    diasColheita: 55,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro bem trabalhado.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Produção de mudas', detalhe: 'Semear em bandejas de germinação.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo do canteiro', detalhe: 'Adubar o canteiro com esterco e fosfato.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Plantar no espaçamento de 30cm x 30cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega regular', detalhe: 'Umidificar diariamente sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Adubar com nitrogênio aos 20 e 35 dias.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Capina', detalhe: 'Retirar ervas daninhas manualmente.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Ponto de colheita', detalhe: 'Observar o aparecimento do pequeno botão floral no topo.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os talos espessos com botões florais antes que as flores brancas se abram.', ferramentas: ['Faca afiada / Tesoura'] }
    ]
  },
  {
    id: 'tatsoi',
    nome: 'Tatsoi',
    categoria: 'Hortaliças / Foliáceas Orientais',
    clima: 'Frio a ameno (10°C a 18°C). Muito resistente a geadas e baixas temperaturas.',
    solo: 'Fértil, rico em húmus, leve e bem drenado. pH: 6.0 a 7.5.',
    variedades: 'Brassica rapa subsp. narinosa.',
    meses: 'Abril a Agosto.',
    agua: 'Moderada.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Nivelamento e afofamento da camada superior.' },
      { titulo: 'Início da colheita', valor: '35 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do leito de plantio', detalhe: 'Solo nivelado e fofo.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a 0,5 cm de profundidade ou transplantar mudas.', ferramentas: ['Mão / Pá'] },
      { id: 3, titulo: 'Irrigação suave', detalhe: 'Manter a terra levemente umedecida.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Espaçar em 20 cm para formar a roseta achatada característica.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Proteger o solo contra respingos nas folhas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação fluida', detalhe: 'Aplicar extrato de composto a cada 15 dias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Inspeção de pragas', detalhe: 'Monitorar minadores de folha e lagartas.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar a roseta escura em formato de colher rente ao solo.', ferramentas: ['Faca afiada'] }
    ]
  },
  {
    id: 'folha-de-curry',
    nome: 'Folha de Curry',
    categoria: 'Arbustos / Ervas Aromáticas / Condimentos',
    clima: 'Quente e tropical (20°C a 32°C). Sensível a geadas e frio intenso.',
    solo: 'Fértil, rico em matéria orgânica, leve e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Murraya koenigii (Não confundir com a planta-curry Helichrysum).',
    meses: 'Primavera e Verão.',
    agua: 'Moderada. Deixar o solo secar entre as regas.',
    diasColheita: 180,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar cova profunda.' },
      { titulo: 'Início da colheita', valor: '6 meses após transplante.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local/vaso', detalhe: 'Garantir excelente drenagem no fundo da cova ou vaso.', ferramentas: ['Pá', 'Brita'] },
      { id: 2, titulo: 'Plantio da muda', detalhe: 'Acomodar a muda sem quebrar o terrão.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas controladas', detalhe: 'Regar sempre que a superfície do solo secar.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Poda de topo (Pinch)', detalhe: 'Podar o broto apical para a planta ramificar.', ferramentas: ['Tesoura de poda'] },
      { id: 5, titulo: 'Adubação orgânica', detalhe: 'Aplicar esterco bem curtido a cada 3 meses.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Proteção no inverno', detalhe: 'Mover para local protegido se houver geadas.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Limpeza', detalhe: 'Remover galhos secos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Destacar os folíolos frescos das hastes conforme a demanda na cozinha.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'folha-de-laranjeira-kaffir',
    nome: 'Folha de Laranjeira-kaffir',
    categoria: 'Frutíferas / Ervas Aromáticas / Condimentos',
    clima: 'Quente e subtropical (20°C a 30°C). Sensível a geadas fortes.',
    solo: 'Fértil, levemente ácido, rico em matéria orgânica e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Citrus hystrix (Makrut / Kaffir Lime).',
    meses: 'Primavera.',
    agua: 'Moderada.',
    diasColheita: 180,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '40 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco/composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cova bem trabalhada.' },
      { titulo: 'Início da colheita', valor: '6 meses após o plantio.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de cova', detalhe: 'Cova de 40x40 cm em local bem ensolarado.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Mistura do solo', detalhe: 'Adicionar composto orgânico e areia se o solo for argiloso.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio da muda', detalhe: 'Plantar a muda mantendo o colo acima do nível do solo.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de consolidação', detalhe: 'Regar 2 vezes por semana.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Adubação para cítricos', detalhe: 'Aplicar adubo rico em micronutrientes (ferro e magnésio).', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Poda de incentivo', detalhe: 'Podar ramos longos para produzir mais folhagem.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Inspeção de pragas', detalhe: 'Atentar para lagarta-da-couve e cochonilhas.', ferramentas: ['Mão / Borrifador'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Retirar as folhas duplas bem formadas e aromáticas.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'trevo-azedo',
    nome: 'Trevo-azedo',
    categoria: 'PANC',
    clima: 'Ameno (15°C a 24°C). Prefere meia-sombra.',
    solo: 'Fértil, rico em matéria orgânica, leve e bem drenado. pH: 5.5 a 6.8.',
    variedades: 'Oxalis corniculata / Oxalis acetosella.',
    meses: 'Ano todo.',
    agua: 'Moderada. Aprecia solo levemente úmido.',
    diasColheita: 40,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '10 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Apenas nivelar a superfície.' },
      { titulo: 'Início da colheita', valor: '30 a 45 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Escolher vaso ou canteiro sombreado.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Plantio de bulbos/sementes', detalhe: 'Plantar os pequenos bulbos a 2 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas delicadas', detalhe: 'Umidificar a terra sem encharcar.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Controle de expansão', detalhe: 'Cultivar em vasos para evitar invasão de outros canteiros.', ferramentas: ['Vaso'] },
      { id: 5, titulo: 'Adubação leve', detalhe: 'Húmus de minhoca a cada 2 meses.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Manejo de luz', detalhe: 'Proteger do sol direto forte das 12h.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Acompanhamento', detalhe: 'Aguardar a formação densa das folhas trifoliadas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as folhas com cabinhos finos para saladas.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'salsa-parrilha-brotos',
    nome: 'Salsa-parrilha (brotos)',
    categoria: 'PANC / Trepadeiras',
    clima: 'Ameno a quente (18°C a 28°C). Natural de matas e capoeiras.',
    solo: 'Fértil, profundo, rico em húmus e bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Smilax aspera / Smilax brasiliense.',
    meses: 'Primavera e Verão.',
    agua: 'Moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar área ao redor da cova.' },
      { titulo: 'Início da colheita', valor: '90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da cova', detalhe: 'Cavar próximo a cerca ou suporte.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio por rizomas', detalhe: 'Enterrar pedaços de rizomas a 5 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega inicial', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução inicial', detalhe: 'Direcionar as primeiras guias para o suporte.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação orgânica', detalhe: 'Cobrir o solo com matéria orgânica curtida.', ferramentas: ['Pá'] },
      { id: 6, titulo: 'Manejo rústico', detalhe: 'Planta de baixíssima exigência após enraizada.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Estímulo de brotação', detalhe: 'Podar hastes velhas para forçar o surgimento de novos brotos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita dos brotos', detalhe: 'Colher os brotos jovens e tenros (parecidos com aspargos) antes de endurecerem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'sene-folhas',
    nome: 'Sene (folhas)',
    categoria: 'PANC / Medicinais',
    clima: 'Quente e árido (22°C a 35°C). Muito resistente ao calor e seca.',
    solo: 'Arenoso, bem drenado e de fertilidade baixa a média. pH: 6.0 a 7.5.',
    variedades: 'Senna alexandrina / Cassia senna.',
    meses: 'Primavera e Verão.',
    agua: 'Baixa. Evitar excesso de umidade.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'Dispensável.' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local', detalhe: 'Escolher local de sol pleno com boa drenagem.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a 1 cm de profundidade (espaçamento 40cm x 40cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de emergência', detalhe: 'Regar só até a germinação.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar apenas as mudas mais vigorosas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manejo seco', detalhe: 'Irrigar somente durante longos períodos sem chuva.', ferramentas: ['Nenhuma'] },
      { id: 6, titulo: 'Capina de apoio', detalhe: 'Manter a base da planta limpa.', ferramentas: ['Enxada'] },
      { id: 7, titulo: 'Poda de ramificação', detalhe: 'Podar pontas para estimular mais folhas.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os folíolos verdes bem desenvolvidos.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'chuchu-brotos-cambuquira',
    nome: 'Chuchu (brotos/cambuquira)',
    categoria: 'Hortaliças / Foliáceas / PANC',
    clima: 'Ameno a quente (18°C a 28°C). Trepadeira vigorosa.',
    solo: 'Fértil, rico em matéria orgânica, leve e úmido. pH: 5.5 a 6.8.',
    variedades: 'Sechium edule (Brotação jovem).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Alta e frequente.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cova fofa para enraizamento rápido.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Estruturação', detalhe: 'Montar latada/ramada reforçada.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Plantio do fruto brotado', detalhe: 'Deitar o fruto brotado na cova cobrindo pela metade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega abundante', detalhe: 'Manter a cova constantemente úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução', detalhe: 'Encaminhar as guias para a estrutura.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação de topo', detalhe: 'Aplicar esterco e irrigar semanalmente.', ferramentas: ['Pá', 'Regador'] },
      { id: 6, titulo: 'Estímulo de brotação', detalhe: 'Quanto mais se colhe os brotos, mais a planta emite guias novas.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Proteção de queimadas', detalhe: 'Evitar aplicar produtos químicos fortes na folhagem.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita da cambuquira', detalhe: 'Quebrar as pontas tenras das ramas com as folhas jovens e gavinhas.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'abobora-brotos-cambuquira',
    nome: 'Abóbora (brotos/cambuquira)',
    categoria: 'Hortaliças / Foliáceas / PANC',
    clima: 'Quente (20°C a 30°C). Sensível a geadas.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e solto. pH: 6.0 a 6.8.',
    variedades: 'Cucurbita moschata / Cucurbita maxima.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação da cova.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de covas', detalhe: 'Covas de 30x30 cm com adubação abundante.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar 3 sementes por cova a 3 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas frequentes', detalhe: 'Irrigar todos os dias até a emergência.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar 2 plantas fortes por cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação rica em nitrogênio', detalhe: 'Adubar com esterco para incentivar crescimento foliar.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Manejo das ramas', detalhe: 'Espalhar as ramas pelo solo.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Limpeza de fiapos', detalhe: 'Retirar folhas velhas da base.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita da cambuquira', detalhe: 'Quebrar as pontas tenras das ramas (15 a 20 cm) com botões e flores macias.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'chuchu-do-reino',
    nome: 'Chuchu-do-reino',
    categoria: 'Hortaliças',
    clima: 'Quente e úmido (20°C a 30°C). Trepadeira vigorosa e rústica.',
    solo: 'Profundo, fértil, rico em matéria orgânica e drenado. pH: 5.5 a 6.8.',
    variedades: 'Sechium edule (Variedade de casca dura e grande).',
    meses: 'Setembro a Janeiro.',
    agua: 'Alta e constante.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cova profunda e bem afofada.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Montagem do caramanchão', detalhe: 'Construir estrutura alta e resistente.', ferramentas: ['Bambu', 'Estatas'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Adubar intensamente a cova.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Plantio do frutos germinado', detalhe: 'Colocar o chuchu grande parcialmente enterrado.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Irrigação diária', detalhe: 'Manter a umidade constante.', ferramentas: ['Regador / Mangueira'] },
      { id: 5, titulo: 'Tutoria das guias', detalhe: 'Encaminhar os ramos principais para o teto do suporte.', ferramentas: ['Fitilho'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar esterco e cinzas de madeira quinzenalmente.', ferramentas: ['Pá'] },
      { id: 7, titulo: 'Desfolha leve', detalhe: 'Remover folhas amareladas inferiores.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Cortar os frutos grandes e firmes antes que fiquem muito fibrosos.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'gila',
    nome: 'Gila',
    categoria: 'Hortaliças / Abóboras',
    clima: 'Ameno a frio (12°C a 22°C). Muito cultivada no sul do Brasil e regiões de altitude.',
    solo: 'Fértil, rico em matéria orgânica, leve e drenado. pH: 6.0 a 6.8.',
    variedades: 'Cucurbita ficifolia (Abóbora-gila / Chila).',
    meses: 'Outubro a Janeiro.',
    agua: 'Moderada a alta.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar área ampla da cova.' },
      { titulo: 'Início da colheita', valor: '100 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo das covas', detalhe: 'Espaçamento amplo (3m x 3m) no canteiro.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar 3 sementes a 3 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas de germinação', detalhe: 'Manter o solo úmido.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar apenas 2 mudas por cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Condução rasteira', detalhe: 'Direcionar as ramas longas na área.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de frutificação', detalhe: 'Adubar com adubo rico em potássio.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Proteção de frutos', detalhe: 'Colocar palha embaixo dos frutos para não apodrecerem no solo.', ferramentas: ['Palha seca'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher verde como legume ou madura (com casca dura) para fazer o tradicional doce de gila.', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'abobora-serpente',
    nome: 'Abóbora-serpente',
    categoria: 'Hortaliças / PANC',
    clima: 'Quente e úmido (22°C a 34°C). Sensível ao frio.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e leve. pH: 6.0 a 7.0.',
    variedades: 'Trichosanthes cucumerina (Snake gourd).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo solto da cova.' },
      { titulo: 'Início da colheita', valor: '65 a 80 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Construção da treliça alta', detalhe: 'Montar estrutura alta para que os frutos pendurem retos.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Covar ao longo da treliça.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas constantes', detalhe: 'Manter a umidade constante no solo.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Guiar as ramas', detalhe: 'Fixar os ramos na estrutura vertical.', ferramentas: ['Fitilho'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar composto orgânico quinzenalmente.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Truque da pedra', detalhe: 'Amarrar uma pedrinha leve na ponta do fruto jovem para forçá-lo a crescer ereto.', ferramentas: ['Barbante', 'Pedra'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos compridos e finos ainda verdes e tenros.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pimento-padron',
    nome: 'Pimento-padrón',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente e ameno (18°C a 28°C). Sol pleno.',
    solo: 'Fértil, bem drenado, leve e rico em composto orgânico. pH: 6.0 a 6.8.',
    variedades: 'Capsicum annuum var. Padrón.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada. Regas regulares evitam estresse hídrico excessivo.',
    diasColheita: 70,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo levemente afofado.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Formação de mudas', detalhe: 'Germinar em sapatilhas e transplantar com 10 cm.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Misturar esterco e adubo fosfatado no canteiro.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Espaçamento de 50cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de manutenção', detalhe: 'Regar periodicamente sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoramento simples', detalhe: 'Apoiar o caule com estaca fina.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio no início do florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Inspeção sanitária', detalhe: 'Monitorar pulgões e mosca-branca.', ferramentas: ['Borrifador'] },
      { id: 8, titulo: 'Colheita precoce', detalhe: 'Colher os pimentões ainda pequenos (3 a 5 cm) e verdes para manter o sabor característico.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'tomatillo',
    nome: 'Tomatillo (Tomate-verde-mexicano)',
    categoria: 'Hortaliças',
    clima: 'Quente (20°C a 30°C). Sensível a geadas.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e leve. pH: 6.0 a 7.0.',
    variedades: 'Physalis philadelphica (Tomatillo verde / roxo).',
    meses: 'Augusto a Fevereiro.',
    agua: 'Moderada.',
    diasColheita: 75,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação média do canteiro.' },
      { titulo: 'Início da colheita', valor: '70 a 85 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura em mudas', detalhe: 'Plantar ao menos duas mudas próximas (necessita de polinização cruzada).', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo das covas', detalhe: 'Adubar as covas no canteiro (60cm x 50cm).', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Fixar as mudas e regar bem.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Amarrar os ramos em estacas de bambu.', ferramentas: ['Bambu', 'Fitilho'] },
      { id: 5, titulo: 'Irrigação', detalhe: 'Regar regular sem molhar excessivamente as folhas.', ferramentas: ['Regador'] },
      { id: 6, titulo: 'Adubação de flor', detalhe: 'Adubar com potássio na floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Inspecionar a casca (Cálices)', detalhe: 'Observar o fruto preenchendo a casca folhosa externa.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher quando o fruto verde rasgar a casca seca externa.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'cucamelon',
    nome: 'Cucamelon (Melancia-ratinho)',
    categoria: 'Hortaliças / Trepadeiras / PANC',
    clima: 'Quente (20°C a 32°C). Muito produtivo em sol pleno.',
    solo: 'Leve, fértil, bem drenado e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Melothria scabra.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a frequente.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (25g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo delicado da camada superior.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Montagem do suporte', detalhe: 'Instalar rede ou treliça fina de apoio.', ferramentas: ['Rede de nylon', 'Bambu'] },
      { id: 2, titulo: 'Semeadura/Transplante', detalhe: 'Plantar sementes a 1 cm de profundidade junto à treliça.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Manter a umidade constante na fase inicial.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Condução das fiais', detalhe: 'Encaminhar as finas guias para a rede.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Mulching', detalhe: 'Cobertura morta no pé da planta.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação fluida', detalhe: 'Aplicar adubo orgânico líquido a cada 15 dias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Manejo', detalhe: 'Acompanhar a grande quantidade de pequenos frutos.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as mini-melancias do tamanho de uma uva quando estiverem firmes.', ferramentas: ['Mão / Tesoura de poda'] }
    ]
  },
  {
    id: 'lote-brotos-de-lotus',
    nome: 'Lote (Brotos de lótus)',
    categoria: 'Hortaliças Aquáticas / Raízes',
    clima: 'Quente e tropical (22°C a 32°C). Necessita de água estagnada e ensolarada.',
    solo: 'Lama rica, argilosa, fértil e pesada no fundo de tanques/vasos selados. pH: 6.0 a 7.5.',
    variedades: 'Nelumbo nucifera.',
    meses: 'Setembro a Dezembro.',
    agua: 'Aquática contínua (5 a 30 cm de lâmina de água sobre a lama).',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm de lama em recipiente aquático.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido misturado à lama no fundo.' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 em pastilhas enterradas na lama.' },
      { titulo: 'Afofar a terra', valor: 'Mistura homogênea de lama e adubo.' },
      { titulo: 'Início da colheita', valor: '4 a 6 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do tanque/vaso selado', detalhe: 'Preencher fundo de vaso sem furos com 20 cm de lama fértil.', ferramentas: ['Balde / Vaso aquático', 'Pá'] },
      { id: 2, titulo: 'Plantio do rizoma', detalhe: 'Deitar o rizoma na lama com o gema voltado para cima e fixar levemente.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Adição de água', detalhe: 'Cobrir com 10 cm de água limpa sem desmanchar a lama.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Exposição solar', detalhe: 'Manter em local com no mínimo 6 horas de sol direto.', ferramentas: ['Nenhuma'] },
      { id: 5, titulo: 'Reposição hídrica', detalhe: 'Completar o nível de água frequentemente.', ferramentas: ['Mangueira'] },
      { id: 6, titulo: 'Adubação aquática', detalhe: 'Inserir pastilhas de adubo lento afundadas na lama mensalmente.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Limpeza de folhas secas', detalhe: 'Cortar folhas velhas acima do nível da água.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita dos brotos/rizomas', detalhe: 'Drenar a água e esvaziar a lama para extrair os brotos de rizoma crocantes em rodelas.', ferramentas: ['Mão / Pá'] }
    ]
  },
  {
    id: 'flor-de-abobora',
    nome: 'Flor de Abóbora',
    categoria: 'Hortaliças / Flores Comestíveis',
    clima: 'Quente (20°C a 30°C). Sol abundante.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Cucurbita pepo / Cucurbita moschata (Flores macho).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada.',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo solto da cova.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo das covas', detalhe: 'Covas bem adubadas no canteiro.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar 3 sementes a 3 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega regular', detalhe: 'Regar periodicamente para desenvolvimento rápido.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter 2 plantas por cova.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Identificação de flores macho', detalhe: 'Diferenciar flores macho (haste fina) das fêmeas (base com mini-fruto).', ferramentas: ['Nenhuma'] },
      { id: 6, titulo: 'Adubação orgânica', detalhe: 'Aplicar húmus no início da floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manutenção', detalhe: 'Deixar algumas flores macho para polinização das fêmeas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita matinal', detalhe: 'Colher as flores macho bem cedo pela manhã, quando abertas, cortando com o cabinho.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'flor-de-ipe',
    nome: 'Flor de Ipê',
    categoria: 'Árvores Nativas / Flores Comestíveis / PANC',
    clima: 'Adaptado a variados climas tropicais e subtropicais (15°C a 30°C).',
    solo: 'Profundo, bem drenado, de fertilidade média a alta. pH: 5.5 a 6.8.',
    variedades: 'Handroanthus chrysotrichus (Amarelo) / Handroanthus impetiginosus (Roxo).',
    meses: 'Outono e Primavera.',
    agua: 'Baixa a moderada após adulta.',
    diasColheita: 1095,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '50 cm.' },
      { titulo: 'Adubação Orgânica', valor: '5 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar cova ampla.' },
      { titulo: 'Início da colheita', valor: '3 a 4 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Abertura de cova', detalhe: 'Cova ampla em local ensolarado.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio da muda', detalhe: 'Acomodar a muda e firmar o solo.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas de enraizamento', detalhe: 'Regar 2 vezes por semana nos primeiros meses.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Tutoramento', detalhe: 'Manter a muda reta com estaca de apoio.', ferramentas: ['Estaca', 'Barbante'] },
      { id: 5, titulo: 'Coroamento', detalhe: 'Manter o solo limpo ao redor do tronco.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação anual', detalhe: 'Adubar antes do período chuvoso.', ferramentas: ['Pá'] },
      { id: 7, titulo: 'Florescimento', detalhe: 'Observar a intensa florada caducifólia na época da florada.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita fresca', detalhe: 'Coletar as flores recém-caídas no chão ou colher delicadamente da árvore para saladas e refogados.', ferramentas: ['Mão / Cesta'] }
    ]
  },
  {
    id: 'pimenta-jalapeno-roxa',
    nome: 'Pimenta-jalapeño-roxa',
    categoria: 'Hortaliças / Condimentos',
    clima: 'Quente (20°C a 30°C). Sol direto abundante.',
    solo: 'Fértil, rico em matéria orgânica, leve e drenado. pH: 6.0 a 6.8.',
    variedades: 'Purple Jalapeño.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Solo solto para boas raízes.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Semeadura em mudas', detalhe: 'Germinar sementes em sapatilhas.', ferramentas: ['Bandeja de germinação'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Misturar matéria orgânica ao canteiro.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Transplante', detalhe: 'Plantar mudas no espaçamento de 50cm x 40cm.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas periódicas', detalhe: 'Regar o solo sem encharcar.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoramento', detalhe: 'Colocar estacas de sustentação se necessário.', ferramentas: ['Bambu', 'Barbante'] },
      { id: 6, titulo: 'Adubação de floração', detalhe: 'Adubar com potássio quando surgirem flores roxas.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Acompanhamento da cor', detalhe: 'Acompanhar a transição de verde para roxo escuro brilhante.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos quando atingirem a coloração roxa intensa e pele firme.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'quiabo-roxo',
    nome: 'Quiabo-roxo',
    categoria: 'Hortaliças',
    clima: 'Quente (22°C a 35°C). Muito exijente em calor e luz.',
    solo: 'Fértil, leve, rico em matéria orgânica e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Abelmoschus esculentus (Red Burgundy / Roxo).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação da cova.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Quebra de dormência', detalhe: 'Deixar sementes de molho em água morna por 12h.', ferramentas: ['Recipiente com água'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Adubar com esterco e fósforo (espaçamento 80cm x 40cm).', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semeadura direta', detalhe: 'Plantar 2 sementes por cova a 2 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas frequentes', detalhe: 'Irrigar regular até o crescimento do caule avermelhado.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Deixar a planta mais forte por cova.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com NPK 10-10-10 aos 30 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Desfolha inferior', detalhe: 'Retirar folhas abaixo dos frutos colhidos.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita frequente', detalhe: 'Colher os quiabos púrpuras ainda pequenos (8 a 10 cm) e tenros.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'maxixe-do-reino',
    nome: 'Maxixe-do-reino',
    categoria: 'Hortaliças / PANC',
    clima: 'Quente e úmido (20°C a 30°C). Trepadeira vigorosa.',
    solo: 'Fértil, leve, rico em composto e bem drenado. pH: 5.8 a 6.8.',
    variedades: 'Cyclanthera pedata (Variedade lisa / Caigua).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 75,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar cova para enraizamento rápido.' },
      { titulo: 'Início da colheita', valor: '70 a 85 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de treliça', detalhe: 'Montar estrutura de apoio para subir as guias.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Covar junto ao suporte.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar de 2 a 3 sementes por cova.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de apoio', detalhe: 'Manter a umidade constante no solo.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Encaminhamento das guias', detalhe: 'Amarrar as primeiras pontas na treliça.', ferramentas: ['Fitilho'] },
      { id: 6, titulo: 'Adubação orgânica', detalhe: 'Adubar com composto no início do florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Limpeza de base', detalhe: 'Retirar folhas secas da parte inferior.', ferramentas: ['Tesoura de poda'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos verdes, lisos e sem espinhos antes das sementes escurecerem.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'pepino-armenio',
    nome: 'Pepino-armênio',
    categoria: 'Hortaliças',
    clima: 'Quente (22°C a 34°C). Tolera melhor o calor do que o pepino comum.',
    solo: 'Fértil, bem drenado, leve e rico em matéria orgânica. pH: 6.0 a 7.2.',
    variedades: 'Cucumis melo var. flexuosus (Pepino-serpente / Armênio).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada a alta.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo solto e fofo.' },
      { titulo: 'Início da colheita', valor: '55 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de suporte vertical', detalhe: 'Montar rede vertical para manter os frutos eretos.', ferramentas: ['Bambu', 'Rede'] },
      { id: 2, titulo: 'Preparo da cova', detalhe: 'Misturar esterco e adubo fosfatado.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas frequentes', detalhe: 'Manter irrigação regular para evitar amargor.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Tutoramento das guias', detalhe: 'Trançar ramos na rede.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio no pico de floração.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Manejo sanitário', detalhe: 'Monitorar oídio nas folhas.', ferramentas: ['Borrifador com leite diluído'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os frutos compridos, estriados e verdes ainda firmes e crocantes.', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'oca',
    nome: 'Oca',
    categoria: 'Hortaliças / Raízes Andinas',
    clima: 'Frio a ameno (10°C a 20°C). Sensível a calor extremo e secas.',
    solo: 'Leve, franco-arenoso, rico em matéria orgânica e solto. pH: 5.5 a 6.5.',
    variedades: 'Oxalis tuberosa.',
    meses: 'Março a Maio.',
    agua: 'Moderada. Solo sempre levemente úmido.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Afofar profundamente o canteiro.' },
      { titulo: 'Início da colheita', valor: '7 a 8 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo dos camalhões', detalhe: 'Formar camalhões fofos no solo.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio de tubérculos', detalhe: 'Enterrar os pequenos tubérculos a 6 cm de profundidade (30 cm entre plantas).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas de manutenção', detalhe: 'Regar regularmente na fase de crescimento.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Amontoa', detalhe: 'Chegar terra aos caules conforme a planta cresce para estimular tubérculos.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Aplicar adubo rico em potássio na metade do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Capina manual', detalhe: 'Manter a área livre de ervas invasoras.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Aguardar fenecimento', detalhe: 'Aguardar a folhagem secar naturalmente.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar delicadamente os tubérculos coloridos.', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'olluco',
    nome: 'Olluco',
    categoria: 'Hortaliças / Raízes Andinas',
    clima: 'Frio a ameno (10°C a 18°C). Prefere regiões de altitude sem calor intenso.',
    solo: 'Fértil, rico em húmus, solto e bem drenado. pH: 5.5 a 6.8.',
    variedades: 'Ullucus tuberosus.',
    meses: 'Março a Maio.',
    agua: 'Moderada a alta.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar bem o leito de plantio.' },
      { titulo: 'Início da colheita', valor: '7 a 8 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Montar leiras elevadas no canteiro.', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Plantio de tubérculos-semente', detalhe: 'Plantar a 5 cm de profundidade (espaçamento 40cm x 20cm).', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega constante', detalhe: 'Manter o solo levemente úmido.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Amontoa', detalhe: 'Cobrir a base das hastes com terra fofa aos 60 e 120 dias.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Adubação potássica', detalhe: 'Adubar com cinzas ou adubo potássico.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Controle manual', detalhe: 'Remover plantas daninhas ao redor.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Maturação', detalhe: 'Esperar a parte aérea secar.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Escavar o canteiro e colher os tubérculos brilhantes (amarelos/rosados).', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'mashua',
    nome: 'Mashua',
    categoria: 'Hortaliças / Raízes Andinas / PANC',
    clima: 'Frio a ameno (8°C a 18°C). Muito resistente ao frio e pragas.',
    solo: 'Pouco exigente, mas prefere solos fofos e bem drenados. pH: 5.5 a 7.0.',
    variedades: 'Tropaeolum tuberosum.',
    meses: 'Março a Maio.',
    agua: 'Moderada.',
    diasColheita: 210,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo solto da camada de tubérculos.' },
      { titulo: 'Início da colheita', valor: '7 a 8 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo das leiras', detalhe: 'Elevar leiras fofas no canteiro.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Plantio', detalhe: 'Plantar tubérculos inteiros a 6 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Rega inicial', detalhe: 'Regar até o aparecimento das brotações.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Tutoramento leve', detalhe: 'Apoiar ramos rasteiros/trepadores se necessário.', ferramentas: ['Estacas de madeira'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Cobrir caules com terra durante a estação de crescimento.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Resistência a pragas', detalhe: 'Possui repelentes naturais contra insetos.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Finalização do ciclo', detalhe: 'Aguardar a secagem da ramagem.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Extrair com cuidado os tubérculos cônicos do solo.', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'cenoura-roxa',
    nome: 'Cenoura-roxa',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno a frio (10°C a 22°C). Sol direto.',
    solo: 'Arenoso, profundo, solto, livre de pedras e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Daucus carota (Purple Haze, Cosmic Purple).',
    meses: 'Março a Julho.',
    agua: 'Moderada e constante.',
    diasColheita: 85,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem moído por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação profunda e destoramento rigoroso.' },
      { titulo: 'Início da colheita', valor: '80 a 95 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo minucioso', detalhe: 'Cavar a 30 cm retirando todas as pedras e torrões.', ferramentas: ['Enxadão', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura em linhas', detalhe: 'Semear a 1 cm de profundidade (linhas a cada 20 cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega com crivo fino', detalhe: 'Manter umidade sem arrastar sementes leves.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Primeiro desbaste', detalhe: 'Deixar 5 cm entre mudas aos 20 dias.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Segundo desbaste', detalhe: 'Deixar 8 a 10 cm entre plantas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação potássica', detalhe: 'Adubar com cinza ou potássio no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Cobrir ombros da raiz', detalhe: 'Adicionar terra sobre o topo das raízes para não queimarem ao sol.', ferramentas: ['Mão'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar delicadamente pela rama quando os ombros estiverem largos.', ferramentas: ['Mão / Garfo de jardim'] }
    ]
  },
  {
    id: 'cenoura-branca',
    nome: 'Cenoura-branca',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno a frio (10°C a 22°C).',
    solo: 'Arenoso, leve, fofo, sem pedras e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Daucus carota (White Satin, Lunar White).',
    meses: 'Março a Julho.',
    agua: 'Moderada.',
    diasColheita: 80,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Solo perfeitamente destorrado.' },
      { titulo: 'Início da colheita', valor: '75 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Peneiramento da terra', detalhe: 'Afofar profundamente o canteiro.', ferramentas: ['Enxada', 'Ancinho'] },
      { id: 2, titulo: 'Semeadura rasa', detalhe: 'Semear a 0,5 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Umidificar a camada superficial diariamente.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste rigoroso', detalhe: 'Ajustar o espaço para 8 cm entre plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina manual', detalhe: 'Retirar ervas daninhas delicadamente.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio aos 40 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Acompanhamento', detalhe: 'Observar o desenvolvimento da raiz.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as cenouras brancas e adocicadas.', ferramentas: ['Mão / Garfo'] }
    ]
  },
  {
    id: 'cenoura-amarela',
    nome: 'Cenoura-amarela',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno a frio (12°C a 22°C).',
    solo: 'Arenoso, profundo, solto e bem drenado. pH: 6.0 a 6.8.',
    variedades: 'Daucus carota (Solar Yellow, Jaune du Doubs).',
    meses: 'Março a Julho.',
    agua: 'Moderada.',
    diasColheita: 85,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto finamente peneirado por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Solo fofo e profundo.' },
      { titulo: 'Início da colheita', valor: '80 a 90 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo profundo do leito', detalhe: 'Remover qualquer obstáculo físico no solo.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear em sulcos rasos com 20 cm de distância.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de germinação', detalhe: 'Manter a terra umedecida por 10 a 14 dias.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Efetuar o raleio deixando 8 cm entre mudas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manutenção de canteiro', detalhe: 'Manter o solo limpo e sem ervas concorrentes.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Proteção solar da raiz', detalhe: 'Cobrir o topo que sobressair da terra.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Adubação fosfatada/potássica', detalhe: 'Reforçar na metade do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Puxar pelas ramas firmemente e extrair as raízes amarelas.', ferramentas: ['Mão / Garfo'] }
    ]
  },
  {
    id: 'nabo-da-persia',
    nome: 'Nabo-da-pérsia',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno a frio (10°C a 20°C). Desenvolve-se rapidamente.',
    solo: 'Fértil, leve, rico em matéria orgânica e drenado. pH: 6.0 a 7.0.',
    variedades: 'Brassica rapa var. rapa (Nabo branco suave).',
    meses: 'Março a Agosto.',
    agua: 'Moderada a frequente.',
    diasColheita: 45,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Afofar os primeiros 20 cm do solo.' },
      { titulo: 'Início da colheita', valor: '40 a 50 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Soltar a terra e acertar o nível.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura em linha', detalhe: 'Semear a 1 cm de profundidade (linhas a cada 20 cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação diária', detalhe: 'Manter o solo sempre levemente úmido.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar plantas espaçadas em 10 a 12 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina leve', detalhe: 'Retirar ervas daninhas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação fluida', detalhe: 'Adubar com húmus líquido aos 20 dias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Ponto suave', detalhe: 'Evitar deixar passar do ponto para não ficar ardido ou fibroso.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar os nabos pequenos e redondos de sabor suave.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'pastinaca-chirivia',
    nome: 'Pastinaca (Chirivia)',
    categoria: 'Hortaliças / Raízes',
    clima: 'Frio a ameno (8°C a 18°C). O frio melhora o sabor adocicado da raiz.',
    solo: 'Profundo, arenoso, leve, sem pedras e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Pastinaca sativa.',
    meses: 'Março a Junho.',
    agua: 'Moderada.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (35g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação profunda obrigatória.' },
      { titulo: 'Início da colheita', valor: '110 a 130 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo profundo do solo', detalhe: 'Descompactar até 35 cm eliminando qualquer obstáculo.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Semear a 1,5 cm de profundidade (sementes demoram a germinar).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega paciênte', detalhe: 'Manter a umidade por até 3 semanas até germinar.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar 12 cm entre mudas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina constante', detalhe: 'Manter canteiros limpos.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Exposição ao frio', detalhe: 'Deixar tomar o frio do outono/inverno para acentuar o açúcar.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Soltar a terra ao redor com garfo e extrair as longas raízes brancas.', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'salsifi',
    nome: 'Salsifi',
    categoria: 'Hortaliças / Raízes',
    clima: 'Frio a ameno (10°C a 20°C). Exige ciclo longo e clima fresco.',
    solo: 'Arenoso, profundo, solto e perfeitamente drenado. pH: 6.0 a 7.2.',
    variedades: 'Tragopogon porrifolius (Salsifi-branco / Planta-ostra).',
    meses: 'Março a Junho.',
    agua: 'Moderada.',
    diasColheita: 130,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '35 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Soltar a terra em profundidade.' },
      { titulo: 'Início da colheita', valor: '120 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Afofar profundamente o canteiro.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Plantar sementes a 2 cm de profundidade (linhas a 25 cm).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega constante', detalhe: 'Regar suavemente até o surgimento das mudas.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Espaçar plantas em 10 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manutenção', detalhe: 'Manter livre de ervas invasoras.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação leve', detalhe: 'Aplicar cinzas ou adubo potássico aos 60 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Cuidado no manejo', detalhe: 'Não quebrar as raízes compridas ao mexer no solo.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Desenterrar cuidadosamente as raízes finas e compridas.', ferramentas: ['Garfo de jardim'] }
    ]
  },
  {
    id: 'cebola-rocamat',
    nome: 'Cebola-rocamat',
    categoria: 'Hortaliças / Bulbos',
    clima: 'Ameno a frio (12°C a 22°C). Rústica.',
    solo: 'Franco-arenoso, fértil e muito bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Allium cepa (Rocamat / Variedade rústica para conservas).',
    meses: 'Abril a Julho.',
    agua: 'Moderada.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro leve e nivelado.' },
      { titulo: 'Início da colheita', valor: '100 a 120 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro', detalhe: 'Destorrar e nivelar a superfície.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Plantio por bulbetes/semeadura', detalhe: 'Enterrar pequenos bulbos a 2 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação inicial', detalhe: 'Regar sem encharcar.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Capina de apoio', detalhe: 'Manter o solo limpo.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio na fase de bulbação.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Estiagem final', detalhe: 'Cessar a rega quando as ramas tombarem.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Cura ao sol', detalhe: 'Deixar secar no canteiro por alguns dias.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar os bulbos rústicos firmes ideais para conserva.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cebola-galesa',
    nome: 'Cebola-galesa',
    categoria: 'Hortaliças / Bulbos / Condimentos',
    clima: 'Ameno a frio (12°C a 22°C). Muito resistente ao frio.',
    solo: 'Fértil, leve, rico em matéria orgânica e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Allium fistulosum (Welsh onion).',
    meses: 'Ano todo.',
    agua: 'Moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 10-10-10 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples do canteiro.' },
      { titulo: 'Início da colheita', valor: '60 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da terra', detalhe: 'Desfazer torrões e adubar.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura/Divisão', detalhe: 'Semear em linhas ou plantar touceiras.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de manutenção', detalhe: 'Manter a terra levemente umedecida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Amontoa suave', detalhe: 'Amontoar terra na base para esbranquiçar o talo.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Desbaste', detalhe: 'Espaçar as hastes em 15 cm.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Adubação foliar', detalhe: 'Adubar com adubo orgânico líquido a cada 20 dias.', ferramentas: ['Regador'] },
      { id: 7, titulo: 'Divisão de touceiras', detalhe: 'Separar novas touceiras que se formam na base.', ferramentas: ['Pá de jardim'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a planta inteira com pseudocaule branco ou cortar as folhas.', ferramentas: ['Tesoura de poda / Faca'] }
    ]
  },
  {
    id: 'alho-negro',
    nome: 'Alho-negro (Alho maturado)',
    categoria: 'Hortaliças / Processados',
    clima: 'Processo de maturação (requer ambiente controlado de 60°C a 70°C com umidade alta por semanas).',
    solo: 'Não se aplica diretamente (cultivo inicial é do alho comum Allium sativum). pH: 6.0 a 7.0.',
    variedades: 'Allium sativum (Alho Nobre / Roxo).',
    meses: 'Abril a Junho (Plantio do alho).',
    agua: 'Moderada (fase do alho).',
    diasColheita: 150,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm (para plantio da cabeça de alho).' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de esterco por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Canteiro leve para expansão da cabeça.' },
      { titulo: 'Início da colheita', valor: '120 a 150 dias para o alho fresco + 30 dias de maturação.' }
    ],
    passos: [
      { id: 1, titulo: 'Cultivo do alho de qualidade', detalhe: 'Plantar dentes de alho graúdos em canteiro bem drenado.', ferramentas: ['Pá de jardim'] },
      { id: 2, titulo: 'Colheita e cura do alho fresco', detalhe: 'Arrancar quando a folhagem secar e curar ao sol.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Seleção das cabeças', detalhe: 'Escolher cabeças inteiras, sem danos ou fungos.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Limpeza a seco', detalhe: 'Limpar a terra com escova sem molhar o alho.', ferramentas: ['Escova macia'] },
      { id: 5, titulo: 'Colocação no fermentador/panela elétrica', detalhe: 'Acomodar o alho em equipamento de fermentação com controle de umidade.', ferramentas: ['Panela de alho negro'] },
      { id: 6, titulo: 'Maturação lenta', detalhe: 'Manter sob temperatura constante de 60-70°C por 15 a 30 dias.', ferramentas: ['Equipamento elétrico'] },
      { id: 7, titulo: 'Descanso e cura', detalhe: 'Deixar o alho negro descansar em local arejado por 2 semanas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Finalização', detalhe: 'Obter o legume maturado com dentes pretos, macios e adocicados.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'ginseng-raiz',
    nome: 'Ginseng (raiz)',
    categoria: 'Medicinais / Raízes',
    clima: 'Frio a ameno (10°C a 20°C). Exige ambiente sombreado (70% de sombra).',
    solo: 'Fértil, leve, rico em húmus de floresta, muito bem drenado. pH: 5.5 a 6.5.',
    variedades: 'Panax ginseng (Ginseng asiático) / Pfaffia paniculata (Ginseng-brasileiro).',
    meses: 'Outono e Primavera.',
    agua: 'Moderada. Sensível a encharcamento.',
    diasColheita: 1095,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de húmus de minhoca e terra de folhas por m².' },
      { titulo: 'Adubação Química', valor: 'Desnecessária ou mínima.' },
      { titulo: 'Afofar a terra', valor: 'Solo extremamente solto e com folhada.' },
      { titulo: 'Início da colheita', valor: '3 a 5 anos.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do local sombreado', detalhe: 'Montar estrutura de sombrite 70% ou sob copa de árvores.', ferramentas: ['Sombrite'] },
      { id: 2, titulo: 'Mistura do solo', detalhe: 'Incorporar abundante húmus e terra de mata.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Plantio de sementes/mudas', detalhe: 'Plantar sementes estratificadas a 2 cm ou mudas de raiz.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Rega delicada', detalhe: 'Manter a umidade constante parecida com o chão de floresta.', ferramentas: ['Regador crivo fino'] },
      { id: 5, titulo: 'Mulching florestal', detalhe: 'Cobrir com espessa camada de folhas secas.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Proteção contra pragas', detalhe: 'Proteger o canteiro contra fungos de umidade.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Manejo de anos', detalhe: 'Aguardar o desenvolvimento plurianual das raízes.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Escavar delicadamente com as mãos e garfo para extrair a raiz ramificada inteira.', ferramentas: ['Garfo de jardim', 'Mão'] }
    ]
  },
  {
    id: 'taro',
    nome: 'Taro',
    categoria: 'Hortaliças / Tubérculos',
    clima: 'Quente e úmido (22°C a 32°C). Não tolera geadas.',
    solo: 'Fértil, rico em matéria orgânica, pesado ou argiloso, retentor de água. pH: 5.5 a 6.5.',
    variedades: 'Colocasia esculenta (Taro / Inhame-lisboeta).',
    meses: 'Setembro a Novembro.',
    agua: 'Alta. Tolera encharcamento leve.',
    diasColheita: 240,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '30 cm.' },
      { titulo: 'Adubação Orgânica', valor: '4 kg de esterco bem curtido por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (50g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Cova fofa para expansão do cormo principal.' },
      { titulo: 'Início da colheita', valor: '8 a 10 meses.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo da área', detalhe: 'Ecolher local ensolarado com facilidade de irrigação.', ferramentas: ['Enxadão'] },
      { id: 2, titulo: 'Adubação da cova', detalhe: 'Misturar esterco e adubo fosfatado.', ferramentas: ['Pá'] },
      { id: 3, titulo: 'Plantio das cormelas', detalhe: 'Plantar os tubérculos laterais a 8 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Irrigação abundante', detalhe: 'Regar abundantemente mantendo o solo muito úmido.', ferramentas: ['Mangueira / Regador'] },
      { id: 5, titulo: 'Amontoa', detalhe: 'Chegar terra ao redor da planta aos 60 e 120 dias.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação potássica', detalhe: 'Adubar com potássio no meio do ciclo.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Aguardar secagem foliar', detalhe: 'Reduzir regas quando as folhas amarelarem.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar a touceira para recolher os cormos e cormelas suculentos.', ferramentas: ['Enxadão'] }
    ]
  },
  {
    id: 'raiz-de-bardana-gobo',
    nome: 'Raiz de Bardana (Gobo)',
    categoria: 'Hortaliças / Raízes',
    clima: 'Ameno (15°C a 25°C). Adaptável.',
    solo: 'Arenoso, profundo (mínimo 60 cm), leve, fofo e livre de pedras. pH: 6.0 a 7.0.',
    variedades: 'Arctium lappa (Gobo Taki, Watanabe).',
    meses: 'Setembro a Março.',
    agua: 'Moderada.',
    diasColheita: 120,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '60 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (40g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactação extrema para raízes retas e compridas.' },
      { titulo: 'Início da colheita', valor: '100 a 140 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Descompactação profunda', detalhe: 'Cavar valas ou canteiros profundos (60 cm) retirando impedimentos.', ferramentas: ['Enxadão', 'Pá'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a 1,5 cm de profundidade (linhas com 30 cm de distância).', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega constante', detalhe: 'Umidificar para garantir boa emergência.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Deixar plantas a cada 15 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina de apoio', detalhe: 'Manter a área livre de ervas espontâneas.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de cobertura', detalhe: 'Adubar com potássio aos 60 dias.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Acompanhamento', detalhe: 'Aguardar as folhas crescerem bastante.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita profunda', detalhe: 'Escavar uma vala ao lado das plantas para extrair as longas e saborosas raízes sem quebrá-las.', ferramentas: ['Pá', 'Enxadão'] }
    ]
  },
  {
    id: 'feijao-mungo',
    nome: 'Feijão-mungo (Moyashi)',
    categoria: 'Leguminosas / Brotos',
    clima: 'Quente e úmido (20°C a 32°C). Sensível ao frio.',
    solo: 'Fértil, leve, franco-arenoso e bem drenado. pH: 6.0 a 7.0.',
    variedades: 'Vigna radiata (Mungo-verde).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada no solo / Alta em germinação para brotos.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples do canteiro.' },
      { titulo: 'Início da colheita', valor: '5 a 7 dias (para broto Moyashi) ou 60 a 70 dias (para grão).' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo do canteiro/recipiente', detalhe: 'Soltar a terra do canteiro (se cultivo em solo) ou preparar germinador para brotos.', ferramentas: ['Ancinho / Germinador'] },
      { id: 2, titulo: 'Semeadura direta', detalhe: 'Plantar sementes a 2 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação', detalhe: 'Manter solo ou recipientes úmidos.', ferramentas: ['Regador / Borrifador'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter 10 cm entre plantas no solo.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Capina manual', detalhe: 'Limpar mato invasor.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manejo', detalhe: 'Pouca exigência de adubação nitrogenada.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Enchimento de vagens', detalhe: 'Acompanhar amadurecimento.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher os brotos crocantes no escuro ao 5º dia ou apanhar as vagens secas para debulhar os grãos.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'feijao-borboleta',
    nome: 'Feijão-borboleta',
    categoria: 'Leguminosas / PANC',
    clima: 'Quente e tropical (20°C a 32°C). Sensível ao frio rigoroso.',
    solo: 'Leve, bem drenado, fértil e rico em matéria orgânica. pH: 5.5 a 6.8.',
    variedades: 'Clitoria ternatea (Cunhã / Ervilha-borboleta).',
    meses: 'Setembro a Março.',
    agua: 'Moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Afofar levemente a área.' },
      { titulo: 'Início da colheita', valor: '50 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de suporte', detalhe: 'Fixar cerca, treliça ou estacas.', ferramentas: ['Bambu', 'Arame'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas iniciais', detalhe: 'Regar até a germinação e enraizamento.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Guiar as ramas', detalhe: 'Conduzir as finas ramas na estrutura.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação leve', detalhe: 'Aplicar esterco curtido ao redor da base.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Manejo de flores', detalhe: 'Planta produz lindas flores azuis comestíveis.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Inspeção', detalhe: 'Verificar surgimento das vagens jovens.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens bem jovens e tenras para consumir como legume.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'feijao-espada',
    nome: 'Feijão-espada',
    categoria: 'Leguminosas / PANC',
    clima: 'Quente e tropical (20°C a 34°C). Muito resistente e vigoroso.',
    solo: 'Rústico, adaptável a solos pobres desde que bem drenados. pH: 5.0 a 6.8.',
    variedades: 'Canavalia gladiata.',
    meses: 'Setembro a Fevereiro.',
    agua: 'Baixa a moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '25 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo da cova de sustentação.' },
      { titulo: 'Início da colheita', valor: '80 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de suporte reforçado', detalhe: 'Montar estrutura forte para aguentar o peso das vagens grandes.', ferramentas: ['Bambu grosso', 'Arame'] },
      { id: 2, titulo: 'Abertura de covas', detalhe: 'Covar com espaçamento de 1m x 1m.', ferramentas: ['Enxadão'] },
      { id: 3, titulo: 'Semeadura direta', detalhe: 'Plantar sementes grandes a 4 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 4, titulo: 'Regas de germinação', detalhe: 'Regar até a formação da muda.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Condução', detalhe: 'Amarra forte dos ramos principais na estrutura.', ferramentas: ['Fitilho'] },
      { id: 6, titulo: 'Adubação', detalhe: 'Planta rústica que dispensa adubações frequentes.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Acompanhamento do tamanho', detalhe: 'Observar crescimento das vagens em forma de espada.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita precoce obrigatória', detalhe: 'Colher as vagens gigantes fatiadas ainda verdes e tenras (vagens e grãos maduros tornam-se tóxicos/indigestos).', ferramentas: ['Tesoura de poda'] }
    ]
  },
  {
    id: 'feijao-de-lima',
    nome: 'Feijão-de-lima',
    categoria: 'Leguminosas',
    clima: 'Quente (20°C a 30°C). Sensível a geadas e frio prolongado.',
    solo: 'Fértil, bem drenado, franco-arenoso e rico em matéria orgânica. pH: 6.0 a 6.8.',
    variedades: 'Phaseolus lunatus (Feijão-fava / Lima).',
    meses: 'Setembro a Janeiro.',
    agua: 'Moderada.',
    diasColheita: 90,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '3 kg de composto por cova.' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (35g por cova).' },
      { titulo: 'Afofar a terra', valor: 'Preparo leve do solo.' },
      { titulo: 'Início da colheita', valor: '85 a 100 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo e tutoramento', detalhe: 'Montar suporte de bambu se for variedade trepadora.', ferramentas: ['Enxadão', 'Bambu'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes grandes a 3 cm de profundidade.', ferramentas: ['Pá de jardim'] },
      { id: 3, titulo: 'Regas periódicas', detalhe: 'Manter o solo levemente úmido.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução das ramas', detalhe: 'Guiar os ramos nas estacas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação de cobertura', detalhe: 'Aplicar potássio e fósforo no florescimento.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Capina manual', detalhe: 'Limpar mato concorrente.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Maturação', detalhe: 'Inspecionar o estufamento das vagens.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens para debulhar os grãos grandes e achatados ótimos cozidos.', ferramentas: ['Mão / Tesoura'] }
    ]
  },
  {
    id: 'feijao-carioca-verde',
    nome: 'Feijão-carioca-verde',
    categoria: 'Leguminosas',
    clima: 'Ameno a quente (18°C a 28°C). Sensível a geadas.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e solto. pH: 5.5 a 6.5.',
    variedades: 'Phaseolus vulgaris (Carioca tradicional colhido verde).',
    meses: 'Setembro a Fevereiro.',
    agua: 'Moderada.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de esterco bem curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por metro linear).' },
      { titulo: 'Afofar a terra', valor: 'Preparo simples do canteiro.' },
      { titulo: 'Início da colheita', valor: '60 a 70 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo dos sulcos', detalhe: 'Abrir sulcos rasos de 3 cm de profundidade (espaçamento de 40 cm).', ferramentas: ['Enxada'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Depositar 1 semente a cada 8 cm.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Regas de emergência', detalhe: 'Manter a terra umedecida até a germinação.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Amontoa leve', detalhe: 'Adicionar terra junto ao caule.', ferramentas: ['Enxada'] },
      { id: 5, titulo: 'Manejo de invasoras', detalhe: 'Capinar entre as linhas.', ferramentas: ['Enxada'] },
      { id: 6, titulo: 'Adubação de enchimento', detalhe: 'Adubar no início da formação das vagens.', ferramentas: ['Colher de jardim'] },
      { id: 7, titulo: 'Inspeção do ponto verde', detalhe: 'Verificar quando o grão estiver formado dentro da vagem verde.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita precoce', detalhe: 'Colher as vagens verdes e gordinhas antes de começarem a secar.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'ervilha-de-quebrar',
    nome: 'Ervilha-de-quebrar',
    categoria: 'Hortaliças / Leguminosas',
    clima: 'Frio a ameno (10°C a 18°C). Sensível ao calor elevado.',
    solo: 'Fértil, rico em matéria orgânica, bem drenado e leve. pH: 6.0 a 7.0.',
    variedades: 'Pisum sativum var. macrocarpon (Ervilha Torta / Snap Pea).',
    meses: 'Março a Junho.',
    agua: 'Moderada e regular.',
    diasColheita: 65,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '2 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (30g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Afofamento leve do canteiro.' },
      { titulo: 'Início da colheita', valor: '60 a 75 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de treliça/rede', detalhe: 'Montar rede de condução para as gavinhas se agarrarem.', ferramentas: ['Rede de nylon', 'Bambu'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Plantar sementes a 2 cm de profundidade ao longo da rede.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação leve', detalhe: 'Manter a terra levemente úmida.', ferramentas: ['Regador'] },
      { id: 4, titulo: 'Condução inicial', detalhe: 'Ajudar as primeiras gavinhas a subirem na rede.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Adubação de flor', detalhe: 'Adubar com potássio quando surgirem as flores brancas.', ferramentas: ['Colher de jardim'] },
      { id: 6, titulo: 'Capina', detalhe: 'Manter o canteiro limpo.', ferramentas: ['Mão'] },
      { id: 7, titulo: 'Inspeção de textura', detalhe: 'Conferir se a vagem está carnuda e quebradiça.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Colher as vagens inteiras, carnudas e crocantes antes dos grãos ficarem muito grandes.', ferramentas: ['Tesoura de poda / Mão'] }
    ]
  },
  {
    id: 'lentilha-du-puy',
    nome: 'Lentilha-du-puy',
    categoria: 'Leguminosas',
    clima: 'Frio a ameno (10°C a 20°C). Desenvolve-se bem em clima seco no amadurecimento.',
    solo: 'Magro, calcário, bem drenado e leve. pH: 6.5 a 7.5.',
    variedades: 'Lens culinaris puyensis (Lentilha verde francesa).',
    meses: 'Abril a Junho.',
    agua: 'Baixa.',
    diasColheita: 100,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (20g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Nivelar bem o solo do canteiro.' },
      { titulo: 'Início da colheita', valor: '95 a 110 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo fino', detalhe: 'Nivelar bem o solo e remover pedras grandes.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear em linhas rasas a 2 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Rega delicada', detalhe: 'Umidificar para início da germinação.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Espaçar mudas em 5 cm.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Controle de daninhas', detalhe: 'Capinar manualmente com frequência.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Suspensão de regas', detalhe: 'Não irrigar na fase final de secagem.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Secagem', detalhe: 'Aguardar as vagens miúdas dourarem.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita', detalhe: 'Arrancar as plantas secas e debulhar as lentilhas verdes marmorizadas miúdas.', ferramentas: ['Mão'] }
    ]
  }
]

[
  {
    id: 'lentilha-beluga',
    nome: 'Lentilha-preta (Beluga)',
    categoria: 'Leguminosas',
    clima: 'Frio a ameno (12°C a 22°C). Tolerante a secas moderadas no amadurecimento.',
    solo: 'Fértil, leve, bem drenado e de textura média. pH: 6.0 a 7.0.',
    variedades: 'Lens culinaris (Lentilha Beluga / Caviar vegetal).',
    meses: 'Abril a Junho.',
    agua: 'Baixa a Moderada.',
    diasColheita: 110,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '15 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1,5 kg de composto ou esterco curtido por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (25g por m²).' },
      { titulo: 'Afofar a terra', valor: 'Descompactar bem para facilitar o enraizamento.' },
      { titulo: 'Início da colheita', valor: '100 a 115 dias.' }
    ],
    passos: [
      { id: 1, titulo: 'Preparo fino', detalhe: 'Nivelar bem o solo e remover detritos ou torrões.', ferramentas: ['Ancinho'] },
      { id: 2, titulo: 'Semeadura', detalhe: 'Semear a 2 cm de profundidade com espaçamento de 20 cm entre linhas.', ferramentas: ['Mão'] },
      { id: 3, titulo: 'Irrigação inicial', detalhe: 'Umidificar o solo levemente até o aparecimento dos brotos.', ferramentas: ['Regador crivo fino'] },
      { id: 4, titulo: 'Desbaste', detalhe: 'Manter espaçamento de 8 cm a 10 cm entre as plantas.', ferramentas: ['Mão'] },
      { id: 5, titulo: 'Manejo de daninhas', detalhe: 'Manter o canteiro limpo para evitar competição por nutrientes.', ferramentas: ['Mão', 'Enxada pequena'] },
      { id: 6, titulo: 'Redução de regas', detalhe: 'Cessar as regas quando as vagens começarem a amarelar.', ferramentas: ['Nenhuma'] },
      { id: 7, titulo: 'Secagem', detalhe: 'Aguardar as vagens secarem e ficarem castanhas.', ferramentas: ['Nenhuma'] },
      { id: 8, titulo: 'Colheita e Debulha', detalhe: 'Arrancar as plantas secas e extrair os grãos pretos brilhantes.', ferramentas: ['Mão'] }
    ]
  },
  {
    id: 'cunha-vagem',
    nome: 'Cunhã (vagem)',
    categoria: 'Leguminosas',
    clima: 'Quente e úmido (20°C a 32°C). Sensível a geadas.',
    solo: 'Adaptável, rústico, prefere solos bem drenados. pH: 5.5 a 7.5.',
    variedades: 'Clitoria ternatea (Feijão-borboleta / Cunhã).',
    meses: 'Setembro a Março.',
    agua: 'Moderada.',
    diasColheita: 60,
    especificacoes: [
      { titulo: 'Profundidade para cavar', valor: '20 cm.' },
      { titulo: 'Adubação Orgânica', valor: '1 kg de composto por m².' },
      { titulo: 'Adubação Química', valor: 'NPK 04-14-08 (15g por m²).' },
      { titulo: 'Suporte / Tutoramento', valor: 'Instalar treliça, cerca ou suportes de 1,5m a 2m.' },
      { titulo: 'Início da colheita', valor: '50 a 60 dias (para vagens jovens).' }
    ],
    passos: [
      { id: 1, titulo: 'Instalação de suporte', detalhe: 'Montar a estrutura para que a planta possa trepar.', ferramentas: ['Estacas', 'Arame/Rede'] },
      { id: 2, titulo: 'Preparo do solo', detalhe: 'Afofar o solo ao redor dos pontos de plantio.', ferramentas: ['Enxada'] },
      { id: 3, titulo: 'Semeadura', detalhe: 'Plantar 2 a 3 sementes por cova a 2 cm a 3 cm de profundidade.', ferramentas: ['Mão'] },
      { id: 4, titulo: 'Rega de germinação', detalhe: 'Manter o solo úmido sem encharcar durante a emergência.', ferramentas: ['Regador'] },
      { id: 5, titulo: 'Condução das ramas', detalhe: 'Guiar as primeiras ramas jovens em direção ao suporte.', ferramentas: ['Mão'] },
      { id: 6, titulo: 'Manutenção', detalhe: 'Realizar regas regulares e retirar folhas secas.', ferramentas: ['Tesoura de poda'] },
      { id: 7, titulo: 'Colheita contínua', detalhe: 'Colher as vagens ainda verdes, finas e macias antes que endureçam.', ferramentas: ['Tesoura de poda', 'Mão'] }
    ]
  }
]

