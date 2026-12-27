import { useMemo, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  KeyRound,
} from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';

/**
 * ============================================================================
 * ÖĞRETMEN DERS PROGRAMI VE MÜSAİTLİK AYARLARI (DERS_PROGRAMI_AYARLARI)
 * ============================================================================
 * Öğretmen bu tek obje üzerinden takvimdeki müsait gün ve saatleri kolayca
 * düzenleyebilir:
 *
 * 1. kapaliGunler:
 *    - JavaScript gün indeksleri:
 *      0 = Pazar, 1 = Pazartesi, 2 = Salı, 3 = Çarşamba,
 *      4 = Perşembe, 5 = Cuma, 6 = Cumartesi
 *    - Örneğin Pazar günlerini tamamen kapatmak için: [0] yazabilirsiniz.
 *    - Varsayılan: [] (Tüm günler açık; Pazar günleri "Hafta Sonu" etiketli).
 *
 * 2. saatDilimleri:
 *    - Her açık günde velilere sunulacak ders başlangıç saatleri.
 *
 * 3. sabitDoluSaatler:
 *    - Her hafta düzenli dersiniz olduğu saatleri ilgili günün dizisine ekleyin.
 *    - Örnek: Pazartesi: ["17:00", "19:00"]
 *    - Başlangıçta tüm günler boştur ([]), yani tüm saatler "Müsait" görünür.
 * ============================================================================
 */
export const DERS_PROGRAMI_AYARLARI = {
  kapaliGunler: [] as number[],
  pazarHaftaSonuEtiketi: true,
  saatDilimleri: ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
  sabitDoluSaatler: {
    Pazartesi: [] as string[],
    Sali: [] as string[],
    Carsamba: [] as string[],
    Persembe: [] as string[],
    Cuma: [] as string[],
    Cumartesi: [] as string[],
    Pazar: [] as string[],
  },
};

type DayScheduleKey = keyof typeof DERS_PROGRAMI_AYARLARI.sabitDoluSaatler;

const DAY_INDEX_TO_CONFIG_KEY: Record<number, DayScheduleKey> = {
  0: 'Pazar',
  1: 'Pazartesi',
  2: 'Sali',
  3: 'Carsamba',
  4: 'Persembe',
  5: 'Cuma',
  6: 'Cumartesi',
};

const TURKISH_WEEKDAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] as const;

const TURKISH_WEEKDAYS_FULL: Record<number, string> = {
  0: 'Pazar',
  1: 'Pazartesi',
  2: 'Salı',
  3: 'Çarşamba',
  4: 'Perşembe',
  5: 'Cuma',
  6: 'Cumartesi',
};

const TURKISH_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
] as const;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatFullTurkishDate(date: Date): string {
  const dayNum = date.getDate();
  const monthName = TURKISH_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  const weekdayName = TURKISH_WEEKDAYS_FULL[date.getDay()];
  return `${dayNum} ${monthName} ${year} ${weekdayName}`;
}

interface TutoringCalendarProps {
  onSelectAppointment: (formattedDate: string, timeSlot: string) => void;
}

