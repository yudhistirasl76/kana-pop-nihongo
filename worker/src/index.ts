export interface Env {
  GEMINI_API_KEY: string;
  GOOGLE_TTS_API_KEY?: string;
  ELEVENLABS_API_KEY?: string;
  ELEVENLABS_VOICE_ID_MALE?: string;
  ELEVENLABS_VOICE_ID_FEMALE?: string;
  ALLOWED_ORIGIN?: string;
}

const GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';

function corsHeaders(origin: string | null, env: Env) {
  const allowed = env.ALLOWED_ORIGIN || '*';
  return {
    'Access-Control-Allow-Origin': allowed === '*' ? '*' : origin || allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function wrapPcmAsWav(pcmData: Uint8Array, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): Uint8Array {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const wav = new Uint8Array(44 + pcmData.length);
  const view = new DataView(wav.buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      wav[offset + i] = str.charCodeAt(i);
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmData.length, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmData.length, true);
  wav.set(pcmData, 44);
  return wav;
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

async function synthesizeWithGeminiTts(
  apiKey: string,
  text: string,
  gender: 'male' | 'female'
): Promise<{ bytes: Uint8Array; contentType: string }> {
  const voiceName = gender === 'male' ? 'Charon' : 'Aoede';
  const stylePrompt =
    gender === 'male'
      ? `Speak this Japanese text naturally in a deep, resonant, authoritative, mature 50-year-old Japanese man's baritone voice: ${text}`
      : `Speak this Japanese text naturally in a warm, clear, adult Japanese woman's voice: ${text}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: stylePrompt }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName,
            },
          },
        },
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini TTS Error (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ inlineData?: { mimeType?: string; data?: string } }>;
      };
    }>;
  };

  const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
  if (!inline?.data) {
    throw new Error('Gemini TTS returned no audio data');
  }

  const rawBytes = base64ToUint8Array(inline.data);
  const mime = (inline.mimeType || '').toLowerCase();

  if (mime.includes('l16') || mime.includes('pcm')) {
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    return { bytes: wrapPcmAsWav(rawBytes, sampleRate), contentType: 'audio/wav' };
  }

  return { bytes: rawBytes, contentType: inline.mimeType || 'audio/wav' };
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
      try {
        const { text, gender = 'female' } = (await request.json()) as {
          text?: string;
          gender?: 'male' | 'female';
        };
        if (!text || !text.trim()) {
          return Response.json({ error: 'Text is required' }, { status: 400, headers });
        }

        const cleanText = text.trim();

        // 1. Google Cloud Neural2 TTS if GOOGLE_TTS_API_KEY is configured
        if (env.GOOGLE_TTS_API_KEY) {
          const gRes = await fetch(
            `https://texttospeech.googleapis.com/v1/text:synthesize?key=${env.GOOGLE_TTS_API_KEY}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                input: { text: cleanText },
                voice: {
                  languageCode: 'ja-JP',
                  name: gender === 'male' ? 'ja-JP-Neural2-D' : 'ja-JP-Neural2-B',
                },
                audioConfig: {
                  audioEncoding: 'MP3',
                  pitch: gender === 'male' ? -4.0 : -1.0,
                  speakingRate: gender === 'male' ? 0.92 : 0.95,
                },
              }),
            }
          );
          if (gRes.ok) {
            const gData = (await gRes.json()) as { audioContent?: string };
            if (gData.audioContent) {
              const mp3Bytes = base64ToUint8Array(gData.audioContent);
              return new Response(mp3Bytes, {
                status: 200,
                headers: {
                  ...headers,
                  'Content-Type': 'audio/mpeg',
                  'Cache-Control': 'public, max-age=86400',
                },
              });
            }
          }
        }

        // 2. Gemini 2.5 Flash Native Audio (Charon for deep baritone male, Aoede for warm female)
        if (env.GEMINI_API_KEY) {
          const { bytes, contentType } = await synthesizeWithGeminiTts(env.GEMINI_API_KEY, cleanText, gender);
          return new Response(bytes, {
            status: 200,
            headers: {
              ...headers,
              'Content-Type': contentType,
              'Cache-Control': 'public, max-age=86400',
            },
          });
        }

        // 3. ElevenLabs fallback if configured
        if (env.ELEVENLABS_API_KEY) {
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
              text: cleanText,
              model_id: 'eleven_multilingual_v2',
              voice_settings: {
                stability: 0.78,
                similarity_boost: 0.82,
                style: 0.08,
                use_speaker_boost: true,
              },
            }),
          });

          if (ttsRes.ok) {
            return new Response(ttsRes.body, {
              status: 200,
              headers: {
                ...headers,
                'Content-Type': 'audio/mpeg',
                'Cache-Control': 'public, max-age=86400',
              },
            });
          }
        }

        return Response.json({ error: 'No TTS API key configured on Worker' }, { status: 501, headers });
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
