// src/components/ToolCard.js
import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';

const AFFILIATE_LINKS = {
  "Roçadeira": "https://www.mercadolivre.com.br/s/rocadeira?tag_afiliado=plante_colha",
  "Enxada": "https://www.amazon.com.br/s?k=enxada&tag=plante_colha-20",
  "Picareta": "https://www.mercadolivre.com.br/s/picareta?tag_afiliado=plante_colha",
  "Foice": "https://www.amazon.com.br/s?k=foice&tag=plante_colha-20",
  "Tratorito": "https://www.mercadolivre.com.br/s/tratorito?tag_afiliado=plante_colha",
  "Enxadão": "https://www.amazon.com.br/s?k=enxadao&tag=plante_colha-20"
};

export default function ToolCard({ nomeFerramenta }) {
  const handleOpenLink = () => {
    const url = AFFILIATE_LINKS[nomeFerramenta] || `https://www.mercadolivre.com.br/s/${nomeFerramenta}`;
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleOpenLink}>
      <Text style={styles.icon}>🛠️</Text>
      <Text style={styles.title}>{nomeFerramenta}</Text>
      <Text style={styles.buyText}>Comprar ↗</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    height: 100,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  icon: { fontSize: 24 },
  title: { fontSize: 12, fontWeight: 'bold', textAlign: 'center', marginVertical: 4 },
  buyText: { fontSize: 10, color: '#16A34A', fontWeight: '600' }
});