export function TutoringCalendar({ onSelectAppointment }: TutoringCalendarProps) {
  const { isTeacher } = useTeacherMode();

  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Build Monday-first 7-column calendar cells for the current viewed month
  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Convert JS getDay() (0=Sun..6=Sat) to Monday-first offset (0=Mon..6=Sun)
    const leadingEmptyCount = (firstOfMonth.getDay() + 6) % 7;

    const cells: Array<Date | null> = [];
    for (let i = 0; i < leadingEmptyCount; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(viewYear, viewMonth, day));
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (date: Date) => {
    const isPast = date.getTime() < today.getTime();
    const isClosedDay = DERS_PROGRAMI_AYARLARI.kapaliGunler.includes(date.getDay());
    if (isPast || isClosedDay) return;

    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeClick = (slot: string) => {
    if (!selectedDate) return;
    setSelectedTime(slot);
    const formattedDate = formatFullTurkishDate(selectedDate);
    onSelectAppointment(formattedDate, slot);
  };

  const selectedDayBusySlots: string[] = useMemo(() => {
    if (!selectedDate) return [];
    const key = DAY_INDEX_TO_CONFIG_KEY[selectedDate.getDay()];
    return DERS_PROGRAMI_AYARLARI.sabitDoluSaatler[key] || [];
  }, [selectedDate]);

  const selectedFormattedDate = selectedDate ? formatFullTurkishDate(selectedDate) : '';

  return (
    <section
      aria-label="Özel Ders Müsaitlik ve Randevu Talep Takvimi"
      className="mb-8 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-7"
    >
      {/* Header & Parent Info Note */}
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
          <CalendarDays className="h-4 w-4" />
          <span>Özel Ders Müsaitlik &amp; Randevu Talep Takvimi</span>
        </div>
        <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          Uygun Gün ve Saati Seçin
        </h2>
        <div className="mt-2.5 flex items-start gap-2 rounded-2xl border border-teal-200/80 bg-teal-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
          <span>
            Uygun gün ve saati seçerek randevu talebi oluşturabilirsiniz; kesinleşen ders saati için size en kısa sürede dönüş yapılacaktır.
          </span>
        </div>
      </div>

      {/* Calendar Card Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/40 p-3 sm:p-5">
        {/* Month Navigation Bar */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Önceki ay"
            className="btn-tactile flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            {TURKISH_MONTHS[viewMonth]} {viewYear}
          </div>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Sonraki ay"
            className="btn-tactile flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs transition-colors hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Weekday Headers (Monday First) */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {TURKISH_WEEKDAYS_SHORT.map((dayLabel, idx) => (
            <div
              key={dayLabel}
              className={`pb-1.5 text-center text-[11px] font-bold sm:text-xs ${
                idx === 6 ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {dayLabel}
            </div>
          ))}
        </div>

        {/* Days Grid (Strictly fits 7 columns on all mobile viewports) */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarCells.map((cellDate, idx) => {
            if (!cellDate) {
              return <div key={`empty-${idx}`} className="h-11 sm:h-13" aria-hidden="true" />;
            }

            const isPast = cellDate.getTime() < today.getTime();
            const isToday = isSameDay(cellDate, today);
            const isClosedDay = DERS_PROGRAMI_AYARLARI.kapaliGunler.includes(cellDate.getDay());
            const isSunday = cellDate.getDay() === 0;
            const isSelected = selectedDate ? isSameDay(cellDate, selectedDate) : false;
            const isDisabled = isPast || isClosedDay;

            const showSundayTag =
              isSunday &&
              !isPast &&
              !isClosedDay &&
              DERS_PROGRAMI_AYARLARI.pazarHaftaSonuEtiketi;

            return (
              <button
                key={`${cellDate.getFullYear()}-${cellDate.getMonth()}-${cellDate.getDate()}`}
                type="button"
                disabled={isDisabled}
                onClick={() => handleDayClick(cellDate)}
                aria-label={`${formatFullTurkishDate(cellDate)}${isClosedDay ? ' (Kapalı)' : ''}`}
                aria-pressed={isSelected}
                className={`relative flex h-11 min-w-0 flex-col items-center justify-center rounded-xl border text-center transition-all sm:h-13 ${
                  isSelected
                    ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-sm cursor-pointer'
                    : isDisabled
                    ? 'border-transparent bg-slate-100/70 text-slate-300 cursor-not-allowed'
                    : isToday
                    ? 'border-[#0F766E] bg-white font-bold text-[#0F766E] ring-1 ring-[#0F766E]/30 hover:bg-emerald-50 cursor-pointer'
                    : 'border-slate-200/80 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/50 cursor-pointer'
                }`}
              >
                <span className="text-xs font-bold tabular-nums leading-none sm:text-sm">
                  {cellDate.getDate()}
                </span>

                {showSundayTag && (
                  <span
                    className={`mt-0.5 max-w-full truncate px-0.5 text-[7px] font-bold leading-none sm:text-[9px] ${
                      isSelected ? 'text-emerald-100' : 'text-emerald-700'
                    }`}
                  >
                    Hafta Sonu
                  </span>
                )}

                {isClosedDay && !isPast && (
                  <span className="mt-0.5 text-[8px] font-semibold leading-none text-slate-400 sm:text-[9px]">
                    Kapalı
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-[#0F766E] bg-white ring-1 ring-[#0F766E]/30" />
              <span>Bugün</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-[#0F766E]" />
              <span>Seçili Gün</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-slate-200" />
              <span>Geçmiş / Kapalı</span>
            </span>
          </div>
        </div>
      </div>

      {/* Smart Time Slot Selection Area */}
      <div className="mt-5">
        {!selectedDate ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center text-xs font-medium text-slate-500 sm:text-sm">
            Müsait saat dilimlerini görmek için takvimden uygun bir gün seçiniz.
          </div>
        ) : (
          <div className="animate-fade-up rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0F766E]" />
                <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                  {selectedFormattedDate}
                </h3>
              </div>

              {selectedDate.getDay() === 0 && DERS_PROGRAMI_AYARLARI.pazarHaftaSonuEtiketi && (
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                  Hafta Sonu
                </span>
              )}
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
              {DERS_PROGRAMI_AYARLARI.saatDilimleri.map((slot) => {
                const isBusy = selectedDayBusySlots.includes(slot);
                const isSlotSelected = selectedTime === slot;

                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleTimeClick(slot)}
                    aria-pressed={isSlotSelected}
                    className={`btn-tactile flex flex-col items-center justify-center rounded-xl border-2 px-3 py-2.5 transition-all ${
                      isBusy
                        ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                        : isSlotSelected
                        ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-sm cursor-pointer'
                        : 'border-emerald-300 bg-white text-slate-900 hover:border-[#0F766E] hover:bg-emerald-50/70 cursor-pointer'
                    }`}
                  >
                    <span className="font-display text-sm font-bold tabular-nums">{slot}</span>
                    <span
                      className={`mt-0.5 text-[11px] font-semibold ${
                        isBusy
                          ? 'text-slate-400'
                          : isSlotSelected
                          ? 'text-emerald-100'
                          : 'text-emerald-700'
                      }`}
                    >
                      {isBusy ? 'Dolu' : isSlotSelected ? 'Seçildi' : 'Müsait'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Slot Confirmation Badge */}
            {selectedTime && (
              <div
                role="status"
                aria-live="polite"
                className="animate-fade-up mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Seçilen Zaman: {selectedFormattedDate} - {selectedTime}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Teacher-Only Preview Helper Note */}
      {isTeacher && (
        <div className="animate-fade-up mt-4 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs font-medium text-amber-950">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            Öğretmen Görünümü: Sabit dolu saatlerinizi kod içindeki{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-900 ring-1 ring-amber-200">
              DERS_PROGRAMI_AYARLARI
            </code>{' '}
            alanından kalıcı olarak güncelleyebilirsiniz.
          </span>
        </div>
      )}
    </section>
  );
}
