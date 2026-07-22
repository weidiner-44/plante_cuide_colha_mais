import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { supabase } from '../services/supabase';

export default function HistoricoRelatorios({ navigation }) {
  const [ciclos, setCiclos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Função para buscar os ciclos no Supabase
  const buscarCiclos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('ciclos_cultivo')
        .select('*')
        .order('criado_em', { ascending: false });

      if (error) {
        console.error('Erro ao buscar histórico:', error.message);
      } else {
        setCiclos(data || []);
      }
    } catch (err) {
      console.error('Falha na requisição:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    buscarCiclos();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    buscarCiclos();
  };

  const renderItem = ({ item }) => {
    const dataFormatada = item.criado_em
      ? new Date(item.criado_em).toLocaleDateString('pt-BR')
      : 'Data N/A';

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('CicloAtivo', { ciclo: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.culturaNome}>{item.cultura_nome}</Text>
          <View
            style={[
              styles.statusBadge,
              item.status === 'ativo' ? styles.statusAtivo : styles.statusConcluido,
            ]}
          >
            <Text style={styles.statusText}>
              {item.status ? item.status.toUpperCase() : 'ATIVO'}
            </Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.infoText}>📐 Área: {item.area_m2} m²</Text>
          <Text style={styles.infoText}>🌱 Mudas: {item.num_mudas}</Text>
          <Text style={styles.infoText}>💧 Irrigação: {item.sistema_irrigacao}</Text>
          <Text style={styles.infoText}>📅 Início: {dataFormatada}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📋 Histórico de Cultivos</Text>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#2e7d32" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={ciclos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2e7d32']} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum cultivo cadastrado ainda.</Text>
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
    marginBottom: 16,
    marginTop: 10,
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  culturaNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusAtivo: {
    backgroundColor: '#e8f5e9',
  },
  statusConcluido: {
    backgroundColor: '#eeeeee',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  cardBody: {
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#555555',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#888888',
  },
});