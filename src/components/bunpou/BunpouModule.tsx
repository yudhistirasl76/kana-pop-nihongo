import React, { useState } from 'react';
import { CheckCircle2, Mic, Volume2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRAMMAR_PATTERNS, PARTICLE_EXERCISES, VERB_CONJUGATION_LIST } from '../../data/bunpouData';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { SkateGeishaMascot } from '../mascots/JapaneseMascots';
import { JapanesePhraseBlock } from '../common/JapanesePhraseBlock';

type ConjugationKey = 'jisho' | 'masu' | 'nai' | 'te' | 'ta' | 'kanou' | 'ikou';

const FORM_LABELS: Record<ConjugationKey, string> = {
  jisho: 'Jisho-kei (Kamus)',
  masu: 'Masu-kei (Sopan)',
  nai: 'Nai-kei (Negatif)',
  te: 'Te-kei (Sambung/Tolong)',
  ta: 'Ta-kei (Lampau)',
  kanou: 'Kanou-kei (Bisa)',
  ikou: 'Ikou-kei (Ajakan)',
};

export const BunpouModule: React.FC = () => {
  const { targetLevel, voiceGender, addXp, openPitchModal } = useApp();
  const [subTab, setSubTab] = useState<'patterns' | 'particles' | 'verbs'>('patterns');
  const [onlyMyLevel, setOnlyMyLevel] = useState(true);

  const visiblePatterns = React.useMemo(() => {
    if (!onlyMyLevel) return GRAMMAR_PATTERNS;
    const target = targetLevel === 'KANA' ? 'N5' : targetLevel;
    const matched = GRAMMAR_PATTERNS.filter((p) => p.level === target);
    return matched.length > 0 ? matched : GRAMMAR_PATTERNS;
  }, [onlyMyLevel, targetLevel]);

  // Particle Lab state
  const [particleIdx, setParticleIdx] = useState(0);
  const [pickedParticle, setPickedParticle] = useState<string | null>(null);
  const currentParticleEx = PARTICLE_EXERCISES[particleIdx % PARTICLE_EXERCISES.length];

  // Verb Conjugation Trainer state
  const [verbMode, setVerbMode] = useState<'matrix' | 'drill'>('matrix');
  const [drillVerbIdx, setDrillVerbIdx] = useState(0);
  const [drillTargetForm, setDrillTargetForm] = useState<ConjugationKey>('te');
  const [drillAnswer, setDrillAnswer] = useState('');
  const [drillFeedback, setDrillFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const drillVerb = VERB_CONJUGATION_LIST[drillVerbIdx % VERB_CONJUGATION_LIST.length];

  const handleCheckVerbDrill = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = drillVerb.forms[drillTargetForm];
    const clean = drillAnswer.trim();
    if (!clean) return;
    if (clean === expected) {
      setDrillFeedback({ ok: true, msg: `Tepat sekali! Bentuk ${FORM_LABELS[drillTargetForm]} dari ${drillVerb.dictForm} adalah ${expected}.` });
      playFeedbackTone('correct');
      addXp(15);
    } else {
      setDrillFeedback({ ok: false, msg: `Belum tepat. Jawaban yang benar adalah "${expected}".` });
      playFeedbackTone('wrong');
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER + SKATE GEISHA MASCOT */}
      <div className="pop-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F2B705]/20">
        <div className="flex items-center gap-4">
          <SkateGeishaMascot className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">Bunpou: Tata Bahasa, Partikel &amp; Kata Kerja</h1>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
              15 pola kalimat inti, laboratorium partikel interaktif, dan trainer konjugasi Golongan 1, 2, dan 3.
            </p>
          </div>
        </div>

        <div className="flex rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] p-0.5 shrink-0">
          {[
            { id: 'patterns' as const, label: '15 Pola Inti' },
            { id: 'particles' as const, label: 'Lab Partikel' },
            { id: 'verbs' as const, label: 'Kata Kerja' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold min-h-[38px] ${
                subTab === t.id ? 'bg-[#D93829] text-white' : 'text-[var(--ink-muted)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: 15 CORE GRAMMAR PATTERNS */}
      {subTab === 'patterns' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink-muted)]">
              Menampilkan {visiblePatterns.length} pola kalimat ({onlyMyLevel ? `Level ${targetLevel}` : 'Semua Level'})
            </span>
            <button
              type="button"
              onClick={() => setOnlyMyLevel((v) => !v)}
              className={`pop-btn rounded-xl px-3.5 py-1.5 text-xs font-extrabold min-h-[38px] ${
                onlyMyLevel ? 'bg-[#1E3A5F] text-white' : 'bg-[var(--bg-card)]'
              }`}
            >
              {onlyMyLevel ? `Fokus Level: ${targetLevel}` : 'Tampilkan Semua Level'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visiblePatterns.map((pat) => (
            <div key={pat.id} className="pop-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-[#1E3A5F] text-white text-[11px] font-black">
                  {pat.level}
                </span>
                <span className="text-xs font-bold text-[#3B7A57]">{pat.meaningId}</span>
              </div>
              <h2 className="font-extrabold text-base">{pat.title}</h2>
              <div className="p-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] font-jp font-black text-sm">
                {pat.formula}
              </div>
              <p className="text-xs text-[var(--ink-muted)]">{pat.explanationId}</p>
              <div className="text-xs font-semibold text-[#D93829]">Tips Kerja: {pat.workTip}</div>

              <div className="space-y-2.5 pt-1">
                {pat.examples.map((ex, i) => (
                  <JapanesePhraseBlock
                    key={i}
                    japanese={ex.jp}
                    kana={ex.reading}
                    indonesian={ex.id}
                    compact
                  />
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE PARTICLE LAB */}
      {subTab === 'particles' && (
        <div className="max-w-2xl mx-auto pop-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ink-muted)]">
            <span>Laboratorium Partikel Inti (wa, ga, o, ni, de, e, to, kara, made, no, mo)</span>
            <span className="font-mono-code">{(particleIdx % PARTICLE_EXERCISES.length) + 1} / {PARTICLE_EXERCISES.length}</span>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] text-center space-y-2">
            <div className="text-2xl sm:text-3xl font-jp font-black leading-relaxed">
              {currentParticleEx.sentenceBefore}
              <span className="inline-flex items-center justify-center mx-2 px-3 py-0.5 rounded-xl border-2 border-dashed border-[#D93829] bg-white text-[#D93829] min-w-[48px]">
                {pickedParticle || '？'}
              </span>
              {currentParticleEx.sentenceAfter}
            </div>
            <div className="text-xs font-mono-code text-[var(--ink-muted)]">{currentParticleEx.romajiHint}</div>
            <div className="text-sm font-bold text-[#1E3A5F] dark:text-[#F2B705]">{currentParticleEx.meaningId}</div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {currentParticleEx.options.map((opt) => {
              const isPicked = pickedParticle === opt;
              const isRight = opt === currentParticleEx.correctParticle;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setPickedParticle(opt);
                    playFeedbackTone(isRight ? 'correct' : 'wrong');
                    if (isRight) addXp(10);
                  }}
                  className={`pop-btn rounded-xl py-3 font-jp font-black text-xl min-h-[52px] ${
                    isPicked
                      ? isRight
                        ? 'bg-[#3B7A57] text-white'
                        : 'bg-[#D93829] text-white'
                      : 'bg-[var(--bg-card)]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {pickedParticle && (
            <div className="space-y-3">
              <div
                className={`p-3.5 rounded-xl border-2 text-xs font-semibold flex items-start gap-2 ${
                  pickedParticle === currentParticleEx.correctParticle
                    ? 'bg-[#3B7A57]/15 border-[#3B7A57]'
                    : 'bg-[#D93829]/15 border-[#D93829]'
                }`}
              >
                {pickedParticle === currentParticleEx.correctParticle ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3B7A57] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#D93829] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{currentParticleEx.explanationId}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setParticleIdx((i) => i + 1);
                  setPickedParticle(null);
                }}
                className="w-full pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black py-3 min-h-[48px]"
              >
                Latihan Partikel Berikutnya
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: VERB CONJUGATION MATRIX & DRILL */}
      {subTab === 'verbs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold text-base">Trainer Perubahan Bentuk Kata Kerja (10 Kata Kerja Inti)</h2>
            <div className="flex rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] p-0.5">
              <button
                type="button"
                onClick={() => setVerbMode('matrix')}
                className={`px-3 py-1 rounded-lg text-xs font-extrabold min-h-[36px] ${
                  verbMode === 'matrix' ? 'bg-[#1E3A5F] text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                Matriks Lengkap
              </button>
              <button
                type="button"
                onClick={() => setVerbMode('drill')}
                className={`px-3 py-1 rounded-lg text-xs font-extrabold min-h-[36px] ${
                  verbMode === 'drill' ? 'bg-[#1E3A5F] text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                Mode Dril Cepat
              </button>
            </div>
          </div>

          {verbMode === 'matrix' ? (
            <div className="pop-card rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#18181B] text-white text-xs">
                    <th className="p-3">Kata Kerja</th>
                    <th className="p-3">Golongan</th>
                    <th className="p-3">Masu-kei</th>
                    <th className="p-3">Nai-kei</th>
                    <th className="p-3">Te-kei</th>
                    <th className="p-3">Ta-kei</th>
                    <th className="p-3">Kanou-kei</th>
                    <th className="p-3">Ikou-kei</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700 text-xs font-jp">
                  {VERB_CONJUGATION_LIST.map((v) => (
                    <tr key={v.id} className="hover:bg-[#F2B705]/10">
                      <td className="p-3 font-sans">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakJapanese(v.forms.masu, { gender: voiceGender })}
                            className="font-jp font-black text-sm hover:text-[#D93829] flex items-center gap-1"
                            aria-label={`Putar kata kerja ${v.dictForm}`}
                          >
                            <span>{v.dictForm}</span>
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openPitchModal({
                                text: v.forms.masu,
                                reading: v.forms.masu,
                                romaji: v.forms.masu,
                                pitchType: 'Heiban',
                                pitchCurve: [0.35, 0.8, 0.8, 0.45],
                              })
                            }
                            className="p-1 rounded bg-[#F2B705] text-[#18181B]"
                            aria-label={`Shadowing ${v.dictForm}`}
                          >
                            <Mic className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-[11px] text-[var(--ink-muted)]">{v.meaningId}</span>
                      </td>
                      <td className="p-3 font-sans font-bold text-[11px]">{v.group}</td>
                      <td className="p-3 font-bold">{v.forms.masu}</td>
                      <td className="p-3">{v.forms.nai}</td>
                      <td className="p-3 font-bold text-[#D93829]">{v.forms.te}</td>
                      <td className="p-3">{v.forms.ta}</td>
                      <td className="p-3">{v.forms.kanou}</td>
                      <td className="p-3">{v.forms.ikou}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="max-w-lg mx-auto pop-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="px-2 py-0.5 rounded bg-[#1E3A5F] text-white">{drillVerb.group}</span>
                <select
                  aria-label="Pilih bentuk target konjugasi"
                  value={drillTargetForm}
                  onChange={(e) => {
                    setDrillTargetForm(e.target.value as ConjugationKey);
                    setDrillFeedback(null);
                  }}
                  className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs font-bold"
                >
                  {(Object.keys(FORM_LABELS) as ConjugationKey[]).map((k) => (
                    <option key={k} value={k}>{FORM_LABELS[k]}</option>
                  ))}
                </select>
              </div>

              <div className="text-center py-4 space-y-1">
                <div className="text-4xl font-jp font-black">{drillVerb.dictForm} ({drillVerb.reading})</div>
                <div className="text-sm font-bold text-[var(--ink-muted)]">Arti: {drillVerb.meaningId}</div>
              </div>

              <form onSubmit={handleCheckVerbDrill} className="space-y-3">
                <label htmlFor="verb-drill-input" className="block text-xs font-extrabold">
                  Ubah ke bentuk {FORM_LABELS[drillTargetForm]} (dalam Hiragana):
                </label>
                <input
                  id="verb-drill-input"
                  type="text"
                  value={drillAnswer}
                  onChange={(e) => setDrillAnswer(e.target.value)}
                  placeholder="Contoh: かいて"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] font-jp text-base"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 pop-btn rounded-xl bg-[#3B7A57] text-white font-extrabold py-2.5 min-h-[44px]"
                  >
                    Periksa Jawaban
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillVerbIdx((i) => i + 1);
                      setDrillAnswer('');
                      setDrillFeedback(null);
                    }}
                    className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-extrabold px-4 py-2.5 min-h-[44px]"
                  >
                    Kata Lain
                  </button>
                </div>
              </form>

              {drillFeedback && (
                <div
                  className={`p-3 rounded-xl border-2 text-xs font-bold ${
                    drillFeedback.ok ? 'bg-[#3B7A57]/15 border-[#3B7A57]' : 'bg-[#D93829]/15 border-[#D93829]'
                  }`}
                >
                  {drillFeedback.msg}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
