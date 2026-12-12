import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EXAM_PACKAGES } from '../../data/skillsData';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { DarumaStreakMascot } from '../mascots/JapaneseMascots';

type ExamId = 'JLPT_N5' | 'JLPT_N4' | 'JFT_BASIC_A2';

export const ExamModule: React.FC = () => {
  const { targetLevel, voiceGender, recordExamResult, completedExams } = useApp();
  const initialExam: ExamId =
    targetLevel === 'JFT-A2' ? 'JFT_BASIC_A2' : targetLevel === 'N4' ? 'JLPT_N4' : 'JLPT_N5';
  const [selectedExamId, setSelectedExamId] = useState<ExamId>(initialExam);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_PACKAGES[initialExam].durationMinutes * 60);

  const pkg = EXAM_PACKAGES[selectedExamId];

  useEffect(() => {
    if (!started || submitted) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          handleFinishExam();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted]);

  const startExam = (id: ExamId) => {
    setSelectedExamId(id);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(EXAM_PACKAGES[id].durationMinutes * 60);
    setStarted(true);
  };

  const handleFinishExam = () => {
    const correctCount = pkg.questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const ratio = correctCount / pkg.questions.length;
    const scaledScore = Math.round(ratio * pkg.maxScore);
    const passed = scaledScore >= pkg.passingScore;
    setSubmitted(true);
    recordExamResult(pkg.id, scaledScore, pkg.maxScore, passed);
    playFeedbackTone(passed ? 'correct' : 'stamp');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const correctCount = pkg.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scaledScore = Math.round((correctCount / pkg.questions.length) * pkg.maxScore);
  const passed = scaledScore >= pkg.passingScore;

  return (
    <div className="space-y-5">
      <div className="pop-card rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#D93829] text-white">
        <div className="flex items-center gap-4">
          <div className="bg-[#F6EFE2] rounded-2xl p-1.5 border-2 border-[#18181B]">
            <DarumaStreakMascot className="w-16 h-16" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black">Simulasi Tes Berpenilaian</h1>
            <p className="text-xs sm:text-sm text-white/90">
              JLPT N5, JLPT N4, &amp; JFT-Basic A2 (Skala 0-250, lulus &ge; 200) lengkap dengan pembahasan.
            </p>
          </div>
        </div>
        {started && !submitted && (
          <div className="px-4 py-2 rounded-xl bg-[#18181B] text-[#F2B705] font-mono-code font-black text-lg flex items-center gap-2">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        )}
      </div>

      {!started ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['JLPT_N5', 'JLPT_N4', 'JFT_BASIC_A2'] as ExamId[]).map((id) => {
              const p = EXAM_PACKAGES[id];
              return (
                <div key={id} className="pop-card rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#1E3A5F] text-white text-xs font-black">
                      Lulus &ge; {p.passingScore}/{p.maxScore}
                    </span>
                    <h2 className="font-extrabold text-lg">{p.title}</h2>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {p.questions.length} soal terpadu (Kosakata, Tata Bahasa, Dokkai, Choukai) · {p.durationMinutes} menit
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(id)}
                    className="w-full pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black py-2.5 text-sm min-h-[44px]"
                  >
                    Mulai Simulasi
                  </button>
                </div>
              );
            })}
          </div>

          {completedExams.length > 0 && (
            <div className="pop-card rounded-2xl p-5 space-y-2.5">
              <h3 className="font-extrabold text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D93829]" aria-hidden="true" />
                <span>Riwayat Skor Simulasi</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {completedExams.slice(0, 6).map((res, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-canvas)] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-extrabold">{res.examId}</div>
                      <div className="text-[var(--ink-muted)]">{res.date}</div>
                    </div>
                    <div className={`font-mono-code font-black ${res.passed ? 'text-[#3B7A57]' : 'text-[#D93829]'}`}>
                      {res.score}/{res.maxScore}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {submitted && (
            <div
              className={`pop-card rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${
                passed ? 'bg-[#3B7A57]/15' : 'bg-[#D93829]/15'
              }`}
            >
              <div className="space-y-1">
                <div className="text-xs font-extrabold uppercase">Hasil {pkg.title}</div>
                <div className="text-3xl font-black font-mono-code">
                  {scaledScore} / {pkg.maxScore}{' '}
                  <span className={`text-base ${passed ? 'text-[#3B7A57]' : 'text-[#D93829]'}`}>
                    ({passed ? 'LULUS' : 'PERLU LATIHAN LAGI'})
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)]">
                  Jawaban benar: {correctCount} dari {pkg.questions.length} soal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="pop-btn rounded-xl bg-[var(--bg-card)] px-4 py-2.5 text-sm font-extrabold flex items-center gap-1.5 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Paket Lain</span>
              </button>
            </div>
          )}

          <div className="space-y-4">
            {pkg.questions.map((q, qIdx) => {
              const userPick = answers[q.id];
              return (
                <div key={q.id} className="pop-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-[#1E3A5F] text-white">
                      Soal {qIdx + 1} · {q.section}
                    </span>
                    {q.audioText && (
                      <button
                        type="button"
                        onClick={() => speakJapanese(q.audioText!, { gender: voiceGender })}
                        className="pop-btn rounded-xl bg-[#D93829] text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1 min-h-[38px]"
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span>Putar Audio</span>
                      </button>
                    )}
                  </div>
                  <p className="font-bold text-sm font-jp">{q.prompt}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const picked = userPick === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let style = 'bg-[var(--bg-canvas)]';
                      if (submitted) {
                        if (isCorrect) style = 'bg-[#3B7A57] text-white';
                        else if (picked) style = 'bg-[#D93829] text-white';
                      } else if (picked) {
                        style = 'bg-[#F2B705] text-[#18181B]';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`pop-btn rounded-xl p-3 text-left text-xs font-bold min-h-[44px] ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="text-xs font-semibold flex items-start gap-1.5 pt-1">
                      {userPick === q.correctIndex ? (
                        <CheckCircle2 className="w-4 h-4 text-[#3B7A57] shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#D93829] shrink-0" aria-hidden="true" />
                      )}
                      <span>{q.explanationId}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="pop-btn rounded-xl bg-[var(--bg-card)] px-5 py-3 text-sm font-bold min-h-[48px]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleFinishExam}
                className="pop-btn rounded-xl bg-[#3B7A57] text-white px-6 py-3 text-sm font-black min-h-[48px]"
              >
                Selesai &amp; Lihat Skor
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
