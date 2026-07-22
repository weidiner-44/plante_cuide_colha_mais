// src/utils/agronomia.js

// Densidade média recomendada (plantas por m²) para cada cultura
const DENSIDADES = {
  Alface: 12, // ~25x25cm a 30x30cm
  Couve: 6,
  Tomate: 4,
  Milho: 6,
  Horta: 10 // padrão genérico
};

export function validarEspacamento(culturaNome, numMudas, comprimento, largura) {
  const densidade = DENSIDADES[culturaNome] || DENSIDADES['Horta'];
  const areaM2 = (parseFloat(comprimento) || 0) * (parseFloat(largura) || 0);
  const mudas = parseInt(numMudas, 10) || 0;

  if (areaM2 <= 0 || mudas <= 0) {
    return { valido: true }; // Deixa a validação padrão de campos vazios agir
  }

  const mudasMaximasSuportadas = Math.floor(areaM2 * densidade);
  const areaNecessariaM2 = Math.ceil(mudas / densidade);

  if (mudas > mudasMaximasSuportadas) {
    return {
      valido: false,
      areaM2,
      mudasMaximasSuportadas,
      areaNecessariaM2,
      mensagem: `Atenção agronômica: Um canteiro de ${areaM2}m² comporta no máximo cerca de ${mudasMaximasSuportadas} mudas de ${culturaNome}.\n\nPara plantar ${mudas} mudas, você precisará de uma área de pelo menos ${areaNecessariaM2}m².`
    };
  }

  return { valido: true };
}