import React, { useMemo, useState } from 'react';
import { Flame, Heart, RotateCcw, Shield, Sparkles, Volume2 } from 'lucide-react';
import { type TargetLevel, useApp } from '../../context/AppContext';
import { HIRAGANA_LIST } from '../../data/kanaData';
import { KOTOBA_LIST } from '../../data/kotobaData';
import { PARTICLE_EXERCISES } from '../../data/bunpouData';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { KaijuGodzillaMascot, NekoSamuraiMascot } from '../mascots/JapaneseMascots';

interface BattleQuestion {
  id: string;
  tag: string;
  prompt: string;
  japanese: string;
  kana: string;
  romaji: string;
  options: string[];
  correctIndex: number;
  explain: string;
}

function buildQuestionsForLevel(level: TargetLevel): BattleQuestion[] {
  if (level === 'KANA') {
    return HIRAGANA_LIST.slice(0, 10).map((k, idx) => {
      const others = HIRAGANA_LIST.filter((x) => x.romaji !== k.romaji)
        .slice(idx, idx + 3)
        .map((x) => x.romaji);
      const opts = [k.romaji, ...others].sort();
      return {
        id: `b-kana-${k.char}`,
        tag: 'KANA DASAR',
        prompt: 'Tebak bunyi huruf Hiragana ini untuk menyerang Kaiju!',
        japanese: k.char,
        kana: k.char,
        romaji: '???',
        options: opts,
        correctIndex: opts.indexOf(k.romaji),
        explain: `Huruf 「${k.char}」 dibaca "${k.romaji}". ${k.tip}`,
      };
    });
  }

  const levelPool = KOTOBA_LIST.filter((k) =>
    level === 'N5' ? k.level === 'N5' : level === 'N4' ? k.level === 'N4' : k.level === 'JFT-A2'
  );
  const kotobaQs: BattleQuestion[] = levelPool.slice(0, 5).map((item, idx) => {
    const distractors = KOTOBA_LIST.filter((x) => x.id !== item.id)
      .slice(idx * 2, idx * 2 + 3)
      .map((x) => x.meaningId);
    const opts = [item.meaningId, ...distractors].sort();
    return {
      id: `b-kot-${item.id}`,
      tag: `KOTOBA ${item.level}`,
      prompt: 'Apa arti kata Bahasa Jepang ini?',
      japanese: item.kanji,
      kana: item.reading,
      romaji: item.romaji,
      options: opts,
      correctIndex: opts.indexOf(item.meaningId),
      explain: `「${item.kanji}」 (${item.romaji}) berarti "${item.meaningId}". Contoh: ${item.exampleJp}`,
    };
  });

  const particleQs: BattleQuestion[] = PARTICLE_EXERCISES.slice(0, 3).map((p) => ({
    id: `b-par-${p.id}`,
    tag: `PARTIKEL ${level}`,
    prompt: `Lengkapi partikel: ${p.sentenceBefore}（　）${p.sentenceAfter}`,
    japanese: `${p.sentenceBefore} ${p.correctParticle} ${p.sentenceAfter}`,
    kana: p.meaningId,
    romaji: p.romajiHint,
    options: p.options,
    correctIndex: p.options.indexOf(p.correctParticle),
    explain: p.explanationId,
  }));

  return [...kotobaQs, ...particleQs];
}

