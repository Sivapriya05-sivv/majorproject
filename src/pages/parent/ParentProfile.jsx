import React from 'react';
import { User, Mail, Phone, Heart, Sparkles, BookOpen, Star, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Ollie from '../../components/mascot/Ollie';
import soundEffects from '../../utils/soundSynth';
import { classService } from '../../services/classService';

export const ParentProfile = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const linkedChild = classService.getStudentDetails(user?.linkedStudentId || 'student-aarav-101');

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto pb-12">
      <div>
        <span className="text-xs font-black text-brand-purple uppercase tracking-wider">
          {t('രക്ഷിതാവിന്റെ പ്രൊഫൈൽ', 'Parent Profile')}
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          {t('പ്രൊഫൈൽ വിവരങ്ങൾ', 'Account Details')}
        </h2>
        <p className="text-xs font-bold text-slate-500 mt-1">
          {t('ലിങ്ക് ചെയ്ത കുട്ടിയുടെ വിവരങ്ങളും അക്കൗണ്ട് സ്റ്റാറ്റസും', 'Linked child account and guardian contact information')}
        </p>
      </div>

      {/* Parent Info Card */}
      <div className="p-8 rounded-5xl bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-soft-lg flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner flex-shrink-0">
          {user?.avatar || '👩'}
        </div>
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-[10px] font-black uppercase tracking-wider bg-white/25 px-3 py-0.5 rounded-full">
            REGISTERED GUARDIAN
          </span>
          <h3 className="text-2xl font-black">{user?.fullName || 'Lakshmi Krishna'}</h3>
          <p className="text-xs text-purple-100 font-bold">{user?.fullName_ml || 'ലക്ഷ്മി കൃഷ്ണ'}</p>
          <p className="text-xs text-white/90 pt-1">
            📧 {user?.email || 'parent@gmail.com'} • 📞 {user?.phone || '+91 98470 12345'}
          </p>
        </div>
      </div>

      {/* Linked Child Card */}
      <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-purple-50">
          <Heart className="w-5 h-5 text-pink-500" />
          <h4 className="text-base font-black text-slate-800">
            {t('ലിങ്ക് ചെയ്ത കുട്ടി (Linked Child)', 'Linked Child')}
          </h4>
        </div>

        <div className="p-4 rounded-3xl bg-amber-50/60 border-2 border-amber-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl p-2 bg-white rounded-2xl shadow-xs">
              {linkedChild?.avatar || '👦'}
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full border border-amber-300">
                {linkedChild?.groupName_ml || 'കെയർ ഗ്രൂപ്പ്'}
              </span>
              <h5 className="text-base font-black text-slate-800 mt-0.5">{linkedChild?.fullName || 'Aarav Krishna'}</h5>
              <p className="text-xs text-slate-600">ID: <strong>{linkedChild?.studentIdNumber || 'STU101'}</strong> • School: <strong>SCH001</strong></p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-amber-950 flex items-center gap-1 justify-end">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span>{linkedChild?.stars || 12}</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500">{t('നക്ഷത്രങ്ങൾ', 'Stars')}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 text-xs text-slate-600 font-bold leading-relaxed">
          ℹ️ {t('നിർദ്ദേശം: രക്ഷിതാക്കൾക്ക് കുട്ടിയുടെ സ്റ്റുഡന്റ് ഐഡിയും പാസ്‌വേഡും ഉപയോഗിച്ച് നേരിട്ട് സ്വന്തം ഫോണിൽ നിന്നും ലോഗിൻ ചെയ്ത് ഹോംവർക്ക് പരിശീലനങ്ങളിൽ പങ്കെടുക്കാവുന്നതാണ്.', 'Note: Parents can also log in using their child’s Student ID and Password from their own mobile phones to complete homework and learning tasks together.')}
        </div>
      </div>
    </div>
  );
};

export default ParentProfile;
