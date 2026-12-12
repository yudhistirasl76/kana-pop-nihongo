export interface Env {
  GEMINI_API_KEY: string;
  ELEVENLABS_API_KEY?: string;
  ELEVENLABS_VOICE_ID_MALE?: string;
  ELEVENLABS_VOICE_ID_FEMALE?: string;
  ALLOWED_ORIGIN?: string;
}

const GEMINI_MODEL = 'gemini-2.5-flash';

function corsHeaders(origin: string | null, env: Env) {
  const allowed = env.ALLOWED_ORIGIN || '*';
  return {
    'Access-Control-Allow-Origin': allowed === '*' ? '*' : origin || allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

async function callGemini(apiKey: string, contents: unknown[], systemInstruction?: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
  const body: Record<string, unknown> = {
    contents,
    generationConfig: {
      temperature: 0.4,
      responseMimeType: 'application/json',
    },
  };
  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API Error (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  return JSON.parse(rawText);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin');
    const headers = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/health') {
      return Response.json({ ok: true, service: 'kana-pop-gemini-proxy' }, { headers });
    }

    if (request.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405, headers });
    }

    if (url.pathname === '/api/tts') {
      if (!env.ELEVENLABS_API_KEY) {
        return Response.json({ error: 'ELEVENLABS_API_KEY is not configured' }, { status: 501, headers });
      }
      try {
        const { text, gender } = (await request.json()) as { text?: string; gender?: 'male' | 'female' };
        if (!text || !text.trim()) {
          return Response.json({ error: 'Text is required' }, { status: 400, headers });
        }

        // Default ElevenLabs multilingual voices: mature baritone male (George) & clear natural female
        const voiceId =
          gender === 'male'
            ? env.ELEVENLABS_VOICE_ID_MALE || 'JBFqnCBsd6RMkjVDRZzb'
            : env.ELEVENLABS_VOICE_ID_FEMALE || 'EXAVITQu4vr4xnSDxMaL';

        const ttsRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
          method: 'POST',
          headers: {
            'xi-api-key': env.ELEVENLABS_API_KEY,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: text.trim(),
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.78,
              similarity_boost: 0.82,
              style: 0.08,
              use_speaker_boost: true,
            },
          }),
        });

        if (!ttsRes.ok) {
          const errText = await ttsRes.text();
          return Response.json({ error: `ElevenLabs error (${ttsRes.status}): ${errText}` }, { status: ttsRes.status, headers });
        }

        return new Response(ttsRes.body, {
          status: 200,
          headers: {
            ...headers,
            'Content-Type': 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400',
          },
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'TTS error';
        return Response.json({ error: message }, { status: 500, headers });
      }
    }

    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: 'GEMINI_API_KEY is not configured' }, { status: 500, headers });
    }

    try {
      const payload = (await request.json()) as Record<string, unknown>;

      if (url.pathname === '/api/ai/check-grammar') {
        const { sentence, targetPattern, meaningHint } = payload as {
          sentence: string;
          targetPattern: string;
          meaningHint?: string;
        };

        const result = await callGemini(
          env.GEMINI_API_KEY,
          [
            {
              role: 'user',
              parts: [
                {
                  text: `Periksa kalimat bahasa Jepang berikut untuk pelajar Indonesia (JLPT N5/N4/JFT-Basic A2).
Pola target: ${targetPattern}
Kalimat pelajar: ${sentence}
${meaningHint ? `Maksud yang ingin disampaikan: ${meaningHint}` : ''}

Balas dalam JSON valid dengan skema:
{
  "isCorrect": boolean,
  "score": number (0-100),
  "correctedSentence": string,
  "particleAnalysis": string (penjelasan partikel dan tata bahasa dalam Bahasa Indonesia yang jelas dan ramah),
  "naturalTip": string (tips praktis pemakaian di Jepang)
}`,
                },
              ],
            },
          ],
          'Kamu adalah guru senior Bahasa Jepang untuk pelajar Indonesia. Berikan koreksi akurat, sopan, dan ringkas dalam Bahasa Indonesia.'
        );

        return Response.json(result, { headers });
      }

      if (url.pathname === '/api/ai/pronunciation') {
        const { targetText, targetReading, spokenTranscript, pitchPattern, audioBase64, mimeType } = payload as {
          targetText: string;
          targetReading: string;
          spokenTranscript?: string;
          pitchPattern?: string;
          audioBase64?: string;
          mimeType?: string;
        };

        const parts: Array<Record<string, unknown>> = [
          {
            text: `Evaluasi pelafalan dan pitch accent bahasa Jepang pelajar Indonesia.
Target kalimat/kata: ${targetText} (${targetReading})
Pola pitch target: ${pitchPattern || 'Heiban/Standar'}
${spokenTranscript ? `Transkrip suara pelajar: ${spokenTranscript}` : ''}

Balas dalam JSON valid:
{
  "similarityScore": number (0-100),
  "feedback": string (dalam Bahasa Indonesia, spesifik menyebut suku kata/mora yang perlu diperhatikan),
  "moraBreakdown": [{ "mora": string, "status": "ok" | "check", "note": string }]
}`,
          },
        ];

        if (audioBase64 && mimeType) {
          parts.push({
            inlineData: {
              mimeType,
              data: audioBase64,
            },
          });
        }

        const result = await callGemini(env.GEMINI_API_KEY, [{ role: 'user', parts }]);
        return Response.json(result, { headers });
      }

      if (url.pathname === '/api/ai/kaiwa-roleplay') {
        const { scenarioTitle, history, userMessage, level } = payload as {
          scenarioTitle: string;
          history: Array<{ role: string; text: string }>;
          userMessage: string;
          level?: string;
        };

        const result = await callGemini(
          env.GEMINI_API_KEY,
          [
            {
              role: 'user',
              parts: [
                {
                  text: `Skenario Roleplay Kaiwa (${level || 'N5/JFT-A2'}): ${scenarioTitle}
Riwayat percakapan: ${JSON.stringify(history)}
Balasan pelajar: ${userMessage}

Balas sebagai lawan bicara Jepang yang alami sekaligus beri koreksi singkat jika ada kesalahan partikel/kesopanan.
Balas dalam JSON valid:
{
  "replyJapanese": string,
  "replyRomaji": string,
  "replyIndonesian": string,
  "similarityScore": number (60-100),
  "correctionNote": string (dalam Bahasa Indonesia, kosongkan atau beri pujian jika sudah tepat)
}`,
                },
              ],
            },
          ],
          'Kamu adalah partner percakapan Bahasa Jepang (senpai/kasir/staf klinik/rekan kerja) yang sabar untuk pelajar Indonesia.'
        );

        return Response.json(result, { headers });
      }

      return Response.json({ error: 'Endpoint not found' }, { status: 404, headers });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      return Response.json({ error: message }, { status: 500, headers });
    }
  },
};
