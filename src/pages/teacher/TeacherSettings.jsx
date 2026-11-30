import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, User, Building, Mail, Database, Settings2, Sparkles,
  CheckCircle2, AlertTriangle, UserPlus, Users, Plus, Volume2, VolumeX
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import Ollie from '../../components/mascot/Ollie';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import soundEffects from '../../utils/soundSynth';
import { isSupabaseConfigured } from '../../services/supabaseClient';
import { classService } from '../../services/classService';

export const TeacherSettings = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const {
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
    soundEnabled,
    setSoundEnabled,
    narrationEnabled,
    setNarrationEnabled
  } = useAccessibility();

  const [savedNotice, setSavedNotice] = useState(false);
  const [teachersList, setTeachersList] = useState([]);
  const [addTeacherModalOpen, setAddTeacherModalOpen] = useState(false);
  const [newTeacherForm, setNewTeacherForm] = useState({
    fullName: '',
    fullName_ml: '',
    email: '',
    password: 'password123',
    designation: 'Special Educator & Learning Specialist'
  });
  const [addError, setAddError] = useState('');

  const loadTeachers = () => {
    const list = classService.getAllTeachers();
    setTeachersList(list);
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  const handleSavePreferences = () => {
    soundEffects.playSuccess();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleAddTeacherSubmit = async (e) => {
    e.preventDefault();
    setAddError('');
    try {
      await classService.addTeacher(newTeacherForm);
      soundEffects.playSuccess();
      setAddTeacherModalOpen(false);
      setNewTeacherForm({
        fullName: '',
        fullName_ml: '',
        email: '',
        password: 'password123',
        designation: 'Special Educator & Learning Specialist'
      });
      loadTeachers();
    } catch (err) {
      soundEffects.playTryAgain();
      setAddError(err.message || 'Failed to add teacher');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-black text-brand-purple uppercase tracking-wider">
          {t('അധ്യാപക പ്രൊഫൈലും ക്രമീകരണങ്ങളും', 'Teacher Profile & Settings')}
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          {t('ക്രമീകരണങ്ങൾ (Settings)', 'Settings & Account Profile')}
        </h2>
        <p className="text-xs font-bold text-slate-500 mt-1">
          {t('അധ്യാപക അക്കൗണ്ട് വിവരങ്ങളും സിസ്റ്റം സ്റ്റാറ്റസും', 'Manage educator details, accessibility controls and database status')}
        </p>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-800 font-bold text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{t('ക്രമീകരണങ്ങൾ വിജയകരമായി സേവ് ചെയ്തു!', 'Settings saved successfully!')}</span>
        </div>
      )}

      {/* Profile Info Card */}
      <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-purple-50">
          <div className="w-20 h-20 rounded-3xl bg-pastel-lavender flex items-center justify-center text-4xl shadow-inner">
            {user?.avatar || '👩‍🏫'}
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-brand-purple border border-purple-200">
              {user?.role?.toUpperCase()} • AUTHORIZED EDUCATOR
            </span>
            <h3 className="text-xl font-black text-slate-800 mt-1">
              {user?.fullName}
            </h3>
            <p className="text-xs font-bold text-brand-purple">
              {user?.fullName_ml || user?.fullName}
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {user?.designation || 'Special Educator & Learning Specialist'}
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-700">
          <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100">
            <span className="text-[10px] font-extrabold text-slate-400 block mb-1">
              {t('സ്കൂൾ കോഡ് (School ID)', 'School ID')}
            </span>
            <span className="text-sm font-black text-slate-800">
              {user?.schoolId || 'SCH001'} (Kerala Inclusive Model School)
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100">
            <span className="text-[10px] font-extrabold text-slate-400 block mb-1">
              {t('ഔദ്യോഗിക ഇമെയിൽ (Email)', 'Email Address')}
            </span>
            <span className="text-sm font-black text-slate-800">
              {user?.email || 'teacher@school.edu'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 sm:col-span-2">
            <span className="text-[10px] font-extrabold text-slate-400 block mb-1">
              {t('അനുവദിച്ച ഗ്രൂപ്പുകൾ (Authorized Groups)', 'Assigned Curriculum Groups')}
            </span>
            <div className="flex flex-wrap gap-2 mt-1">
              {['care (കെയർ)', 'primary (പ്രൈമറി)', 'secondary (സെക്കൻഡറി)', 'vocational (വൊക്കേഷണൽ)'].map((g, idx) => (
                <span key={idx} className="px-3 py-1 rounded-full bg-white text-brand-purple border border-purple-200 text-xs font-black">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* School Teachers Management Card */}
      <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-purple-50">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-brand-purple" />
            <div>
              <h4 className="text-base font-black text-slate-800">
                {t('അംഗീകൃത അധ്യാപകരുടെ പട്ടിക', 'Authorized Educators List')}
              </h4>
              <p className="text-xs text-slate-500">
                School-authorized special educators for SCH001
              </p>
            </div>
          </div>

          <Button
            variant="purple"
            size="sm"
            icon={UserPlus}
            onClick={() => {
              soundEffects.playPop();
              setAddTeacherModalOpen(true);
            }}
          >
            {t('അധ്യാപകരെ ചേർക്കുക', 'Add Educator')}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {teachersList.map((tea) => (
            <div key={tea.id || tea.email} className="p-4 rounded-2xl bg-purple-50/30 border border-purple-100 flex items-center gap-3">
              <span className="text-3xl p-2 bg-white rounded-xl shadow-xs">{tea.avatar || '👩‍🏫'}</span>
              <div className="min-w-0 flex-1">
                <h5 className="text-xs font-black text-slate-800 truncate">{tea.fullName}</h5>
                <p className="text-[11px] font-bold text-brand-purple truncate">{tea.fullName_ml || tea.fullName}</p>
                <p className="text-[10px] text-slate-500 truncate">{tea.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessibility Preferences */}
      <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex items-center gap-3">
          <Settings2 className="w-6 h-6 text-brand-purple" />
          <h4 className="text-base font-black text-slate-800">
            {t('ഡിസ്‌പ്ലേ & സെൻസറി ക്രമീകരണങ്ങൾ', 'Display & Sensory Controls')}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
            <span className="text-xs font-black text-slate-700 flex items-center gap-2">
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              <span>{t('ശബ്ദ പ്രതികരണങ്ങൾ (Sound Effects)', 'Audio Sound Effects')}</span>
            </span>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="w-5 h-5 accent-brand-purple rounded cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
            <span className="text-xs font-black text-slate-700">
              {t('മലയാളം ഓഡിയോ വിവരണം (Speech Narration)', 'Malayalam Narration')}
            </span>
            <input
              type="checkbox"
              checked={narrationEnabled}
              onChange={(e) => setNarrationEnabled(e.target.checked)}
              className="w-5 h-5 accent-brand-purple rounded cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
            <span className="text-xs font-black text-slate-700">
              {t('ശാന്തമായ ചലനം (Reduced Motion)', 'Reduced Motion (ADHD)')}
            </span>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="w-5 h-5 accent-brand-purple rounded cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
            <span className="text-xs font-black text-slate-700">
              {t('വ്യക്തമായ നിറങ്ങൾ (High Contrast)', 'High Contrast Mode')}
            </span>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={(e) => setHighContrast(e.target.checked)}
              className="w-5 h-5 accent-brand-purple rounded cursor-pointer"
            />
          </div>
        </div>

        <Button variant="purple" onClick={handleSavePreferences} className="mt-4">
          {t('സേവ് ചെയ്യുക', 'Save Settings')}
        </Button>
      </div>

      {/* Database & Supabase Integration Status Card */}
      <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-brand-purple" />
            <div>
              <h4 className="text-base font-black text-slate-800">
                {t('ഡാറ്റാബേസ് കണക്ഷൻ സ്റ്റാറ്റസ് (Supabase Status)', 'Database Connection Status')}
              </h4>
              <p className="text-xs text-slate-500">
                PostgreSQL schema, RLS policies and local fallback store
              </p>
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-black border ${
              isSupabaseConfigured
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-amber-100 text-amber-800 border-amber-300'
            }`}
          >
            {isSupabaseConfigured ? 'Live Supabase Connected' : 'Local Persistent Development Mode'}
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
          ℹ️ <strong>Development Mode:</strong> Operating with offline local storage persistence. All 36 modules, 4 groups, students, assessments, and game progress are persistent. Supabase live backend integration will be activated in the next phase as planned.
        </p>
      </div>

      {/* Modal: Add Teacher */}
      <Modal
        isOpen={addTeacherModalOpen}
        onClose={() => setAddTeacherModalOpen(false)}
        title={t('പുതിയ അധ്യാപകരെ ചേർക്കുക', 'Add Authorized Educator')}
        size="md"
      >
        <form onSubmit={handleAddTeacherSubmit} className="space-y-4">
          {addError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
              {addError}
            </div>
          )}

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('അധ്യാപകന്റെ പേര് (English)', 'Teacher Name (English)')} *
            </label>
            <input
              type="text"
              required
              value={newTeacherForm.fullName}
              onChange={(e) => setNewTeacherForm({ ...newTeacherForm, fullName: e.target.value })}
              placeholder="e.g. Radhika Menon"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('മലയാളത്തിലുള്ള പേര് (Malayalam)', 'Teacher Name (Malayalam)')}
            </label>
            <input
              type="text"
              value={newTeacherForm.fullName_ml}
              onChange={(e) => setNewTeacherForm({ ...newTeacherForm, fullName_ml: e.target.value })}
              placeholder="e.g. രാധിക മേനോൻ"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('ഇമെയിൽ വിലാസം (Email)', 'Email Address')} *
            </label>
            <input
              type="email"
              required
              value={newTeacherForm.email}
              onChange={(e) => setNewTeacherForm({ ...newTeacherForm, email: e.target.value })}
              placeholder="radhika@school.edu"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('പാസ്‌വേഡ് (Password)', 'Password')}
            </label>
            <input
              type="password"
              value={newTeacherForm.password}
              onChange={(e) => setNewTeacherForm({ ...newTeacherForm, password: e.target.value })}
              placeholder="Default: password123"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('തസ്തിക (Designation)', 'Designation')}
            </label>
            <input
              type="text"
              value={newTeacherForm.designation}
              onChange={(e) => setNewTeacherForm({ ...newTeacherForm, designation: e.target.value })}
              placeholder="Special Educator"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setAddTeacherModalOpen(false)}>
              {t('റദ്ദാക്കുക', 'Cancel')}
            </Button>
            <Button type="submit" variant="purple">
              {t('അധ്യാപകരെ ചേർക്കുക', 'Add Educator')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeacherSettings;
