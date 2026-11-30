import React, { useState } from 'react';
import { Gamepad2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import GameCard from '../../components/cards/GameCard';
import { GAMES_CATALOG, getGamesForGroup } from '../../data/gamesCatalog';
import soundEffects from '../../utils/soundSynth';

export const StudentGamesHub = () => {
  const { t } = useLanguage();
  const [filterGroup, setFilterGroup] = useState('all');

  const filteredGames = getGamesForGroup(filterGroup);

  const handleFilter = (code) => {
    soundEffects.playPop();
    setFilterGroup(code);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black text-brand-purple uppercase tracking-wider">
            {t('പഠന കളികൾ (15 Playable Games)', 'Educational Games Hub (15 Games)')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            {t('കളിച്ചു പഠിക്കാം (Games Hub)', 'Play and Learn Games')}
          </h2>
          <p className="text-xs font-bold text-slate-500 mt-1">
            {t('നിങ്ങൾക്ക് ഇഷ്ടമുള്ള കളി തിരഞ്ഞെടുക്കൂ! നക്ഷത്രങ്ങൾ സ്വന്തമാക്കൂ!', 'Choose any game to build skills and collect stars!')}
          </p>
        </div>

        <span className="px-4 py-2 rounded-2xl bg-pink-100 text-pink-800 font-black text-xs">
          {filteredGames.length} {t('കളികൾ ലഭ്യമാണ്', 'Games Available')}
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { code: 'all', label_ml: 'എല്ലാം (15)', label_en: 'All (15)' },
          { code: 'care', label_ml: 'കെയർ', label_en: 'Care' },
          { code: 'primary', label_ml: 'പ്രൈമറി', label_en: 'Primary' },
          { code: 'secondary', label_ml: 'സെക്കൻഡറി', label_en: 'Secondary' },
          { code: 'vocational', label_ml: 'വൊക്കേഷണൽ', label_en: 'Vocational' }
        ].map((tab) => (
          <button
            key={tab.code}
            onClick={() => handleFilter(tab.code)}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all ${
              filterGroup === tab.code
                ? 'bg-pink-500 text-white shadow-bubbly-pink scale-102'
                : 'bg-white hover:bg-pink-50 text-slate-700 border border-purple-100'
            }`}
          >
            {t(tab.label_ml, tab.label_en)}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGames.map((game) => (
          <GameCard key={game.code} game={game} />
        ))}
      </div>
    </div>
  );
};

export default StudentGamesHub;
