import React from 'react';
import { Users, ChevronRight, ChevronLeft, UserCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import soundEffects from '../../utils/soundSynth';

export const TurnTakingController = ({ students = [], currentTurnIndex = 0, onSelectTurn }) => {
  const { t } = useLanguage();

  const handleNext = () => {
    if (!students || students.length === 0) return;
    soundEffects.playPop();
    const nextIdx = (currentTurnIndex + 1) % students.length;
    if (onSelectTurn) onSelectTurn(nextIdx);
  };

  const handlePrev = () => {
    if (!students || students.length === 0) return;
    soundEffects.playPop();
    const prevIdx = (currentTurnIndex - 1 + students.length) % students.length;
    if (onSelectTurn) onSelectTurn(prevIdx);
  };

  const currentStudent = students[currentTurnIndex] || students[0] || {
    fullName: 'Aarav Krishna',
    fullName_ml: 'ആരവ് കൃഷ്ണ',
    avatar: '👦',
    groupName_ml: 'കെയർ ഗ്രൂപ്പ്'
  };

  return (
    <div className="p-4 sm:p-6 rounded-4xl bg-slate-900/90 border-2 border-purple-500/40 text-white shadow-2xl backdrop-blur-md">
      {/* Header with Turn Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-pink-400" />
          <span className="text-xs sm:text-sm font-black text-purple-200 uppercase tracking-wider">
            {t('ക്ലാസ്സ് റൂം ഊഴം ക്രമീകരിക്കൽ (Turn-Taking Roster)', 'Classroom Turn-Taking Controller')}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/30 text-purple-300 font-extrabold text-xs">
            {currentTurnIndex + 1} / {students.length || 4}
          </span>
        </div>

        {/* Previous & Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="flex items-center gap-1 px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-black transition-all active:scale-95 border border-white/10"
            title={t('മുൻപത്തെ കുട്ടി', 'Previous Student')}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t('മുൻപത്തെ കുട്ടി', 'Previous')}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-1 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black transition-all shadow-md active:scale-95"
            title={t('അടുത്ത കുട്ടി', 'Next Student')}
          >
            <span>{t('അടുത്ത കുട്ടി', 'Next Student')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Active Student Spotlight Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-3xl bg-gradient-to-r from-purple-900/90 via-indigo-900/90 to-purple-800/90 border-2 border-amber-400 mb-4 shadow-xl">
        <div className="flex items-center gap-4 text-center sm:text-left mb-3 sm:mb-0">
          <span className="text-4xl p-2.5 bg-white/20 rounded-2xl shadow-inner flex-shrink-0 animate-bounce" style={{ animationDuration: '3s' }}>
            {currentStudent.avatar || '👦'}
          </span>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="text-[11px] font-black text-amber-300 uppercase tracking-wider">
                🌟 ഇപ്പോൾ ഊഴം (Current Turn):
              </span>
              <span className="text-[10px] font-extrabold text-purple-200 bg-white/10 px-2 py-0.5 rounded-full">
                {currentStudent.groupName_ml || currentStudent.groupCode || 'Care'}
              </span>
            </div>
            <h4 className="text-xl sm:text-2xl font-black text-white mt-0.5">
              {currentStudent.fullName}
              {currentStudent.fullName_ml && (
                <span className="text-amber-200 ml-2 text-base font-bold">({currentStudent.fullName_ml})</span>
              )}
            </h4>
            <p className="text-xs text-purple-200">
              ID: <strong>{currentStudent.studentIdNumber || 'STU101'}</strong> • Stars: <strong>{currentStudent.stars || 12} ⭐</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black bg-amber-400 text-slate-900 px-4 py-2 rounded-2xl shadow-md flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-slate-900" />
            <span>Active Turn ✨</span>
          </span>
        </div>
      </div>

      {/* Complete Student Turn Roster (Displays all 4+ students with full names) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {students.map((st, idx) => {
          const isActive = idx === currentTurnIndex;
          return (
            <button
              key={st.id || idx}
              type="button"
              onClick={() => {
                soundEffects.playPop();
                if (onSelectTurn) onSelectTurn(idx);
              }}
              className={`p-3 rounded-2xl text-left transition-all duration-150 flex items-center gap-2.5 border-2 ${
                isActive
                  ? 'bg-amber-400 border-amber-300 text-slate-950 font-black shadow-lg scale-102 ring-2 ring-amber-300/50'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-white font-bold opacity-80 hover:opacity-100'
              }`}
            >
              <span className="text-2xl p-1 bg-black/15 rounded-xl">{st.avatar || '👦'}</span>
              <div className="min-w-0 flex-1">
                <span className={`text-[10px] block uppercase font-extrabold truncate ${isActive ? 'text-slate-800' : 'text-purple-300'}`}>
                  {idx + 1}. {st.studentIdNumber || `STU${101 + idx}`}
                </span>
                <span className="text-xs font-black truncate block">
                  {st.fullName}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TurnTakingController;
