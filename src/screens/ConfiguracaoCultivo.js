// src/screens/ConfiguracaoCultivo.js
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
import { calcularInsumosAlface } from '../utils/calculators';
import { supabase } from '../services/supabase';

// Densidade padrão: 16 mudas de alface por m² (espaçamento 25cm x 25cm)
const DENSIDADE_ALFACE_POR_M2 = 16;

export default function ConfiguracaoCultivo({ route, navigation }) {
  const cultura = route?.params?.cultura || { nome: 'Alface', diasColheita: 50 };

  const [areaM2, setAreaM2] = useState('100');
  // Inicializa já calculando o valor para 100m² (100 * 16 = 1600)
  const [mudas, setMudas] = useState('1600');
  const [sistemaIrrigacao, setSistemaIrrigacao] = useState('Regador / Manual');
  const [tipoEsterco, setTipoEsterco] = useState('cova'); // 'cova' ou 'canteiro'
  const [carregando, setCarregando] = useState(false);

  const insumos = calcularInsumosAlface({ mudas, sistemaIrrigacao, tipoEsterco, areaM2 });

  // 1. ATUALIZA A ÁREA E CALCULA AUTOMATICAMENTE A QUANTIDADE DE MUDAS
  const handleAreaChange = (novaArea) => {
    setAreaM2(novaArea);
    
    const valorArea = parseFloat(novaArea) || 0;
    if (valorArea > 0) {
      const mudasCalculadas = Math.round(valorArea * DENSIDADE_ALFACE_POR_M2);
      setMudas(mudasCalculadas.toString());
    } else {
      setMudas('0');
    }
  };

  // 2. INICIAR O CICLO
  const iniciarCiclo = async () => {
    if (carregando) return;
    setCarregando(true);

    try {
      console.log('Enviando dados para o Supabase...');

      const { data, error } = await supabase
        .from('ciclos_cultivo')
        .insert([
          {
            cultura_nome: cultura?.nome || 'Alface',
            area_m2: parseFloat(areaM2) || 0,
            num_mudas: parseInt(mudas, 10) || 0,
            sistema_irrigacao: sistemaIrrigacao || 'Gotejamento',
            tipo_esterco: tipoEsterco || 'Nenhum',
            dias_total: cultura?.diasColheita || 50,
            passo_atual: 0,
            status: 'ativo',
          },
        ])
        .select();

      if (error) {
        console.error('ERRO SUPABASE:', error);
        setCarregando(false);
        return;
      }

      console.log('RESPOSTA DO BANCO:', data);
      
      if (data && data.length > 0) {
        if (navigation?.navigate) {
          navigation.navigate('CicloAtivo', { ciclo: data[0] });
        } else {
          console.log('Cultivo criado, navegação indisponível.');
        }
      }
    } catch (err) {
      console.error('ERRO JS:', err);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}> Configuração do Cultivo: {cultura.nome}</Text>

      <View style={styles.card}>
        {/* 1º PERGUNTA: ÁREA FIXA */}
        <Text style={styles.question}>1. Qual o tamanho da área/canteiro em m²?</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Ex: 100"
          value={areaM2}
          onChangeText={handleAreaChange}
        />

        {/* 2º PERGUNTA: MUDAS CALCULADAS AUTOMATICAMENTE */}
        <View style={styles.autoCalcHeader}>
          <Text style={styles.question}>2. Quantidade de mudas recomendada:</Text>
          <Text style={styles.badgeAuto}> Calculado auto (16/m²)</Text>
        </View>
        <TextInput
          style={[styles.input, styles.inputHighlight]}
          keyboardType="numeric"
          value={mudas}
          onChangeText={setMudas}
        />

        {/* 3º PERGUNTA: SISTEMA DE IRRIGAÇÃO */}
        <Text style={styles.question}>3. Qual o sistema de irrigação?</Text>
        <View style={styles.optionsRow}>
          {['Regador / Manual', 'Gotejamento', 'Aspersão'].map(sistema => (
            <Pressable
              key={sistema}
              style={({ pressed }) => [
                styles.btnOption, 
                sistemaIrrigacao === sistema && styles.btnOptionSelected,
                pressed && { opacity: 0.8 }
              ]}
              onPress={() => setSistemaIrrigacao(sistema)}
            >
              <Text style={sistemaIrrigacao === sistema ? styles.txtSelected : styles.txtOption}>
                {sistema}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* 4º PERGUNTA: MÉTODO DE APLICAÇÃO DE ESTERCO */}
        <Text style={styles.question}>4. Qual o método de aplicação do esterco?</Text>
        <Pressable
          style={({ pressed }) => [
            styles.btnOptionBlock, 
            tipoEsterco === 'cova' && styles.btnOptionSelected,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => setTipoEsterco('cova')}
        >
          <Text style={styles.boldText}>Esterco na cova por muda</Text>
          <Text style={styles.subText}>Pegue uma porção com as duas mãos de esterco por cova.</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.btnOptionBlock, 
            tipoEsterco === 'canteiro' && styles.btnOptionSelected,
            pressed && { opacity: 0.8 }
          ]}
          onPress={() => setTipoEsterco('canteiro')}
        >
          <Text style={styles.boldText}>Esterco espalhado no canteiro</Text>
          <Text style={styles.subText}>Espalhe proporcionalmente por toda a área em metros quadrados.</Text>
        </Pressable>

        {/* Resumo de Insumos Gerado */}
        <View style={styles.resumoBox}>
          <Text style={styles.resumoTitle}> Recomendação do Cálculo:</Text>
          <Text style={styles.resumoItem}>• Área Estimada: {insumos.areaM2} m²</Text>
          <Text style={styles.resumoItem}>• Orientação do Esterco: {insumos.orientacaoEsterco}</Text>
          <Text style={styles.resumoItem}>• Adubação Química (NPK 04-14-08): ~{insumos.npkGramas}g no total</Text>
          <Text style={styles.resumoItem}>• Rega Diária: ~{insumos.aguaLitrosDia} Litros de água / dia ({insumos.sistemaIrrigacao})</Text>
        </View>

        {/* BOTÃO CONFIRMAR E INICIAR */}
        <Pressable 
          style={({ pressed }) => [
            styles.btnStart,
            carregando && styles.btnDisabled,
            pressed && { opacity: 0.8 }
          ]} 
          onPress={iniciarCiclo}
          disabled={carregando}
        >
          <Text style={styles.btnStartText}>
            {carregando ? 'GRAVANDO...' : 'CONFIRMAR E INICIAR CICLO'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#15803D', textAlign: 'center', marginBottom: 16 },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: 12, elevation: 2, marginBottom: 40 },
  question: { fontSize: 15, fontWeight: 'bold', color: '#1F2937', marginTop: 12, marginBottom: 6 },
  autoCalcHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  badgeAuto: { fontSize: 11, color: '#059669', fontWeight: 'bold', backgroundColor: '#D1FAE5', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  input: { 
    backgroundColor: '#F9FAFB', 
    borderWidth: 1, 
    borderColor: '#D1D5DB', 
    borderRadius: 8, 
    padding: 10, 
    fontSize: 16,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {})
  },
  inputHighlight: { borderColor: '#10B981', backgroundColor: '#ECFDF5', fontWeight: 'bold', color: '#047857' },
  optionsRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginVertical: 6 },
  btnOption: { 
    paddingVertical: 8, 
    paddingHorizontal: 12, 
    borderWidth: 1, 
    borderColor: '#D1D5DB', 
    borderRadius: 6, 
    backgroundColor: '#F9FAFB',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnOptionBlock: { 
    padding: 12, 
    borderWidth: 1, 
    borderColor: '#D1D5DB', 
    borderRadius: 8, 
    backgroundColor: '#F9FAFB', 
    marginVertical: 4,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnOptionSelected: { borderColor: '#16A34A', backgroundColor: '#DCFCE7' },
  txtOption: { color: '#374151', fontSize: 13 },
  txtSelected: { color: '#15803D', fontWeight: 'bold', fontSize: 13 },
  boldText: { fontWeight: 'bold', color: '#1F2937' },
  subText: { fontSize: 12, color: '#6B7280' },
  resumoBox: { backgroundColor: '#ECFDF5', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#A7F3D0', marginVertical: 16 },
  resumoTitle: { fontWeight: 'bold', color: '#065F46', marginBottom: 6 },
  resumoItem: { fontSize: 13, color: '#047857', marginBottom: 4 },
  btnStart: { 
    backgroundColor: '#16A34A', 
    padding: 14, 
    borderRadius: 8, 
    alignItems: 'center',
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnDisabled: { backgroundColor: '#9CA3AF' },
  btnStartText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 }
});