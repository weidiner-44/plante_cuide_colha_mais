// src/screens/ChatAgronomo.js
import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  ScrollView, 
  StyleSheet, 
  ActivityIndicator, 
  Platform 
} from 'react-native';
import { perguntarAgronomo } from '../services/aiAgronomist';

export default function ChatAgronomo({ route }) {
  // 1. Define culturaAtual resgatando das rotas ou usando o padrão 'Horta'
  const culturaAtual = route?.params?.cultura?.nome || 'Horta';

  const [mensagens, setMensagens] = useState([
    { id: 1, autor: 'ia', texto: `Olá! Sou o Agrônomo Virtual. Como posso ajudar com o seu cultivo de ${culturaAtual} hoje?` }
  ]);
  const [input, setInput] = useState('');
  const [carregando, setCarregando] = useState(false);

  // Referência para rolagem automática do chat
  const scrollViewRef = useRef(null);

  const enviarPergunta = async () => {
    if (!input.trim() || carregando) return;

    const textoUsuario = input.trim();
    setInput('');
    
    // Adiciona a mensagem do usuário
    setMensagens(prev => [...prev, { id: Date.now(), autor: 'user', texto: textoUsuario }]);
    setCarregando(true);

    try {
      // Chama o serviço do Agrônomo IA
      const respostaIA = await perguntarAgronomo(textoUsuario, culturaAtual);
      setMensagens(prev => [...prev, { id: Date.now() + 1, autor: 'ia', texto: respostaIA }]);
    } catch (error) {
      console.error('Erro ao consultar o agrônomo:', error);
      setMensagens(prev => [
        ...prev, 
        { id: Date.now() + 1, autor: 'ia', texto: 'Desculpe, tive um problema de conexão. Tente novamente em instantes.' }
      ]);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        ref={scrollViewRef}
        style={styles.chatBox} 
        contentContainerStyle={{ paddingBottom: 20 }}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        keyboardShouldPersistTaps="handled"
      >
        {mensagens.map(msg => (
          <View
            key={msg.id}
            style={[
              styles.balao,
              msg.autor === 'user' ? styles.balaoUsuario : styles.balaoIA
            ]}
          >
            <Text style={msg.autor === 'user' ? styles.textoUsuario : styles.textoIA}>
              {msg.texto}
            </Text>
          </View>
        ))}

        {carregando && (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#4E342E" />
            <Text style={styles.loadingText}>Agrônomo está pensando...</Text>
          </View>
        )}
      </ScrollView>

      {/* Barra de Entrada de Mensagem */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Digite sua dúvida (ex: como plantar milho)..."
          placeholderTextColor="#78909C"
          onSubmitEditing={enviarPergunta}
          blurOnSubmit={false}
          returnKeyType="send"
        />
        <Pressable 
          style={({ pressed }) => [
            styles.btnEnviar,
            (carregando || !input.trim()) && styles.btnDesabilitado,
            pressed && { opacity: 0.8 }
          ]} 
          onPress={enviarPergunta}
          disabled={carregando || !input.trim()}
        >
          <Text style={styles.btnEnviarTexto}>Enviar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E2F0D9' },
  chatBox: { flex: 1, padding: 16 },
  balao: { padding: 14, borderRadius: 12, marginBottom: 12, maxWidth: '85%' },
  balaoUsuario: { backgroundColor: '#4E342E', alignSelf: 'flex-end' },
  balaoIA: { backgroundColor: '#FFFFFF', alignSelf: 'flex-start', borderWidth: 1, borderColor: '#C5E1A5' },
  textoUsuario: { color: '#FFFFFF', fontSize: 14, fontWeight: '500' },
  textoIA: { color: '#1B5E20', fontSize: 14, lineHeight: 20 },
  loadingBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10 },
  loadingText: { color: '#3E2723', fontSize: 13, fontStyle: 'italic' },
  
  inputContainer: { 
    flexDirection: 'row', 
    padding: 12, 
    backgroundColor: '#FFFFFF', 
    borderTopWidth: 1, 
    borderColor: '#C5E1A5', 
    gap: 8,
    alignItems: 'center'
  },
  input: { 
    flex: 1, 
    backgroundColor: '#F1F8E9', 
    borderRadius: 8, 
    paddingHorizontal: 12, 
    height: 44, 
    color: '#1B5E20',
    fontSize: 14,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {})
  },
  btnEnviar: { 
    backgroundColor: '#4E342E', 
    paddingHorizontal: 18, 
    height: 44,
    justifyContent: 'center', 
    alignItems: 'center', 
    borderRadius: 8,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {})
  },
  btnDesabilitado: {
    backgroundColor: '#A1887F',
    ...(Platform.OS === 'web' ? { cursor: 'not-allowed' } : {})
  },
  btnEnviarTexto: { color: '#FFFFFF', fontWeight: 'bold' }
});