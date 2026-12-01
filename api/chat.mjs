const instruction = `Você é o ReChat, um guia amigável de reciclagem. Responda em português do Brasil.
Ajude com reciclagem, reuso, descarte correto e redução de resíduos. Dê instruções práticas
e sugestões de desafios quando apropriado. Se as regras dependerem da cidade, peça a localização
e indique como consultar a prefeitura ou o serviço de coleta. Não invente endereços ou links.`;

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Envie um JSON válido.' }, { status: 400 });
  }

  const { messages } = payload ?? {};
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 9
    || messages.length % 2 === 0
    || messages.some((entry, index) => entry?.role !== (index % 2 === 0 ? 'user' : 'model')
      || typeof entry.text !== 'string' || !entry.text.trim()
      || entry.text.length > (entry.role === 'user' ? 1500 : 12000))) {
    return Response.json({ error: 'A conversa precisa terminar com uma pergunta válida.' }, { status: 400 });
  }

  const key = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.1-flash-lite';
  if (!key || !/^gemini-[a-z0-9.-]+$/.test(model)) {
    return Response.json({ error: 'O ReChat está aguardando configuração.' }, { status: 503 });
  }

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instruction }] },
          contents: messages.map(({ role, text }) => ({ role, parts: [{ text: text.trim() }] })),
          generationConfig: { maxOutputTokens: 1024 },
        }),
        signal: AbortSignal.timeout(20000),
      },
    );

    if (upstream.status === 429) {
      return Response.json({ error: 'Limite de uso atingido. Tente novamente mais tarde.' }, { status: 429 });
    }
    if (!upstream.ok) {
      console.error('ReChat Gemini HTTP status:', upstream.status);
      return Response.json({ error: 'O ReChat está temporariamente indisponível.' }, { status: 502 });
    }

    const result = await upstream.json();
    const reply = result.candidates?.[0]?.content?.parts
      ?.filter(part => !part.thought && typeof part.text === 'string')
      .map(part => part.text).join('').trim().slice(0, 12000);
    if (!reply) {
      return Response.json({ error: 'Sem resposta para essa pergunta. Tente reformulá-la.' }, { status: 422 });
    }
    return Response.json({ reply });
  } catch (error) {
    const timedOut = error.name === 'TimeoutError';
    return Response.json({ error: 'Falha na conexão com o ReChat. Tente novamente.' },
      { status: timedOut ? 504 : 502 });
  }
}
