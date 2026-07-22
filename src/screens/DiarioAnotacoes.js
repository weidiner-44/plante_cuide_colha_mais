import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { supabase } from '../services/supabase';

export default function DiarioAnotacoes({ route }) {
  // Recebe o ID ou os dados do ciclo vindos da navegação
  const cicloId = route.params?.cicloId || route.params?.ciclo?.id;

  const [anotacoes, setAnotacoes] = useState([]);
  const [novaAnotacao, setNovaAnotacao] = useState('');
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // 1. Buscar as anotações do Supabase para este ciclo
  const buscarAnotacoes = async () => {
    if (!cicloId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('diario_anotacoes')
        .select('*')
        .eq('ciclo_id', cicloId)
        .order('criado_em', { ascending: false });

      if (error) {
        console.error('Erro ao buscar diário:', error.message);
        Alert.alert('Erro', 'Não foi possível carregar as anotações.');
      } else {
        setAnotacoes(data || []);
      }
    } catch (err) {
      console.error('Erro na requisição do diário:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    buscarAnotacoes();
  }, [cicloId]);

  // 2. Salvar uma nova anotação no Supabase
  const salvarAnotacao = async () => {
    if (!novaAnotacao.trim()) {
      Alert.alert('Aviso', 'Digite alguma observação antes de salvar.');
      return;
    }

    if (!cicloId) {
      Alert.alert('Erro', 'Nenhum ciclo ativo foi identificado para vincular esta anotação.');
      return;
    }

    try {
      setSalvando(true);
      const { data, error } = await supabase
        .from('diario_anotacoes')
        .insert([
          {
            ciclo_id: cicloId,
            texto: novaAnotacao.trim(),
          },
        ])
        .select();

      if (error) {
        console.error('Erro ao salvar anotação:', error.message);
        Alert.alert('Erro', `Falha ao salvar anotação: ${error.message}`);
      } else {
        Alert.alert('Sucesso', 'Anotação salva no diário!');
        setNovaAnotacao('');
        // Adiciona a nova anotação no topo da lista
        if (data && data.length > 0) {
          setAnotacoes([data[0], ...anotacoes]);
        } else {
          buscarAnotacoes();
        }
      }
    } catch (err) {
      console.error('Erro ao salvar:', err);
      Alert.alert('Erro', 'Ocorreu um erro ao salvar a anotação.');
    } finally {
      setSalvando(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    buscarAnotacoes();
  };

  const renderItem = ({ item }) => {
    const dataFormatada = item.criado_em
      ? new Date(item.criado_em).toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Data N/A';

    return (
      <View style={styles.cardAnotacao}>
        <Text style={styles.dataTexto}>📅 {dataFormatada}</Text>
        <Text style={styles.conteudoTexto}>{item.texto}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📖 Diário de Campo</Text>

      {/* Área para digitar nova anotação */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Escreva uma observação (ex: Irrigação feita, adubação com esterco, aparecimento de pragas...)"
          placeholderTextColor="#888"
          multiline
          numberOfLines={3}
          value={novaAnotacao}
          onChangeText={setNovaAnotacao}
        />
        <TouchableOpacity
          style={[styles.btnSalvar, salvando && styles.btnDisabled]}
          onPress={salvarAnotacao}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.btnSalvarTexto}>SALVAR ANOTAÇÃO</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitulo}>Histórico de Observações</Text>

      {/* Lista de Anotações */}
      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#2e7d32" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={anotacoes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2e7d32']} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhuma anotação registrada ainda.</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginTop: 16,
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  textInput: {
    borderColor: '#cccccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    textAlignVertical: 'top',
    minHeight: 80,
    backgroundColor: '#fafafa',
  },
  btnSalvar: {
    backgroundColor: '#2e7d32',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  btnDisabled: {
    backgroundColor: '#81c784',
  },
  btnSalvarTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 20,
  },
  cardAnotacao: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2e7d32',
    elevation: 1,
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  },
  dataTexto: {
    fontSize: 12,
    color: '#777777',
    marginBottom: 4,
  },
  conteudoTexto: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
  },
});