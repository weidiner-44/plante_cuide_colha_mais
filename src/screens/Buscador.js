// src/screens/Buscador.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  ScrollView, 
  StyleSheet, 
  Platform 
} from 'react-native';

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

  // Clique no Agrônomo IA
  const handleAgronomo = () => {
    if (navigation?.navigate) {
      navigation.navigate('ChatAgronomo');
    } else {
      console.log('Navegando para o Chat do Agrônomo!');
    }
  };

  // Clique no SIM
  const handleSim = () => {
    if (navigation?.navigate) {
      navigation.navigate('ConfiguracaoCultivo', { cultura });
    } else {
      console.log('Iniciando cultivo de ' + cultura.nome);
    }
  };

  // Clique no NÃO
  const handleNao = () => {
    setBusca('');
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={true}
      >
        
        {/* Barra de Pesquisa */}
        <View style={styles.headerBox}>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              value={busca}
              onChangeText={(text) => setBusca(text)}
              placeholder="Exemplo: como plantar alface..."
              placeholderTextColor="#888888"
            />
          </View>
        </View>

        {/* Clima + Badge de Destaque */}
        <View style={styles.topRow}>
          <View style={styles.weatherBadge}>
            <Text style={styles.weatherText}>☀️  |  🌧️  |  ☁️</Text>
          </View>
          <View style={styles.badgeHighlight}>
            <Text style={styles.badgeHighlightText}>COLHEITA EM DESTAQUE</Text>
          </View>
        </View>

        {/* Título Principal */}
        <View style={styles.titleSection}>
          <Text style={styles.culturaTitle}>{cultura.nome}</Text>
          <Text style={styles.culturaSub}>Guia Completo de Cultivo</Text>
        </View>

        {/* Grid de Cards */}
        <View style={styles.gridInfo}>
          <View style={[styles.infoCard, { backgroundColor: '#FFFFFF' }]}>
            <Text style={[styles.infoLabel, { color: '#000000' }]}>🌡️ Clima</Text>
            <Text style={[styles.infoValue, { color: '#333333' }]}>{cultura.clima}</Text>
          </View>

          <View style={[styles.infoCard, { backgroundColor: '#0D4175' }]}>
            <Text style={[styles.infoLabel, { color: '#FFFFFF' }]}>💧 Água</Text>
            <Text style={[styles.infoValue, { color: '#E0F2FE' }]}>{cultura.agua}</Text>
          </View>

          <View style={[styles.infoCard, { backgroundColor: '#FAF3DC' }]}>
            <Text style={[styles.infoLabel, { color: '#000000' }]}>🥬 Variedades</Text>
            <Text style={[styles.infoValue, { color: '#333333' }]}>{cultura.variedades}</Text>
          </View>

          <View style={[styles.infoCard, { backgroundColor: '#C68A13' }]}>
            <Text style={[styles.infoLabel, { color: '#3B1F00' }]}>📅 Plantio</Text>
            <Text style={[styles.infoValue, { color: '#3B1F00' }]}>{cultura.epoca}</Text>
          </View>

          {/* CARD DO AGRÔNOMO IA */}
          <Pressable 
            style={({ pressed }) => [
              styles.infoCard, 
              styles.agronomoCard,
              pressed && { opacity: 0.8 }
            ]}
            onPress={handleAgronomo}
          >
            <Text style={styles.agronomoLabel}>💬 Agrônomo IA</Text>
            <Text style={styles.agronomoValue}>Dúvidas? Pergunte ao assistente "Plante e Colha Muito".</Text>
          </Pressable>
        </View>

        {/* Especificações Práticas */}
        <View style={styles.specSection}>
          <Text style={styles.specSectionTitle}>Especificações Práticas:</Text>
          {cultura.especificacoes.map((item, index) => (
            <View key={index} style={styles.specItem}>
              <Text style={styles.specIcon}>
                {index === 0 ? '🪴' : index === 1 ? '📦' : index === 2 ? '💧' : index === 3 ? '🧹' : '🧺'}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.specTitle}>{item.titulo}:</Text>
                <Text style={styles.specDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* PERGUNTA FINAL E BOTÕES SIM / NÃO */}
        <View style={styles.ctaCard}>
          <Text style={styles.ctaQuestion}>Deseja iniciar o cultivo de {cultura.nome}?</Text>
          <View style={styles.btnRow}>
            <Pressable 
              style={({ pressed }) => [
                styles.btnSim,
                pressed && { opacity: 0.8 }
              ]}
              onPress={handleSim}
            >
              <Text style={styles.btnSimText}>SIM</Text>
            </Pressable>

            <Pressable 
              style={({ pressed }) => [
                styles.btnNao,
                pressed && { opacity: 0.8 }
              ]}
              onPress={handleNao}
            >
              <Text style={styles.btnNaoText}>NÃO</Text>
            </Pressable>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { 
    flex: 1, 
    backgroundColor: '#073B1B',
    width: '100%',
    height: '100%'
  },
  scrollContainer: { 
    flex: 1, 
    paddingHorizontal: 16 
  },
  scrollContent: { 
    flexGrow: 1, 
    paddingTop: 16, 
    paddingBottom: 100 
  },

  // Header & Busca
  headerBox: { marginBottom: 14 },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F5F5ED', 
    borderRadius: 25, 
    paddingHorizontal: 16, 
    height: 48,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3
  },
  searchIcon: { marginRight: 8, fontSize: 16 },
  searchInput: { 
    flex: 1, 
    fontSize: 14, 
    color: '#1B5E20', 
    fontWeight: '500',
    paddingVertical: 0,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {})
  },

  // Top Row
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  weatherBadge: { backgroundColor: '#F5F5ED', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 },
  weatherText: { fontSize: 12 },
  badgeHighlight: { backgroundColor: '#5C3210', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  badgeHighlightText: { color: '#E8C88B', fontSize: 10, fontWeight: 'bold' },

  // Título
  titleSection: { marginBottom: 14 },
  culturaTitle: { fontSize: 30, fontWeight: 'bold', color: '#D3B47A' },
  culturaSub: { fontSize: 14, color: '#A38652', marginTop: 2 },

  // Grid Info
  gridInfo: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 14 },
  infoCard: { width: '48%', padding: 12, borderRadius: 16, marginBottom: 12, elevation: 2 },
  infoLabel: { fontSize: 13, fontWeight: 'bold', marginBottom: 4 },
  infoValue: { fontSize: 11, lineHeight: 15 },

  // Card do Agrônomo IA
  agronomoCard: {
    backgroundColor: '#3E2723',
    width: '100%',
    borderWidth: 1,
    borderColor: '#5D4037',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  agronomoLabel: { fontSize: 13, fontWeight: 'bold', color: '#FFECB3', marginBottom: 4 },
  agronomoValue: { fontSize: 11, color: '#E0D0C0', lineHeight: 15 },

  // Especificações
  specSection: { marginBottom: 16 },
  specSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#D3B47A', marginBottom: 10 },
  specItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  specIcon: { fontSize: 16, marginRight: 10, marginTop: 2 },
  specTitle: { fontSize: 13, fontWeight: 'bold', color: '#E5C98F' },
  specDesc: { fontSize: 12, color: '#BCA06C', marginTop: 1 },

  // Pergunta Final + Botões SIM / NÃO
  ctaCard: { marginTop: 16, marginBottom: 20, alignItems: 'center' },
  ctaQuestion: { fontSize: 15, fontWeight: 'bold', color: '#D3B47A', marginBottom: 12, textAlign: 'center' },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  btnSim: { 
    flex: 0.48, 
    backgroundColor: '#12682C', 
    paddingVertical: 14, 
    borderRadius: 25, 
    alignItems: 'center', 
    elevation: 3,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnSimText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  btnNao: { 
    flex: 0.48, 
    backgroundColor: '#052912', 
    borderWidth: 1, 
    borderColor: '#38200B', 
    paddingVertical: 14, 
    borderRadius: 25, 
    alignItems: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnNaoText: { color: '#D3B47A', fontWeight: 'bold', fontSize: 15 }
});