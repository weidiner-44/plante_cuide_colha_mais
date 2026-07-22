// src/screens/Buscador.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function Buscador({ navigation }) {
  const [busca, setBusca] = useState('como plantar alface');

  const cultura = {
    nome: 'Alface',
    clima: 'Ameno (15°C a 24°C). Evitar sol forte do meio-dia.',
    solo: 'Frisável, rico em matéria orgânica. pH ideal: 6.0 a 6.8.',
    variedades: 'Crespa, Lisa, Americana, Mimosa e Roxa.',
    epoca: 'Regiões frias: Ano todo. Regiões quentes: Março a Julho.',
    agua: 'Média de 4 a 5 litros de água por m² por dia.',
    tempoColheita: '50 dias',
    especificacoes: [
      { titulo: 'Profundidade para cavar', desc: '25 a 30 cm de profundidade.' },
      { titulo: 'Adubação Orgânica', desc: '2 a 3 kg de esterco de galinha ou curral por m².' },
      { titulo: 'Adubação Química', desc: 'NPK 04-14-08 (50g por metro de canteiro).' },
      { titulo: 'Afofar a terra', desc: 'A cada 15 dias nas laterais para oxigenar as raízes.' },
      { titulo: 'Início da colheita', desc: '50 a 60 dias após a semeadura.' }
    ]
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 110 }}>
        
        {/* Header e Barra de Pesquisa */}
        <View style={styles.headerBox}>
          <Text style={styles.brandTitle}>Plante Cuide Colha Mais</Text>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              value={busca}
              onChangeText={setBusca}
              placeholder="Exemplo: como plantar alface..."
              placeholderTextColor="#78909C"
            />
          </View>
        </View>

        {/* Card Principal do Resultado */}
        <View style={styles.culturaCard}>
          <View style={styles.culturaHeader}>
            <View>
              <Text style={styles.culturaTitle}>{cultura.nome}</Text>
              <Text style={styles.culturaSub}>Guia Completo de Cultivo</Text>
            </View>
            <View style={styles.badgeTempo}>
              <Text style={styles.badgeText}>Tempo até a Colheita: {cultura.tempoColheita}</Text>
            </View>
          </View>

          {/* Grid de Informações Básicas */}
          <View style={styles.gridInfo}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Clima</Text>
              <Text style={styles.infoValue}>{cultura.clima}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Necessidade de Água</Text>
              <Text style={styles.infoValue}>{cultura.agua}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Variedades</Text>
              <Text style={styles.infoValue}>{cultura.variedades}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Época de Plantio</Text>
              <Text style={styles.infoValue}>{cultura.epoca}</Text>
            </View>
          </View>

          {/* Lista de Especificações Práticas */}
          <View style={styles.specSection}>
            <Text style={styles.specSectionTitle}>Especificações Práticas:</Text>
            {cultura.especificacoes.map((item, index) => (
              <View key={index} style={styles.specItem}>
                <View style={styles.specBullet} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.specTitle}>{item.titulo}:</Text>
                  <Text style={styles.specDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Bloco de Ação (Perguntando se deseja iniciar) */}
          <View style={styles.ctaCard}>
            <Text style={styles.ctaTitle}>Iniciar o cultivo da {cultura.nome}?</Text>
            
            <View style={styles.btnRow}>
              <TouchableOpacity 
                style={styles.btnSim}
                onPress={() => navigation.navigate('ConfiguracaoCultivo', { cultura })}
              >
                <Text style={styles.btnSimText}>SIM</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.btnNao}
                onPress={() => setBusca('')}
              >
                <Text style={styles.btnNaoText}>NÃO</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Botão Flutuante do Agrônomo na parte inferior */}
      <TouchableOpacity 
        style={styles.aiFloatingBtn}
        onPress={() => navigation.navigate('ChatAgronomo')}
      >
        <Text style={styles.aiTitle}>Dúvidas? Pergunte ao "Agrônomo Plante e Colha Muito"</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fundo Verde Claro Geral
  mainContainer: { flex: 1, backgroundColor: '#E2F0D9' },
  scrollContainer: { flex: 1, padding: 16 },
  
  // Header
  headerBox: { marginBottom: 16, alignItems: 'center' },
  brandTitle: { fontSize: 22, fontWeight: '800', color: '#2E5A27', marginBottom: 12, letterSpacing: 0.5 },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFFFFF', 
    borderRadius: 8, 
    paddingHorizontal: 14, 
    borderWidth: 1, 
    borderColor: '#C5E1A5',
    width: '100%',
    height: 48,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2
  },
  searchInput: { flex: 1, fontSize: 14, color: '#1B5E20' },

  // Card do Resultado
  culturaCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  culturaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 8 },
  culturaTitle: { fontSize: 26, fontWeight: 'bold', color: '#1B5E20' },
  culturaSub: { fontSize: 13, color: '#558B2F', marginTop: 2 },
  badgeTempo: { backgroundColor: '#DCEDC8', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  badgeText: { color: '#2E7D32', fontWeight: 'bold', fontSize: 12 },

  // Grid
  gridInfo: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  infoCard: { width: '48%', backgroundColor: '#F1F8E9', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#DCEDC8' },
  infoLabel: { fontSize: 11, color: '#33691E', fontWeight: '700', textTransform: 'uppercase' },
  infoValue: { fontSize: 13, fontWeight: '600', color: '#2E5A27', marginTop: 4 },

  // Lista
  specSection: { borderTopWidth: 1, borderTopColor: '#DCEDC8', paddingTop: 16, marginBottom: 20 },
  specSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1B5E20', marginBottom: 12 },
  specItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  specBullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#558B2F', marginTop: 7, marginRight: 10 },
  specTitle: { fontSize: 14, fontWeight: 'bold', color: '#2E5A27' },
  specDesc: { fontSize: 13, color: '#424242', marginTop: 1 },

  // Botões de Confirmação (Marrom com Texto Branco)
  ctaCard: { backgroundColor: '#F1F8E9', padding: 16, borderRadius: 10, borderWidth: 1, borderColor: '#C5E1A5', alignItems: 'center' },
  ctaTitle: { fontSize: 16, fontWeight: 'bold', color: '#1B5E20', textAlign: 'center', marginBottom: 12 },
  btnRow: { flexDirection: 'row', gap: 12, width: '100%', justifyContent: 'center' },
  
  btnSim: { flex: 1, backgroundColor: '#4E342E', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  btnSimText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.5 },
  btnNao: { flex: 1, backgroundColor: '#6D4C41', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  btnNaoText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.5 },

  // Botão Flutuante IA
  aiFloatingBtn: { 
    position: 'absolute', bottom: 16, left: 16, right: 16, 
    backgroundColor: '#3E2723', alignItems: 'center', 
    padding: 14, borderRadius: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 6
  },
  aiTitle: { color: '#FFF8E1', fontWeight: 'bold', fontSize: 13, textAlign: 'center' }
});