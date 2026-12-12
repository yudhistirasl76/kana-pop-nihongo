import React, { useState } from 'react';
import { Eye, EyeOff, Mic, Play, Send, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CHOUKAI_EXERCISES, DOKKAI_STORIES, type DokkaiToken, KAIWA_SCENARIOS } from '../../data/skillsData';
import { sendKaiwaRoleplayWithAI } from '../../lib/aiClient';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { TakoyakiOctopusMascot } from '../mascots/JapaneseMascots';
import { JapanesePhraseBlock } from '../common/JapanesePhraseBlock';

interface ChatBubble {
  id: string;
  sender: 'partner' | 'user';
  jp: string;
  romaji?: string;
  idText?: string;
  score?: number;
  note?: string;
}

export const SkillsModule: React.FC = () => {
  const { voiceGender, addXp, openPitchModal } = useApp();
  const [skillTab, setSkillTab] = useState<'choukai' | 'kaiwa' | 'dokkai'>('choukai');

  // CHOUKAI state
  const [choukaiIdx, setChoukaiIdx] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1 | 1.25>(1);
  const [choukaiAnswer, setChoukaiAnswer] = useState<number | null>(null);
  const [playingChoukai, setPlayingChoukai] = useState(false);
  const activeChoukai = CHOUKAI_EXERCISES[choukaiIdx % CHOUKAI_EXERCISES.length];

  // KAIWA state
  const [kaiwaIdx, setKaiwaIdx] = useState(0);
  const activeKaiwa = KAIWA_SCENARIOS[kaiwaIdx % KAIWA_SCENARIOS.length];
  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'init',
      sender: 'partner',
      jp: KAIWA_SCENARIOS[0].openingJp,
      romaji: KAIWA_SCENARIOS[0].openingRomaji,
      idText: KAIWA_SCENARIOS[0].openingId,
    },
  ]);
  const [kaiwaInput, setKaiwaInput] = useState('');
  const [sendingKaiwa, setSendingKaiwa] = useState(false);

  const selectKaiwaScenario = (idx: number) => {
    setKaiwaIdx(idx);
    const sc = KAIWA_SCENARIOS[idx];
    setMessages([
      {
        id: `init-${sc.id}`,
        sender: 'partner',
        jp: sc.openingJp,
        romaji: sc.openingRomaji,
        idText: sc.openingId,
      },
    ]);
  };

  const handleSendKaiwa = async (textToSend: string) => {
    if (!textToSend.trim() || sendingKaiwa) return;
    const userMsg: ChatBubble = { id: `u-${Date.now()}`, sender: 'user', jp: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setKaiwaInput('');
    setSendingKaiwa(true);

    const res = await sendKaiwaRoleplayWithAI({
      scenarioTitle: activeKaiwa.title,
      history: messages.map((m) => ({ role: m.sender, text: m.jp })),
      userMessage: textToSend,
      level: activeKaiwa.level,
    });

    setMessages((prev) => [
      ...prev.slice(0, -1),
      { ...userMsg, score: res.similarityScore, note: res.correctionNote },
      {
        id: `p-${Date.now()}`,
        sender: 'partner',
        jp: res.replyJapanese,
        romaji: res.replyRomaji,
        idText: res.replyIndonesian,
      },
    ]);
    setSendingKaiwa(false);
    speakJapanese(res.replyJapanese, { gender: voiceGender });
    addXp(20);
  };

  // DOKKAI state
  const [dokkaiIdx, setDokkaiIdx] = useState(0);
  const [showFurigana, setShowFurigana] = useState(true);
  const [selectedToken, setSelectedToken] = useState<DokkaiToken | null>(null);
  const [dokkaiAnswer, setDokkaiAnswer] = useState<number | null>(null);
  const activeDokkai = DOKKAI_STORIES[dokkaiIdx % DOKKAI_STORIES.length];

  return (
    <div className="space-y-5">
      {/* HEADER + TAKOYAKI OCTOPUS MASCOT */}
      <div className="pop-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#1E3A5F] text-white">
        <div className="flex items-center gap-4">
          <TakoyakiOctopusMascot className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">Modul 4 Keterampilan Ujian</h1>
            <p className="text-xs sm:text-sm text-white/85">
              Choukai (Mendengarkan), Kaiwa (Roleplay AI), dan Dokkai (Membaca gaya Tadoku &amp; JFT-A2).
            </p>
          </div>
        </div>

        <div className="flex rounded-xl border-2 border-[#18181B] bg-[var(--bg-card)] text-[var(--ink-primary)] p-0.5 shrink-0">
          {[
            { id: 'choukai' as const, label: 'Choukai' },
            { id: 'kaiwa' as const, label: 'Kaiwa AI' },
            { id: 'dokkai' as const, label: 'Dokkai' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSkillTab(t.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold min-h-[38px] ${
                skillTab === t.id ? 'bg-[#F2B705] text-[#18181B]' : 'text-[var(--ink-muted)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. CHOUKAI */}
      {skillTab === 'choukai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2.5">
            {CHOUKAI_EXERCISES.map((ex, i) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setChoukaiIdx(i);
                  setChoukaiAnswer(null);
                }}
                className={`w-full pop-card rounded-2xl p-4 text-left ${
                  choukaiIdx === i ? 'bg-[#F2B705]/25' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2 py-0.5 rounded bg-[#1E3A5F] text-white">
                  {ex.level}
                </span>
                <div className="font-extrabold text-sm mt-1.5">{ex.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 pop-card rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-extrabold text-lg">{activeChoukai.title}</h2>
              <div className="flex items-center gap-1.5">
                {([0.75, 1, 1.25] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] text-xs font-mono-code font-bold min-h-[36px] ${
                      playbackRate === rate ? 'bg-[#F2B705] text-[#18181B]' : 'bg-[var(--bg-canvas)]'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* Audio Player with Waveform Bars */}
            <div className="p-4 rounded-2xl border-2 border-[var(--border-ink)] bg-[#18181B] text-white flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  speakJapanese(activeChoukai.audioText, {
                    gender: voiceGender || activeChoukai.speakerGender,
                    rate: playbackRate,
                    onStart: () => setPlayingChoukai(true),
                    onEnd: () => setPlayingChoukai(false),
                  })
                }
                className="w-12 h-12 rounded-full bg-[#F2B705] text-[#18181B] flex items-center justify-center shrink-0 border-2 border-white"
                aria-label="Putar audio Choukai"
              >
                <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
              </button>
              <div className="flex-1 flex items-center gap-1 h-10 overflow-hidden" aria-hidden="true">
                {[40, 75, 50, 90, 65, 85, 45, 70, 95, 55, 80, 60, 75, 40, 88, 52].map((h, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 rounded-full transition-all ${
                      playingChoukai ? 'bg-[#F2B705] animate-pulse' : 'bg-zinc-600'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="font-extrabold text-sm">{activeChoukai.question}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeChoukai.options.map((opt, idx) => {
                  const picked = choukaiAnswer === idx;
                  const right = idx === activeChoukai.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setChoukaiAnswer(idx);
                        playFeedbackTone(right ? 'correct' : 'wrong');
                        if (right) addXp(15);
                      }}
                      className={`pop-btn rounded-xl p-3 text-left text-xs font-bold min-h-[48px] ${
                        picked
                          ? right
                            ? 'bg-[#3B7A57] text-white'
                            : 'bg-[#D93829] text-white'
                          : 'bg-[var(--bg-canvas)]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {choukaiAnswer !== null && (
              <div className="p-4 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-2 text-xs">
                <div className="font-extrabold text-[#3B7A57]">Transkrip &amp; Pembahasan:</div>
                <pre className="whitespace-pre-wrap font-jp font-bold">{activeChoukai.transcriptJp}</pre>
                <pre className="whitespace-pre-wrap text-[var(--ink-muted)]">{activeChoukai.transcriptId}</pre>
                <p className="font-semibold pt-1">{activeChoukai.explanationId}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. KAIWA ROLEPLAY AI */}
      {skillTab === 'kaiwa' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2.5">
            {KAIWA_SCENARIOS.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => selectKaiwaScenario(i)}
                className={`w-full pop-card rounded-2xl p-4 text-left ${
                  kaiwaIdx === i ? 'bg-[#F2B705]/25' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2 py-0.5 rounded bg-[#D93829] text-white">
                  {sc.level}
                </span>
                <div className="font-extrabold text-sm mt-1.5">{sc.title}</div>
                <div className="text-xs text-[var(--ink-muted)] mt-0.5">{sc.partnerRole}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 pop-card rounded-3xl p-5 flex flex-col justify-between min-h-[460px]">
            <div className="pb-3 border-b-2 border-[var(--border-ink)]">
              <div className="font-extrabold text-base">{activeKaiwa.title}</div>
              <div className="text-xs text-[var(--ink-muted)]">{activeKaiwa.situationId}</div>
            </div>

            <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-[300px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 border-2 border-[#18181B] space-y-1.5 ${
                      m.sender === 'partner'
                        ? 'bg-[#3B7A57] text-white'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-jp font-bold">{m.jp}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakJapanese(m.jp, { gender: voiceGender })}
                          className="p-1.5 rounded-lg bg-black/15"
                          aria-label="Putar pesan suara"
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openPitchModal({
                              text: m.jp,
                              reading: m.jp,
                              romaji: m.romaji || m.jp,
                              pitchType: 'Heiban',
                              pitchCurve: [0.35, 0.8, 0.8, 0.45, 0.3],
                            })
                          }
                          className="p-1.5 rounded-lg bg-[#F2B705] text-[#18181B]"
                          aria-label="Shadowing kalimat ini"
                        >
                          <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    {m.romaji && <div className="text-[11px] font-mono-code opacity-85">{m.romaji}</div>}
                    {m.idText && <div className="text-xs opacity-95">{m.idText}</div>}
                  </div>
                  {m.score !== undefined && (
                    <div className="text-[11px] font-bold text-[#3B7A57] mt-1">
                      Skor kealamian: {m.score}% {m.note ? `· ${m.note}` : ''}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t-2 border-[var(--border-ink)] space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {activeKaiwa.suggestedReplies.map((rep, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendKaiwa(rep.jp)}
                    className="px-3 py-1.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs font-jp font-bold hover:bg-[#F2B705]/25"
                  >
                    {rep.jp}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendKaiwa(kaiwaInput);
                }}
                className="flex gap-2"
              >
                <label htmlFor="kaiwa-reply" className="sr-only">Balas percakapan</label>
                <input
                  id="kaiwa-reply"
                  type="text"
                  value={kaiwaInput}
                  onChange={(e) => setKaiwaInput(e.target.value)}
                  placeholder="Ketik balasan atau pilih saran cepat di atas..."
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm font-jp"
                />
                <button
                  type="button"
                  onClick={() => handleSendKaiwa(activeKaiwa.suggestedReplies[0].jp)}
                  className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] px-3 py-2.5 min-h-[44px]"
                  aria-label="Jawab dengan suara cepat"
                >
                  <Mic className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="submit"
                  disabled={sendingKaiwa}
                  className="pop-btn rounded-xl bg-[#D93829] text-white px-4 py-2.5 font-bold text-sm flex items-center gap-1.5 min-h-[44px]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{sendingKaiwa ? '...' : 'Kirim'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 3. DOKKAI (TADOKU + TAP-PER-WORD DICTIONARY) */}
      {skillTab === 'dokkai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2.5">
            {DOKKAI_STORIES.map((st, i) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setDokkaiIdx(i);
                  setSelectedToken(null);
                  setDokkaiAnswer(null);
                }}
                className={`w-full pop-card rounded-2xl p-4 text-left ${
                  dokkaiIdx === i ? 'bg-[#F2B705]/25' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2 py-0.5 rounded bg-[#3B7A57] text-white">
                  {st.level}
                </span>
                <div className="font-extrabold text-sm mt-1.5">{st.title}</div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{st.sourceStyle}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 pop-card rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-extrabold text-lg">{activeDokkai.title}</h2>
                <p className="text-xs text-[var(--ink-muted)]">Ketuk kata mana saja untuk melihat arti &amp; jenis katanya.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowFurigana((v) => !v)}
                className="pop-btn rounded-xl bg-[var(--bg-canvas)] px-3 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[40px]"
              >
                {showFurigana ? <Eye className="w-4 h-4" aria-hidden="true" /> : <EyeOff className="w-4 h-4" aria-hidden="true" />}
                <span>Furigana: {showFurigana ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div className="p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-4 leading-loose">
              {activeDokkai.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="flex flex-wrap items-end gap-y-2 text-lg sm:text-xl font-jp">
                  {para.map((tok, tIdx) => (
                    <button
                      key={tIdx}
                      type="button"
                      onClick={() => {
                        setSelectedToken(tok);
                        if (tok.reading) speakJapanese(tok.surface, { gender: voiceGender });
                      }}
                      className={`px-1 rounded hover:bg-[#F2B705]/40 transition-colors inline-flex flex-col items-center ${
                        selectedToken === tok ? 'bg-[#F2B705]/60 underline decoration-2' : ''
                      }`}
                    >
                      {showFurigana && tok.reading && tok.reading !== tok.surface && (
                        <span className="text-[10px] leading-none text-[#D93829] font-bold">{tok.reading}</span>
                      )}
                      <span>{tok.surface}</span>
                    </button>
                  ))}
                </p>
              ))}
            </div>

            {selectedToken && selectedToken.reading && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                  Kamus Ketuk ({selectedToken.pos})
                </div>
                <JapanesePhraseBlock
                  japanese={selectedToken.surface}
                  kana={selectedToken.reading}
                  indonesian={selectedToken.meaningId}
                  compact
                />
              </div>
            )}

            <div className="space-y-3 pt-2 border-t-2 border-[var(--border-ink)]">
              <div className="font-extrabold text-sm">{activeDokkai.question}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeDokkai.options.map((opt, idx) => {
                  const picked = dokkaiAnswer === idx;
                  const right = idx === activeDokkai.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setDokkaiAnswer(idx);
                        playFeedbackTone(right ? 'correct' : 'wrong');
                        if (right) addXp(15);
                      }}
                      className={`pop-btn rounded-xl p-3 text-left text-xs font-bold min-h-[48px] ${
                        picked
                          ? right
                            ? 'bg-[#3B7A57] text-white'
                            : 'bg-[#D93829] text-white'
                          : 'bg-[var(--bg-canvas)]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {dokkaiAnswer !== null && (
                <p className="text-xs font-semibold text-[#3B7A57]">{activeDokkai.explanationId}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
