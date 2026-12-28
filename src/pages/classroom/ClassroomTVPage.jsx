import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useClassroomTV } from '../../contexts/ClassroomTVContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import ClassroomTVHeader from '../../components/classroom/ClassroomTVHeader';
import TurnTakingController from '../../components/classroom/TurnTakingController';
import VisualExplanation from '../../components/lessons/VisualExplanation';
import CommonActivityView from '../../components/lessons/CommonActivityView';
import UnderstandingCheckView from '../../components/lessons/UnderstandingCheckView';
import GameHubRouter from '../../components/games/GameHubRouter';
import soundEffects from '../../utils/soundSynth';
import { getModuleById, ALL_MODULES } from '../../data/modulesData';
import { getLessonsForModule } from '../../data/lessonsData';
import { classService } from '../../services/classService';

export const ClassroomTVPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const { currentPhase, startSession, turnIndex, setTurnIndex } = useClassroomTV();

  const moduleId = searchParams.get('moduleId') || 'care-m01';
  const lessonId = searchParams.get('lessonId');

  const [students, setStudents] = useState(() => classService.getAllStudents());
  const [currentModuleId, setCurrentModuleId] = useState(moduleId);

  const currentModule = getModuleById(currentModuleId) || ALL_MODULES[0];
  const lessons = getLessonsForModule(currentModule.id, currentModule);
  const currentLesson = lessons.find(l => l.id === lessonId) || lessons[0];

  useEffect(() => {
    // Load all students and ensure all four students are initialized
    const loaded = classService.getAllStudents();
    setStudents(loaded);
    startSession(currentLesson, loaded);
  }, [currentModuleId, currentLesson]);

  const handleModuleChange = (newModId) => {
    soundEffects.playPop();
    setCurrentModuleId(newModId);
    setSearchParams({ moduleId: newModId });
  };

  const handleExit = () => {
    soundEffects.playPop();
    navigate('/teacher/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-8 classroom-tv-mode flex flex-col justify-between">
      {/* TV Header Bar with Phase Navigation, Fullscreen & Exit */}
      <ClassroomTVHeader onExit={handleExit} />

      {/* Module Selector Bar for TV Screen */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black text-amber-300 uppercase">പാഠ്യവിഭാഗം (Module):</span>
          <select
            value={currentModuleId}
            onChange={(e) => handleModuleChange(e.target.value)}
            className="bg-slate-900 text-white text-xs sm:text-sm font-black p-2 rounded-xl border border-purple-500/40 focus:border-amber-400"
          >
            {ALL_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.moduleNumber}. {m.title_ml} ({m.groupCode})
              </option>
            ))}
          </select>

          {lessons.length > 1 && (
            <select
              value={currentLesson?.id || ''}
              onChange={(e) => {
                soundEffects.playPop();
                setSearchParams({ moduleId: currentModuleId, lessonId: e.target.value });
              }}
              className="bg-slate-900 text-amber-200 text-xs sm:text-sm font-black p-2 rounded-xl border border-amber-400/50 focus:border-amber-400"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {t(`പാഠം ${l.lessonNumber}: ${l.title_ml}`, `Lesson ${l.lessonNumber}: ${l.title_en}`)}
                </option>
              ))}
            </select>
          )}
        </div>

        <span className="text-xs text-purple-200 font-bold hidden sm:inline">
          {currentLesson?.title_ml}
        </span>
      </div>

      {/* Main Classroom Display Stage */}
      <div className="max-w-6xl mx-auto w-full my-2 flex-1">
        {currentPhase === 'visual_learning' && (
          <div className="bg-slate-900/70 p-6 rounded-5xl border border-purple-500/30 shadow-2xl backdrop-blur-md">
            <VisualExplanation lesson={currentLesson} isClassroomTV={true} />
          </div>
        )}

        {currentPhase === 'classroom_activity' && (
          <div className="bg-slate-900/70 p-6 rounded-5xl border border-purple-500/30 shadow-2xl backdrop-blur-md">
            <CommonActivityView lesson={currentLesson} isClassroomTV={true} />
          </div>
        )}

        {currentPhase === 'understanding_check' && (
          <div className="bg-slate-900/70 p-6 rounded-5xl border border-purple-500/30 shadow-2xl backdrop-blur-md text-slate-900">
            <UnderstandingCheckView lesson={currentLesson} />
          </div>
        )}

        {currentPhase === 'games' && (
          <div className="bg-slate-900/70 p-6 rounded-5xl border border-purple-500/30 shadow-2xl backdrop-blur-md text-slate-900 max-w-3xl mx-auto">
            <GameHubRouter gameCode={currentLesson.gameCode || 'picture_match'} />
          </div>
        )}
      </div>

      {/* Turn Taking Controller at Bottom for Classroom Teaching (Displays all 4 students) */}
      <div className="max-w-6xl mx-auto w-full mt-4">
        <TurnTakingController
          students={students}
          currentTurnIndex={turnIndex}
          onSelectTurn={setTurnIndex}
        />
      </div>
    </div>
  );
};

export default ClassroomTVPage;
