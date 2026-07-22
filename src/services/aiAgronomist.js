import { GoogleGenAI } from '@google/genai';

// Instancia o cliente usando a variável de ambiente do Expo
const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function perguntarAgronomo(pergunta, cultura = 'Horta') {
  if (!apiKey) {
    return 'Erro: Chave de API não encontrada. Verifique o arquivo .env e reinicie o servidor com "npx expo start -c".';
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: pergunta,
      config: {
        systemInstruction: 
          `Você é o "Agrônomo Plante e Colha Muito", um especialista agrícola experiente, prático e didático. ` +
          `O usuário está cultivando atualmente a cultura de: "${cultura}". ` +
          `Dê respostas focadas e práticas para o campo sobre manejo, solo, controle de pragas, adubação e irrigação. ` +
          `Mantenha o tom encorajador e amigável.`,
      },
    });

    return response.text || 'Não consegui obter uma resposta no momento.';
  } catch (error) {
    console.error('Erro na chamada à IA:', error);
    return 'Desculpe, tive um problema ao consultar as informações agrícolas. Tente novamente em instantes.';
  }
}