// src/screens/CicloAtivo.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Linking, StyleSheet, Alert, TextInput } from 'react-native';
import { TOOL_LINKS } from '../services/affiliateLinks';

// Função auxiliar segura para calcular os dias iniciais sem dar erro de NaN em datas brasileiras (DD/MM/YYYY)
const calcularDiasIniciais = (dataInicio) => {
  if (!dataInicio) return 0;
  try {
    let inicio;
    if (typeof dataInicio === 'string' && dataInicio.includes('/')) {
      const partes = dataInicio.split('/');
      if (partes.length === 3) {
        inicio = new Date(partes[2], partes[1] - 1, partes[0]);
      } else {
        inicio = new Date(dataInicio);
      }
    } else {
      inicio = new Date(dataInicio);
    }
    if (isNaN(inicio.getTime())) return 0;

    const hoje = new Date();
    const diffTime = Math.abs(hoje - inicio);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  } catch (e) {
    return 0;
  }
};

export default function CicloAtivo({ route, navigation }) {
  const { ciclo } = route.params || {};

  const [passoIndex, setPassoIndex] = useState(0);
  
  // Estado dos dias corridos inicializado com cálculo seguro
  const [diasCorridos, setDiasCorridos] = useState(() => calcularDiasIniciais(ciclo?.dataInicio));

  const [modalConfirm, setModalConfirm] = useState({ visivel: false, acao: null, mensagem: '' });
  const [toolModal, setToolModal] = useState({ visivel: false, ferramenta: '' });
  
  // Armazena anotações por ID do passo
  const [anotacoes, setAnotacoes] = useState({});

  // Estado para armazenar o relatório quando o ciclo é finalizado
  const [relatorioFinal, setRelatorioFinal] = useState(null);

  const PASSOS_ALFACE = [
    { id: 1, diaAlvo: 0, titulo: 'Limpar o terreno', detalhe: 'Capinar a terra retirando todo o mato e as raízes do local a ser plantado.', ferramentas: ['Roçadeira', 'Enxada', 'Picareta', 'Foice', 'Tratorito', 'Enxadão'] },
    { id: 2, diaAlvo: 0, titulo: 'Cavar ou arar a terra', detalhe: 'Cavar a terra com 20 centímetros de profundidade.', ferramentas: ['Enxadão', 'Picareta', 'Tratorito'] },
    { id: 3, diaAlvo: 0, titulo: 'Adubação e Canteiro', detalhe: 'Aplicar a adubação orgânica e química conforme configurado.', ferramentas: ['Enxada'] },
    { id: 4, diaAlvo: 0, titulo: 'Plantar as mudas de alface', detalhe: 'Realizar o plantio das mudas no canteiro com o espaçamento adequado.', ferramentas: ['Enxada'] },
    { id: 5, diaAlvo: 7, titulo: 'Manutenção 7 dias', detalhe: 'Afofar a terra e capinar se preciso.', ferramentas: ['Enxada'] },
    { id: 6, diaAlvo: 15, titulo: 'Manutenção e Adubação 15 dias', detalhe: 'Afofar a terra e aplicar sulfato de amônia (3g por planta) e regar bem.', ferramentas: ['Enxada', 'Regador'] },
    { id: 7, diaAlvo: 21, titulo: 'Manutenção 21 dias', detalhe: 'Afofar a terra e capinar se preciso.', ferramentas: ['Enxada'] },
    { id: 8, diaAlvo: 28, titulo: 'Manutenção e Adubação 28 dias', detalhe: 'Capinar se preciso for, afofar a terra e aplicar 3g de sulfato de amônio por planta.', ferramentas: ['Enxada', 'Regador'] },
    { id: 9, diaAlvo: 35, titulo: 'Manutenção 35 dias', detalhe: 'Capinar se preciso e afofar a terra.', ferramentas: ['Enxada'] },
    { id: 10, diaAlvo: 47, titulo: 'Alerta Pré-Colheita', detalhe: 'Atenção: A colheita está muito próxima! Mantenha a umidade do solo.', ferramentas: [] },
    { id: 11, diaAlvo: 50, titulo: 'Início da Colheita', detalhe: 'Dia oficial da colheita! Faça o corte na base da planta.', ferramentas: [] }
  ];

  const passoAtual = PASSOS_ALFACE[passoIndex] || PASSOS_ALFACE[0];
  const totalPassos = PASSOS_ALFACE.length;
  const diasAteColheita = 50 - diasCorridos;

  // Função direta para somar +1 dia no contador
  const adicionarDiaExtra = () => {
    setDiasCorridos(prev => prev + 1);
  };

  // Atualiza a anotação do passo ativo
  const handleAnotacaoChange = (texto) => {
    setAnotacoes(prev => ({
      ...prev,
      [passoAtual.id]: texto
    }));
  };

  const solicitarAvanco = () => {
    setModalConfirm({
      visivel: true,
      mensagem: passoIndex === totalPassos - 1 
        ? 'Tem certeza que deseja finalizar todo o ciclo de cultivo e gerar o relatório com as anotações?' 
        : `Tem certeza que deseja concluir o Passo ${passoIndex + 1} de ${totalPassos}?`,
      acao: () => {
        if (passoIndex < totalPassos - 1) {
          setPassoIndex(passoIndex + 1);
        } else {
          gerarRelatorioFinal();
        }
      }
    });
  };

  const solicitarRetorno = () => {
    if (passoIndex === 0) return;
    setModalConfirm({
      visivel: true,
      mensagem: `Tem certeza que quer retornar ao Passo ${passoIndex}?`,
      acao: () => setPassoIndex(passoIndex - 1)
    });
  };

  // GERAÇÃO DO RELATÓRIO
  const gerarRelatorioFinal = () => {
    const historicoAnotacoes = PASSOS_ALFACE.map(passo => ({
      passoId: passo.id,
      titulo: passo.titulo,
      anotacao: anotacoes[passo.id] || 'Sem anotações'
    }));

    const dados = {
      cultura: ciclo?.cultura || 'Alface',
      dataInicio: ciclo?.dataInicio ? new Date(ciclo.dataInicio).toLocaleDateString('pt-BR') : new Date().toLocaleDateString('pt-BR'),
      dataFim: new Date().toLocaleDateString('pt-BR'),
      mudasPlantadas: ciclo?.insumos?.numMudas || 20,
      areaM2: ciclo?.insumos?.areaM2 || 2,
      diasDuracao: diasCorridos,
      historico: historicoAnotacoes
    };
    setRelatorioFinal(dados);
  };

  const baixarCSV = () => {
    if (!relatorioFinal) return;

    let conteudoCSV = `Cultura,Data Inicio,Data Fim,Mudas,Area m2,Dias Totais\n`;
    conteudoCSV += `${relatorioFinal.cultura},${relatorioFinal.dataInicio},${relatorioFinal.dataFim},${relatorioFinal.mudasPlantadas},${relatorioFinal.areaM2},${relatorioFinal.diasDuracao}\n\n`;
    
    conteudoCSV += `Passo,Etapa,Anotacao/Observacao\n`;
    relatorioFinal.historico.forEach(item => {
      const textoLimpo = item.anotacao.replace(/(\r\n|\n|\r)/gm, " ");
      conteudoCSV += `Passo ${item.passoId},"${item.titulo}","${textoLimpo}"\n`;
    });

    if (typeof window !== 'undefined' && window.document) {
      const blob = new Blob([conteudoCSV], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Relatorio_Anotacoes_${relatorioFinal.cultura}.csv`;
      a.click();
    } else {
      Alert.alert('Download CSV', 'Relatório com histórico de anotações exportado com sucesso!');
    }
  };

  const baixarPDF = () => {
    if (typeof window !== 'undefined') {
      window.print();
    } else {
      Alert.alert('Download PDF', 'Iniciando exportação em PDF...');
    }
  };

  const abrirLinkFerramenta = (ferramenta, loja) => {
    const link = TOOL_LINKS[ferramenta]?.[loja];
    if (link) Linking.openURL(link);
  };

  // RENDERIZAÇÃO DO RELATÓRIO FINAL
  if (relatorioFinal) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>📋 Relatório Final de Cultivo</Text>

        <View style={styles.stepCard}>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Cultura: </Text>{relatorioFinal.cultura}
          </Text>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Data de Início: </Text>{relatorioFinal.dataInicio}
          </Text>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Data de Término: </Text>{relatorioFinal.dataFim}
          </Text>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Duração Total: </Text>{relatorioFinal.diasDuracao} dias
          </Text>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Mudas Cultivadas: </Text>{relatorioFinal.mudasPlantadas}
          </Text>
          <Text style={styles.relatorioItem}>
            <Text style={styles.boldText}>Área Utilizada: </Text>{relatorioFinal.areaM2} m²
          </Text>

          <View style={styles.historicoBox}>
            <Text style={styles.historicoTitle}>📖 Diário de Anotações do Campo:</Text>
            {relatorioFinal.historico && relatorioFinal.historico.map((item) => (
              <View key={item.passoId} style={styles.historicoCardItem}>
                <Text style={styles.historicoPassoTitle}>Passo {item.passoId}: {item.titulo}</Text>
                <Text style={styles.historicoTexto}>
                  {item.anotacao !== 'Sem anotações' ? `"${item.anotacao}"` : 'Nenhuma anotação informada.'}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.downloadBox}>
            <Text style={styles.downloadTitle}>Baixar arquivo para análise:</Text>

            <View style={styles.downloadRow}>
              <TouchableOpacity style={styles.btnCsv} onPress={baixarCSV}>
                <Text style={styles.btnText}>Baixar CSV</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btnPdf} onPress={baixarPDF}>
                <Text style={styles.btnText}>Baixar PDF</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.btnNovoCiclo} 
            onPress={() => {
              setRelatorioFinal(null);
              setPassoIndex(0);
              setDiasCorridos(0);
              setAnotacoes({});
              navigation.navigate('Buscador');
            }}
          >
            <Text style={styles.btnNovoCicloText}>Iniciar Novo Cultivo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // RENDERIZAÇÃO PADRÃO DOS PASSOS
  return (
    <ScrollView style={styles.container}>
      <View style={styles.counterCard}>
        <Text style={styles.counterTitle}>Cultivo Ativo: {ciclo?.cultura_nome || ciclo?.cultura || 'Alface'}</Text>
        <Text style={styles.counterDays}>Dia do Ciclo: {diasCorridos} dias</Text>

        {diasAteColheita <= 3 && diasAteColheita > 0 && (
          <View style={styles.alertYellow}>
            <Text style={styles.alertYellowText}>⚠️ Está chegando o dia da colheita! (Faltam ~{diasAteColheita} dias)</Text>
          </View>
        )}

        {diasAteColheita <= 0 && (
          <View style={styles.alertGreen}>
            <Text style={styles.alertGreenText}>🌱 INÍCIO DA COLHEITA!</Text>
          </View>
        )}
      </View>

      <View style={styles.stepCard}>
        <Text style={styles.stepHeader}>Passo {passoIndex + 1} de {totalPassos}: {passoAtual.titulo}</Text>
        <Text style={styles.stepDetail}>{passoAtual.detalhe}</Text>

        {/* CAIXA DE ANOTAÇÕES */}
        <View style={styles.anotacaoSection}>
          <Text style={styles.anotacaoLabel}>📝 Anotações / Observações deste passo:</Text>
          <TextInput
            style={styles.anotacaoInput}
            multiline
            numberOfLines={3}
            placeholder="Digite aqui observações sobre adubação, clima, pragas ou alterações feitas..."
            placeholderTextColor="#9CA3AF"
            value={anotacoes[passoAtual.id] || ''}
            onChangeText={handleAnotacaoChange}
          />
        </View>

        {passoAtual.ferramentas && passoAtual.ferramentas.length > 0 && (
          <View style={styles.toolsSection}>
            <Text style={styles.toolsTitle}>🔧 Ferramentas Necessárias (Clique para ver lojas):</Text>
            <View style={styles.toolsGrid}>
              {passoAtual.ferramentas.map(item => (
                <TouchableOpacity
                  key={item}
                  style={styles.toolChip}
                  onPress={() => setToolModal({ visivel: true, ferramenta: item })}
                >
                  <Text style={styles.toolChipText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.stepActions}>
          {passoIndex > 0 && (
            <TouchableOpacity style={styles.btnBack} onPress={solicitarRetorno}>
              <Text style={styles.btnText}>⬅️ Passo Anterior</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.btnNext} 
            onPress={solicitarAvanco}
          >
            <Text style={styles.btnText}>
              {passoIndex === totalPassos - 1 ? 'Finalizar o ciclo 🏁' : `Concluir Passo ${passoIndex + 1} ➡️`}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botão de acrescentar dia no último passo */}
        {passoIndex === totalPassos - 1 && (
          <TouchableOpacity 
            style={styles.btnAddDay} 
            onPress={adicionarDiaExtra}
            activeOpacity={0.7}
          >
            <Text style={styles.btnAddDayText}>➕ Acrescentar +1 dia ao ciclo (Colheita em andamento)</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Modal de Confirmação */}
      <Modal visible={modalConfirm.visivel} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>⚠️ Confirmação</Text>
            <Text style={styles.modalMsg}>{modalConfirm.mensagem}</Text>
            <View style={styles.modalRow}>
              <TouchableOpacity
                style={styles.btnSimModal}
                onPress={() => {
                  modalConfirm.acao && modalConfirm.acao();
                  setModalConfirm({ visivel: false, acao: null, mensagem: '' });
                }}
              >
                <Text style={styles.btnText}>SIM</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnNaoModal}
                onPress={() => setModalConfirm({ visivel: false, acao: null, mensagem: '' })}
              >
                <Text style={styles.btnText}>NÃO</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Ferramentas */}
      <Modal visible={toolModal.visivel} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>🛒 Onde Comprar: {toolModal.ferramenta}</Text>
            <TouchableOpacity
              style={styles.btnStoreMl}
              onPress={() => abrirLinkFerramenta(toolModal.ferramenta, 'mercadoLivre')}
            >
              <Text style={styles.btnText}>Buscar no Mercado Livre</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnStoreAmazon}
              onPress={() => abrirLinkFerramenta(toolModal.ferramenta, 'amazon')}
            >
              <Text style={styles.btnText}>Buscar na Amazon</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnCloseTool}
              onPress={() => setToolModal({ visivel: false, ferramenta: '' })}
            >
              <Text style={styles.btnCloseText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#15803D', textAlign: 'center', marginBottom: 16 },
  counterCard: { backgroundColor: '#1E293B', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'center' },
  counterTitle: { color: '#38BDF8', fontSize: 18, fontWeight: 'bold' },
  counterDays: { color: '#FFF', fontSize: 16, marginTop: 4 },
  alertYellow: { backgroundColor: '#FEF08A', padding: 10, borderRadius: 8, marginTop: 10, width: '100%', alignItems: 'center' },
  alertYellowText: { color: '#854D0E', fontWeight: 'bold', fontSize: 13 },
  alertGreen: { backgroundColor: '#22C55E', padding: 10, borderRadius: 8, marginTop: 10, width: '100%', alignItems: 'center' },
  alertGreenText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  stepCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, elevation: 3 },
  stepHeader: { fontSize: 18, fontWeight: 'bold', color: '#166534', marginBottom: 8 },
  stepDetail: { fontSize: 15, color: '#374151', marginBottom: 16, lineHeight: 22 },

  anotacaoSection: { backgroundColor: '#F9FAFB', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 16 },
  anotacaoLabel: { fontSize: 13, fontWeight: 'bold', color: '#166534', marginBottom: 6 },
  anotacaoInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 6, padding: 10, fontSize: 13, color: '#1F2937', textAlignVertical: 'top' },

  toolsSection: { borderTopWidth: 1, borderColor: '#E5E7EB', paddingTop: 12, marginBottom: 16 },
  toolsTitle: { fontSize: 13, fontWeight: 'bold', color: '#4B5563', marginBottom: 8 },
  toolsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toolChip: { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#16A34A', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  toolChipText: { color: '#15803D', fontWeight: 'bold', fontSize: 13 },
  stepActions: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btnBack: { backgroundColor: '#6B7280', padding: 12, borderRadius: 8, flex: 1, alignItems: 'center' },
  btnNext: { backgroundColor: '#16A34A', padding: 12, borderRadius: 8, flex: 2, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  btnAddDay: { marginTop: 16, backgroundColor: '#EAB308', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnAddDayText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  
  relatorioItem: { fontSize: 16, color: '#1F2937', marginBottom: 10 },
  historicoBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderColor: '#E5E7EB' },
  historicoTitle: { fontSize: 16, fontWeight: 'bold', color: '#166534', marginBottom: 10 },
  historicoCardItem: { backgroundColor: '#F9FAFB', padding: 10, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  historicoPassoTitle: { fontSize: 13, fontWeight: 'bold', color: '#374151' },
  historicoTexto: { fontSize: 13, color: '#4B5563', fontStyle: 'italic', marginTop: 2 },

  downloadBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderColor: '#E5E7EB' },
  downloadTitle: { fontWeight: 'bold', color: '#374151', marginBottom: 12, fontSize: 15 },
  downloadRow: { flexDirection: 'row', gap: 10 },
  btnCsv: { backgroundColor: '#2d6b8a', padding: 12, borderRadius: 8, flex: 1, alignItems: 'center' },
  btnPdf: { backgroundColor: '#DC2626', padding: 12, borderRadius: 8, flex: 1, alignItems: 'center' },
  btnNovoCiclo: { marginTop: 24, backgroundColor: '#15803D', padding: 14, borderRadius: 8, alignItems: 'center' },
  btnNovoCicloText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },

  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, width: '85%', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  modalMsg: { fontSize: 14, color: '#4B5563', textAlign: 'center', marginBottom: 16 },
  modalRow: { flexDirection: 'row', gap: 12 },
  btnSimModal: { backgroundColor: '#16A34A', paddingVertical: 10, paddingHorizontal: 24, borderRadius: 6 },
  btnNaoModal: { backgroundColor: '#DC2626', paddingVertical: 10, paddingHorizontal: 24, borderRadius: 6 },
  btnStoreMl: { backgroundColor: '#FFE600', padding: 12, borderRadius: 8, width: '100%', alignItems: 'center', marginBottom: 8 },
  btnStoreAmazon: { backgroundColor: '#FF9900', padding: 12, borderRadius: 8, width: '100%', alignItems: 'center', marginBottom: 8 },
  btnCloseTool: { padding: 10, marginTop: 4 },
  btnCloseText: { color: '#6B7280', fontWeight: 'bold' },
  boldText: { fontWeight: 'bold', color: '#1b5e20' }
});