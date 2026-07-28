// src/services/aiAgronomist.js

export async function perguntarAgronomo(pergunta, cultura = 'Horta') {
  // 1. Busca a chave com prioridade para a convenção do Expo
  const apiKey = 
    process.env.EXPO_PUBLIC_GEMINI_API_KEY || 
    process.env.GEMINI_API_KEY || 
    process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    console.error('Chave do Gemini não configurada.');
    return 'Erro: Chave de API não encontrada. Verifique se EXPO_PUBLIC_GEMINI_API_KEY está configurada no seu arquivo .env ou no painel da Vercel.';
  }

  // 2. Endpoint usando o modelo Gemini 2.0 Flash oficial
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const promptSystem = 
    `Você é o "Agrônomo Plante e Colha Muito", um especialista agrícola experiente, prático e didático. ` +
    `O usuário está cultivando atualmente a cultura de: "${cultura}". ` +
    `Dê respostas focadas e práticas para o campo sobre manejo, solo, controle de pragas, adubação e irrigação. ` +
    `Mantenha o tom encorajador e amigável.`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: promptSystem }]
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: pergunta }]
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erro na resposta da API Gemini:', errorData);
      return 'Desculpe, a API do Gemini retornou um erro ao processar a pergunta. Verifique suas credenciais.';
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    return textResponse || 'Não consegui obter uma resposta no momento.';
  } catch (error) {
    console.error('Erro na chamada HTTP à IA:', error);
    return 'Desculpe, tive um problema ao conectar com o serviço agrícola. Tente novamente em instantes.';
  }
}