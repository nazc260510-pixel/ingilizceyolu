import { useState, useEffect } from 'react';
import {
  BarChart3,
  BookOpen,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  Layers,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Timer,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { GRADES_META } from '@/src/data/curriculumData';
import type { GradeLevel } from '@/src/types/curriculum';

export type SidebarActiveSection =
  | 'home'
  | 'classes'
  | 'lgsMock'
  | 'vocabulary'
  | 'workshop'
  | 'stories'
  | 'mistakes'
  | 'analytics'
  | 'askAi'
  | 'contact'
  | 'games';

interface SidebarProps {
  activeSection: SidebarActiveSection;
  activeGrade: GradeLevel | null;
  mistakeCount: number;
  overallGoalPercent: number;
  completedModulesCount: number;
  totalModulesCount: number;
  mobileOpen: boolean;
  collapsed: boolean;
  hasTopBanner?: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onGoHome: () => void;
  onSelectGrade: (grade: GradeLevel) => void;
  onOpenLgsMock: () => void;
  onOpenVocabulary: () => void;
  onOpenWorkshop: () => void;
  onOpenStories: () => void;
  onOpenMistakes: () => void;
  onOpenAnalytics: () => void;
  onOpenAskAi: () => void;
  onOpenContact: () => void;
  onOpenGames: () => void;
}

export function Sidebar({
  activeSection,
  activeGrade,
  mistakeCount,
  overallGoalPercent,
  completedModulesCount,
  totalModulesCount,
  mobileOpen,
  collapsed,
  hasTopBanner = false,
  onToggleCollapse,
  onCloseMobile,
  onGoHome,
  onSelectGrade,
  onOpenLgsMock,
  onOpenVocabulary,
  onOpenWorkshop,
  onOpenStories,
  onOpenMistakes,
  onOpenAnalytics,
  onOpenAskAi,
  onOpenContact,
  onOpenGames,
}: SidebarProps) {
  const [classesExpanded, setClassesExpanded] = useState(
    activeSection === 'classes' || activeGrade !== null
  );

  // Auto-expand submenu when user navigates into a grade/unit/test
  useEffect(() => {
    if (activeSection === 'classes') {
      setClassesExpanded(true);
    }
  }, [activeSection]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, onCloseMobile]);

  const handleNavClick = (fn: () => void) => {
    fn();
    onCloseMobile();
  };

  const navItemClass = (active: boolean) =>
    `group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer ${
      active
        ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-950/40'
        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
    }`;

  const renderSidebarContent = (isMobileDrawer: boolean) => {
    const isCollapsed = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col bg-slate-900 text-slate-200 select-none">
        {/* Top brand + close/collapse toggle */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-slate-800/90 ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          {!isCollapsed && (
            <button
              type="button"
              onClick={() => handleNavClick(onGoHome)}
              className="flex min-w-0 items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white hover:opacity-90 cursor-pointer"
            >
              <BrandLogo className="h-10 w-10 shrink-0 rounded-xl shadow-xs" />
              <span className="truncate">
                İngilizce <span className="text-emerald-400">Akademi</span>
              </span>
            </button>
          )}

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Menüyü kapat"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              title={isCollapsed ? 'Menüyü genişlet' : 'Menüyü daralt'}
              aria-label={isCollapsed ? 'Menüyü genişlet' : 'Menüyü daralt'}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>
          )}
        </div>

        {/* Navigation links */}
        <nav
          aria-label="Ana kenar menüsü"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5"
        >
          {/* 1. Ana Sayfa */}
          <button
            type="button"
            onClick={() => handleNavClick(onGoHome)}
            title={isCollapsed ? 'Ana Sayfa' : undefined}
            className={`${navItemClass(activeSection === 'home')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <LayoutDashboard className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Ana Sayfa</span>}
          </button>

          {/* 2. Sınıflar & Ünite Testleri (Accordion) */}
          <div>
            <button
              type="button"
              onClick={() => {
                if (isCollapsed) {
                  onToggleCollapse();
                  setClassesExpanded(true);
                } else {
                  setClassesExpanded((prev) => !prev);
                }
              }}
              aria-expanded={!isCollapsed && classesExpanded}
              title={isCollapsed ? 'Sınıflar & Ünite Testleri' : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer ${
                activeSection === 'classes' && isCollapsed
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : activeSection === 'classes'
                  ? 'bg-slate-800/90 text-emerald-400'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              } ${isCollapsed ? 'justify-center px-0' : ''}`}
            >
              <GraduationCap className="h-5 w-5 shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="flex-1 truncate text-left">Sınıflar & Testler</span>
                  {classesExpanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </>
              )}
            </button>

            {!isCollapsed && classesExpanded && (
              <div className="mt-1 ml-3.5 space-y-0.5 border-l border-slate-700/80 pl-3">
                {GRADES_META.map((meta) => {
                  const isGradeActive =
                    activeSection === 'classes' && activeGrade === meta.grade;
                  return (
                    <button
                      key={meta.grade}
                      type="button"
                      onClick={() => handleNavClick(() => onSelectGrade(meta.grade))}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        isGradeActive
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                      }`}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor: isGradeActive ? '#FFFFFF' : meta.accentHex,
                        }}
                      />
                      <span className="truncate">
                        {meta.grade === 8 ? '8. Sınıf (LGS)' : meta.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. LGS Deneme Sınavı */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenLgsMock)}
            title={isCollapsed ? 'LGS Deneme Sınavı' : undefined}
            className={`${navItemClass(activeSection === 'lgsMock')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Timer className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">LGS Deneme Sınavı</span>}
          </button>

          {/* 4. Kelime Kartları (Vocabulary) */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenVocabulary)}
            title={isCollapsed ? 'Kelime Kartları' : undefined}
            className={`${navItemClass(activeSection === 'vocabulary')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Layers className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Kelime Kartları</span>}
          </button>

          {/* 5. Kazanım Etkinlikleri */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenWorkshop)}
            title={isCollapsed ? 'Kazanım Etkinlikleri' : undefined}
            className={`${navItemClass(activeSection === 'workshop')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Wrench className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Kazanım Etkinlikleri</span>}
          </button>

          {/* 6. Hikaye Kitapları */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenStories)}
            title={isCollapsed ? 'Hikaye Kitapları' : undefined}
            className={`${navItemClass(activeSection === 'stories')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <BookOpen className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Hikaye Kitapları</span>}
          </button>

          {/* 4. Hata Defterim */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenMistakes)}
            title={isCollapsed ? `Hata Defterim (${mistakeCount})` : undefined}
            className={`${navItemClass(activeSection === 'mistakes')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <BookOpenCheck className="h-5 w-5 shrink-0" />
            {!isCollapsed && (
              <>
                <span className="flex-1 truncate text-left">Hata Defterim</span>
                {mistakeCount > 0 && (
                  <span
                    aria-label={`${mistakeCount} kayıtlı yanlış soru`}
                    className={`inline-flex min-w-[22px] items-center justify-center rounded-md px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      activeSection === 'mistakes'
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {mistakeCount > 99 ? '99+' : mistakeCount}
                  </span>
                )}
              </>
            )}
            {isCollapsed && mistakeCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-slate-900"
              />
            )}
          </button>

          {/* 5. Konu Analiz Raporu */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenAnalytics)}
            title={isCollapsed ? 'Konu Analiz Raporu' : undefined}
            className={`${navItemClass(activeSection === 'analytics')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <BarChart3 className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Konu Analiz Raporu</span>}
          </button>

          {/* 6. Yapay Zekâya Soru Sor */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenAskAi)}
            title={isCollapsed ? 'Yapay Zekâya Soru Sor' : undefined}
            className={`${navItemClass(activeSection === 'askAi')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Sparkles className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Yapay Zekâya Soru Sor</span>}
          </button>

          {/* 7. İletişim & Özel Ders */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenContact)}
            title={isCollapsed ? 'İletişim & Özel Ders' : undefined}
            className={`${navItemClass(activeSection === 'contact')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Mail className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">İletişim & Özel Ders</span>}
          </button>

          <div className="my-2 border-t border-slate-800/80" />

          {/* Existing Games (Oyunlar) hub preserved cleanly */}
          <button
            type="button"
            onClick={() => handleNavClick(onOpenGames)}
            title={isCollapsed ? 'Oyunlar (Games)' : undefined}
            className={`${navItemClass(activeSection === 'games')} ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Gamepad2 className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="truncate">Oyunlar (Games)</span>}
          </button>
        </nav>

        {/* Bottom Goal Tracking Progress Bar */}
        <div
          className={`shrink-0 border-t border-slate-800/90 bg-slate-950/50 ${
            isCollapsed ? 'px-3 py-3.5' : 'px-4 py-4'
          }`}
        >
          {isCollapsed ? (
            <div
              title={`Genel Hedef İlerlemesi: %${overallGoalPercent} (${completedModulesCount}/${totalModulesCount} modül)`}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="text-[11px] font-bold text-emerald-400 tabular-nums">
                %{overallGoalPercent}
              </span>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${Math.max(4, overallGoalPercent)}%` }}
                />
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Hedef İlerlemesi</span>
                <span className="font-bold text-emerald-400 tabular-nums">
                  %{overallGoalPercent}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={overallGoalPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Genel hedef ilerlemesi"
                className="h-2 w-full overflow-hidden rounded-full bg-slate-800"
              >
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${overallGoalPercent > 0 ? Math.max(4, overallGoalPercent) : 0}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
                {completedModulesCount} / {totalModulesCount} modül tamamlandı
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop fixed/collapsible sidebar */}
      <aside
        className={`hidden shrink-0 lg:sticky lg:block transition-all duration-200 border-r border-slate-800/80 ${
          hasTopBanner ? 'lg:top-9 lg:h-[calc(100vh-2.25rem)]' : 'lg:top-0 lg:h-screen'
        } ${collapsed ? 'w-[76px]' : 'w-64'}`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile overlay drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Gezinme menüsü"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