export const KaijuBattleModule: React.FC = () => {
  const { targetLevel, voiceGender, addXp, setActiveTab } = useApp();
  const questions = useMemo(() => buildQuestionsForLevel(targetLevel), [targetLevel]);

  const [qIdx, setQIdx] = useState(0);
  const [nekoHp, setNekoHp] = useState(100);
  const [kaijuHp, setKaijuHp] = useState(100);
  const [combo, setCombo] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [battleLog, setBattleLog] = useState('Neko Samurai siap! Jawab benar untuk mengalahkan Kaiju!');

  const currentQ = questions[qIdx % questions.length];
  const isFinished = kaijuHp <= 0 || nekoHp <= 0;
  const didWin = kaijuHp <= 0;

  const handleAnswer = (idx: number) => {
    if (pickedIdx !== null || isFinished) return;
    setPickedIdx(idx);
    const isRight = idx === currentQ.correctIndex;

    if (isRight) {
      const nextCombo = combo + 1;
      const dmg = nextCombo >= 3 ? 25 : 20;
      setCombo(nextCombo);
      setKaijuHp((hp) => Math.max(0, hp - dmg));
      setBattleLog(`SLASH! Serangan Neko berhasil (-${dmg} HP Kaiju). Combo x${nextCombo}!`);
      playFeedbackTone('correct');
      addXp(20);
    } else {
      setCombo(0);
      setNekoHp((hp) => Math.max(0, hp - 20));
      setBattleLog('AWAS! Semburan api Kaiju mengenai Neko (-20 HP).');
      playFeedbackTone('wrong');
    }
  };

  const handleNext = () => {
    setPickedIdx(null);
    setQIdx((i) => i + 1);
  };

  const handleRestart = () => {
    setQIdx(0);
    setNekoHp(100);
    setKaijuHp(100);
    setCombo(0);
    setPickedIdx(null);
    setBattleLog('Pertarungan baru dimulai! Ayo kalahkan Kaiju!');
  };

  return (
    <div className="space-y-5">
      {/* ARENA HEADER */}
      <div className="pop-card rounded-3xl p-5 bg-[#18181B] text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#D93829] text-white text-xs font-black flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              BOSS BATTLE · LEVEL {targetLevel}
            </span>
            {combo >= 2 && (
              <span className="px-2.5 py-1 rounded-lg bg-[#F2B705] text-[#18181B] text-xs font-black flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                COMBO x{combo}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="text-xs font-bold text-zinc-300 hover:text-white underline"
          >
            Kembali ke Mode Tutor
          </button>
        </div>

        {/* VS HEALTH BARS + MASCOTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          {/* NEKO SIDE */}
          <div className="p-3.5 rounded-2xl bg-[#252830] border-2 border-[#3B7A57] flex items-center gap-3">
            <NekoSamuraiMascot className="w-20 h-20 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-[#3B7A57]" aria-hidden="true" /> NEKO SAMURAI
                </span>
                <span className="font-mono-code text-[#3B7A57]">{nekoHp}/100 HP</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-black/50 border border-white/20 overflow-hidden">
                <div className="h-full bg-[#3B7A57] transition-all duration-300" style={{ width: `${nekoHp}%` }} />
              </div>
            </div>
          </div>

          {/* KAIJU SIDE */}
          <div className="p-3.5 rounded-2xl bg-[#252830] border-2 border-[#D93829] flex items-center gap-3">
            <KaijuGodzillaMascot className="w-20 h-20 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-[#D93829]" aria-hidden="true" /> KAIJU BOSS
                </span>
                <span className="font-mono-code text-[#F2B705]">{kaijuHp}/100 HP</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-black/50 border border-white/20 overflow-hidden">
                <div className="h-full bg-[#D93829] transition-all duration-300" style={{ width: `${kaijuHp}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 text-xs font-bold text-[#F2B705] text-center">{battleLog}</div>
      </div>

      {/* BATTLE CARD OR VICTORY/DEFEAT */}
      {isFinished ? (
        <div className="pop-card rounded-3xl p-8 text-center space-y-4 max-w-xl mx-auto">
          <div className="flex justify-center">
            {didWin ? <NekoSamuraiMascot className="w-32 h-32" /> : <KaijuGodzillaMascot className="w-32 h-32" />}
          </div>
          <div className="inline-block hanko-stamp px-3 py-1 text-lg rounded">
            {didWin ? '勝 MENANG!' : '挑 COBA LAGI'}
          </div>
          <h2 className="text-2xl font-black">
            {didWin ? 'Kaiju Berhasil Dikalahkan!' : 'Neko Kehabisan Tenaga!'}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {didWin
              ? `Hebat! Kamu menaklukkan tantangan Level ${targetLevel} dengan apik.`
              : 'Tidak apa-apa! Belajar bahasa Jepang butuh latihan berulang. Ayo tantang lagi!'}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black px-5 py-3 flex items-center gap-2 min-h-[46px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tantang Ulang</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="pop-btn rounded-xl bg-[#1E3A5F] text-white font-bold px-5 py-3 min-h-[46px]"
            >
              Lanjut Belajar Bersama Neko
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto pop-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-md bg-[#1E3A5F] text-white text-xs font-black">
              {currentQ.tag}
            </span>
            <button
              type="button"
              onClick={() => speakJapanese(currentQ.japanese, { gender: voiceGender })}
              className="pop-btn rounded-xl bg-[#D93829] text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[40px]"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Dengar Audio</span>
            </button>
          </div>

          <div className="text-center p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-1.5">
            <p className="text-xs font-bold text-[var(--ink-muted)]">{currentQ.prompt}</p>
            <div className="text-4xl sm:text-5xl font-jp font-black pt-1">{currentQ.japanese}</div>
            {currentQ.kana !== currentQ.japanese && (
              <div className="text-sm font-jp font-bold text-[#1E3A5F] dark:text-[#F2B705]">{currentQ.kana}</div>
            )}
            {currentQ.romaji !== '???' && (
              <div className="text-xs font-mono-code text-[var(--ink-muted)]">{currentQ.romaji}</div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const picked = pickedIdx === idx;
              const isRight = idx === currentQ.correctIndex;
              let btnStyle = 'bg-[var(--bg-card)]';
              if (pickedIdx !== null) {
                if (isRight) btnStyle = 'bg-[#3B7A57] text-white';
                else if (picked) btnStyle = 'bg-[#D93829] text-white';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={pickedIdx !== null}
                  onClick={() => handleAnswer(idx)}
                  className={`pop-btn rounded-2xl p-3.5 font-bold text-sm min-h-[52px] ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {pickedIdx !== null && (
            <div className="space-y-3 pt-1">
              <div className="p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[#F2B705]/20 text-xs font-bold">
                {currentQ.explain}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="w-full pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black py-3 min-h-[48px]"
              >
                Serangan Berikutnya
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
