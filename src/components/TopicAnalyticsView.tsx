import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Layers,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { ShareResultCard } from '@/src/components/ShareResultCard';
import { TutoringSupportCard } from '@/src/components/TutoringSupportCard';
import type { LearningStats } from '@/src/utils/learningStore';

interface TopicAnalyticsViewProps {
  stats: LearningStats;
  onOpenMistakes: () => void;
  onOpenVocabulary: () => void;
  onGoClasses: () => void;
  onOpenContact: () => void;
}

export function TopicAnalyticsView({
  stats,
  onOpenMistakes,
  onOpenVocabulary,
  onGoClasses,
  onOpenContact,
}: TopicAnalyticsViewProps) {
  const accuracy =
    stats.totalSolved > 0
      ? Math.round((stats.totalCorrect / stats.totalSolved) * 100)
      : 0;

  const topics = Object.values(stats.topicStats).map((t) => {
    const total = t.correct + t.wrong;
    const rate = total > 0 ? Math.round((t.correct / total) * 100) : 0;
    return { ...t, total, rate };
  });

  const strongTopics = topics
    .filter((t) => t.rate >= 70)
    .sort((a, b) => b.rate - a.rate || b.correct - a.correct);
  const weakTopics = topics
    .filter((t) => t.rate < 70)
    .sort((a, b) => a.rate - b.rate || b.wrong - a.wrong);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <BarChart3 className="h-4 w-4" />
          <span>Performans ve Kazanım Özeti</span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Konu Analiz Raporu <span className="text-base font-semibold text-slate-500 sm:text-lg">/ Topic Analytics</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Çözdüğün ünite testlerine göre güçlü olduğun kazanımları ve tekrar etmen gereken konuları tek bakışta gör.
        </p>
      </div>

      {/* Summary KPI cards */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Çözülen Soru</div>
          <div className="mt-1 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {stats.totalSolved}
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-xs">
          <div className="text-xs font-semibold text-emerald-800">Doğru Cevap</div>
          <div className="mt-1 font-display text-3xl font-bold text-emerald-700 tabular-nums">
            {stats.totalCorrect}
          </div>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 shadow-xs">
          <div className="text-xs font-semibold text-rose-800">Yanlış Cevap</div>
          <div className="mt-1 font-display text-3xl font-bold text-rose-700 tabular-nums">
            {stats.totalWrong}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Genel Başarı</div>
          <div className="mt-1 font-display text-3xl font-bold text-emerald-600 tabular-nums">
            %{accuracy}
          </div>
        </div>
      </section>

      {topics.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
            <TrendingUp className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Henüz Analiz Verisi Oluşmadı
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Sınıflar & Testler bölümünden en az bir ünite testi sorusu çözdüğünde konu bazlı başarı raporun burada otomatik olarak oluşturulacak.
          </p>
          <button
            type="button"
            onClick={onGoClasses}
            className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <span>Test Çözmeye Başla</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Strong topics */}
          <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                🌟 Güçlü Olduğun Konular <span className="text-sm font-semibold text-emerald-800/75">/ Strong Topics</span>
              </h2>
              <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 tabular-nums">
                {strongTopics.length}
              </span>
            </div>

            {strongTopics.length === 0 ? (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                Henüz %70 ve üzeri başarı sağlanan bir konu yok. Küçük tekrarlarla bu alanı doldurabilirsin.
              </p>
            ) : (
              <div className="space-y-3.5">
                {strongTopics.map((t) => (
                  <div
                    key={t.topic}
                    className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-950">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{t.topic}</span>
                      </span>
                      <span className="font-display text-sm font-bold text-emerald-700 tabular-nums">
                        %{t.rate}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-emerald-200/70">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${t.rate}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-emerald-800 tabular-nums">
                      {t.correct} doğru · {t.wrong} yanlış (toplam {t.total} soru)
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Weak topics */}
          <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-amber-950">
                📚 Tekrar Etmen Gereken Konular <span className="text-sm font-semibold text-amber-900/75">/ Topics to Review</span>
              </h2>
              <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 tabular-nums">
                {weakTopics.length}
              </span>
            </div>

            {weakTopics.length === 0 ? (
              <p className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
                Harika! Şu an tüm konularında %70 ve üzerinde başarı gösteriyorsun.
              </p>
            ) : (
              <div className="space-y-3.5">
                {weakTopics.map((t) => (
                  <div
                    key={t.topic}
                    className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-950">
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        <span>{t.topic}</span>
                      </span>
                      <span className="font-display text-sm font-bold text-rose-700 tabular-nums">
                        %{t.rate}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-rose-200/70">
                      <div
                        className="h-full rounded-full bg-rose-500 transition-all duration-300"
                        style={{ width: `${Math.max(4, t.rate)}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-rose-800 tabular-nums">
                      {t.correct} doğru · {t.wrong} yanlış (toplam {t.total} soru)
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onOpenMistakes}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <BookOpenCheck className="h-3.5 w-3.5" />
                <span>Hata Defterime Git</span>
              </button>
              <button
                type="button"
                onClick={onOpenVocabulary}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Kelime Kartları</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {stats.totalSolved > 0 && (
        <ShareResultCard
          title="İngilizce Akademi Konu Analiz Raporum"
          summaryLine={`${stats.totalSolved} soru · ${stats.totalCorrect} doğru · ${stats.totalWrong} yanlış · %${accuracy} başarı`}
          shareText={`İngilizce Akademi'de Konu Analiz Raporum: ${stats.totalSolved} soru çözdüm (${stats.totalCorrect} doğru, ${stats.totalWrong} yanlış) ve genel başarım %${accuracy}!${strongTopics.length > 0 ? ` Güçlü olduğum konular: ${strongTopics.slice(0, 3).map((t) => t.topic).join(', ')}.` : ''}`}
        />
      )}

      <TutoringSupportCard onOpenContact={onOpenContact} />
    </div>
  );
}
