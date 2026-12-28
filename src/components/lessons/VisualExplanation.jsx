import React, { useState, useEffect } from 'react';
import { Film } from 'lucide-react';
import OllieSpeechBubble from '../mascot/OllieSpeechBubble';
import VideoPlayer from './VideoPlayer';
import { useLanguage } from '../../contexts/LanguageContext';
import { resolveLessonVideos } from '../../data/videoCatalog';
import soundEffects from '../../utils/soundSynth';

export const VisualExplanation = ({ lesson, isClassroomTV = false }) => {
  const { t } = useLanguage();
  const visual = lesson?.visualLearning || {};
  const illustrations = visual.illustrations || [];

  // Single source of truth: centralized video catalog (with fallback to legacy visualLearning.videoPath)
  const videos = resolveLessonVideos(lesson);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);

  useEffect(() => {
    setSelectedVideoIdx(0);
  }, [lesson?.id]);

  const activeVideo = videos[selectedVideoIdx] || videos[0] || null;
  const videoTitle = activeVideo
    ? t(activeVideo.title_ml || visual.videoTitle || lesson.title_ml, activeVideo.title_en || visual.videoTitle || lesson.title_en)
    : (visual.videoTitle || t(lesson.title_ml, lesson.title_en));

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Ollie Welcome Narration (autoPlay paused when lesson has a video with original audio) */}
      <OllieSpeechBubble
        text_ml={lesson.narration_ml || visual.intro_ml}
        text_en={lesson.narration_en || visual.intro_en}
        size={isClassroomTV ? 'lg' : 'md'}
        autoPlay={!activeVideo?.hasOriginalAudio}
      />

      {/* Multi-video selector (shown only when a lesson has more than one video registered) */}
      {videos.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {videos.map((vid, idx) => {
            const isActive = idx === selectedVideoIdx;
            return (
              <button
                key={vid.id || idx}
                type="button"
                onClick={() => {
                  soundEffects.playPop();
                  setSelectedVideoIdx(idx);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-all ${
                  isActive
                    ? 'bg-brand-purple text-white shadow-sm'
                    : 'bg-white border border-purple-200 text-slate-700 hover:bg-purple-50'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{t(vid.title_ml || `വീഡിയോ ${idx + 1}`, vid.title_en || `Video ${idx + 1}`)}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Veo 3 Video Player Area */}
      <VideoPlayer
        key={`${lesson?.id || 'lesson'}-${activeVideo?.videoUrl || 'placeholder'}`}
        videoUrl={activeVideo?.videoUrl || null}
        title={videoTitle}
        conceptSummary_ml={activeVideo?.description_ml || visual.intro_ml}
        conceptSummary_en={activeVideo?.description_en || visual.intro_en}
        isClassroomTV={isClassroomTV}
      />

      {/* Picture-based Illustrations & Real-life Examples */}
      <div>
        <h4 className="text-sm font-extrabold text-brand-purple uppercase tracking-wider mb-3">
          {t('ചിത്രങ്ങളിലൂടെ പഠിക്കാം (വിഷ്വൽ കാർഡുകൾ)', 'Visual Picture Cards & Demonstrations')}
        </h4>

        <div className={`grid gap-4 ${isClassroomTV ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
          {illustrations.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => soundEffects.playPop()}
              className="p-5 rounded-3xl border-2 border-purple-100 bg-white shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center text-center"
            >
              <div
                className={`w-20 h-20 rounded-3xl ${
                  item.bg || 'bg-purple-100'
                } flex items-center justify-center text-4xl mb-3 shadow-inner`}
              >
                {item.emoji || '🌟'}
              </div>

              <h5 className="text-base font-black text-slate-800 mb-1">
                {item.title_ml}
              </h5>
              <p className="text-xs font-bold text-slate-500 mb-2">
                {item.title_en}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc_ml}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisualExplanation;
