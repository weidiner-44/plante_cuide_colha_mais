// src/utils/exportHelpers.js
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

export async function gerarRelatorioPDF(dadosRelatorio) {
  const htmlContent = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h1 { color: #15803D; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #F3F4F6; }
        </style>
      </head>
      <body>
        <h1>Relatório de Cultivo - ${dadosRelatorio.nomeCultura}</h1>
        <p><strong>Data de Início:</strong> ${dadosRelatorio.dataInicio}</p>
        <p><strong>Data de Término:</strong> ${dadosRelatorio.dataFim}</p>
        <p><strong>Total de Dias em Ciclo:</strong> ${dadosRelatorio.diasTotais} dias</p>
        
        <h2>Insumos Utilizados</h2>
        <table>
          <tr><th>Item</th><th>Especificação</th></tr>
          <tr><td>Irrigação Diária</td><td>${dadosRelatorio.aguaDiaria} L/dia</td></tr>
          <tr><td>Adubação Orgânica</td><td>${dadosRelatorio.estercoInstrucao}</td></tr>
        </table>
      </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html: htmlContent });
  await Sharing.shareAsync(uri);
}

export async function gerarRelatorioCSV(dadosRelatorio) {
  const csvData = `Cultura,DataInicio,DataFim,DiasTotais\n"${dadosRelatorio.nomeCultura}","${dadosRelatorio.dataInicio}","${dadosRelatorio.dataFim}",${dadosRelatorio.diasTotais}`;
  const path = `${FileSystem.documentDirectory}relatorio_${dadosRelatorio.nomeCultura}.csv`;

  await FileSystem.writeAsStringAsync(path, csvData, { encoding: FileSystem.EncodingType.UTF8 });
  await Sharing.shareAsync(path);
}