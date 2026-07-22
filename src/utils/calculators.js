// src/utils/calculators.js

export function calcularInsumosAlface(config) {
  const { mudas, sistemaIrrigacao, tipoEsterco, areaM2 } = config;
  const numMudas = parseInt(mudas) || 0;
  const area = parseFloat(areaM2) || (numMudas * 0.0625); // ~16 mudas/m²

  // Regra de Esterco: Cova vs Canteiro
  let orientacaoEsterco = '';
  let estercoKg = 0;

  if (tipoEsterco === 'cova') {
    orientacaoEsterco = `Pegue uma porção com as duas mãos de esterco curtido (~200g) por cova para cada uma das ${numMudas} mudas.`;
    estercoKg = (numMudas * 0.2).toFixed(1);
  } else {
    orientacaoEsterco = `Espalhe aproximadamente ${(area * 2.5).toFixed(1)}kg de esterco divididos uniformemente por toda a área de ${area.toFixed(1)}m².`;
    estercoKg = (area * 2.5).toFixed(1);
  }

  // Adubação Química NPK 04-14-08
  const npkGramas = Math.round(numMudas * 15); // ~15g por cova/muda

  // Consumo de Água Diário (Média de 4.5L por m²)
  const aguaLitrosDia = (area * 4.5).toFixed(1);

  return {
    areaM2: area.toFixed(1),
    numMudas,
    orientacaoEsterco,
    estercoKg,
    npkGramas,
    aguaLitrosDia,
    sistemaIrrigacao
  };
}

export function calcularDiasPassados(dataInicio) {
  if (!dataInicio) return 0;
  const inicio = new Date(dataInicio);
  const hoje = new Date();
  const diferencaTempo = hoje.getTime() - inicio.getTime();
  return Math.max(0, Math.floor(diferencaTempo / (1000 * 3600 * 24)));
}