import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, BookOpen, Tv, CheckSquare, ClipboardList, Sparkles, Star, Plus,
  Settings2, Volume2, VolumeX, Eye, ShieldCheck, Mail, Building,
  Search, Trash2, Award, ChevronRight, UserPlus, AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import Ollie from '../../components/mascot/Ollie';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import StudentCard from '../../components/cards/StudentCard';
import soundEffects from '../../utils/soundSynth';
import { classService } from '../../services/classService';
import { homeworkService } from '../../services/homeworkService';
import { assessmentService } from '../../services/assessmentService';
import { ALL_MODULES } from '../../data/modulesData';

export const TeacherDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const {
    soundEnabled,
    setSoundEnabled,
    narrationEnabled,
    setNarrationEnabled,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast
  } = useAccessibility();

  const [students, setStudents] = useState([]);
  const [homeworkList, setHomeworkList] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Add Student Modal State
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [newStudentForm, setNewStudentForm] = useState({
    fullName: '',
    fullName_ml: '',
    studentIdNumber: '',
    email: '',
    groupCode: 'care',
    password: 'student123'
  });
  const [formError, setFormError] = useState('');

  // Individual Actions Modals
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [assessModalOpen, setAssessModalOpen] = useState(false);
  const [homeworkModalOpen, setHomeworkModalOpen] = useState(false);

  // Form states
  const [selectedModuleId, setSelectedModuleId] = useState('care-m01');
  const [understandingLevel, setUnderstandingLevel] = useState('independent');
  const [assessmentScore, setAssessmentScore] = useState(10);
  const [teacherNotes, setTeacherNotes] = useState('');

  const [hwModuleId, setHwModuleId] = useState('care-m01');
  const [hwInstructions, setHwInstructions] = useState('');
  const [hwDueDate, setHwDueDate] = useState('');
  const [hwGameCode, setHwGameCode] = useState('picture_match');

  const loadData = async () => {
    const st = await classService.getTeacherAssignedStudents(user?.id);
    setStudents(st);
    const hw = await homeworkService.getHomeworkByTeacher(user?.id);
    setHomeworkList(hw);
    const ass = assessmentService.getAllAssessments();
    setAssessments(ass);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const toggleSound = () => {
    soundEffects.playPop();
    setSoundEnabled(prev => !prev);
  };

  // Add student handler
  const handleAddStudentSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await classService.addStudent(newStudentForm);
      soundEffects.playSuccess();
      setAddStudentOpen(false);
      setNewStudentForm({
        fullName: '',
        fullName_ml: '',
        studentIdNumber: '',
        email: '',
        groupCode: 'care',
        password: 'student123'
      });
      await loadData();
    } catch (err) {
      soundEffects.playTryAgain();
      setFormError(err.message || 'Failed to add student');
    }
  };

  // Remove student handler
  const handleRemoveStudent = async (studentId, studentName) => {
    if (window.confirm(`Are you sure you want to remove ${studentName}?`)) {
      await classService.removeStudent(studentId);
      soundEffects.playPop();
      await loadData();
    }
  };

  // Save Assessment
  const handleSaveAssessment = async (e) => {
    e.preventDefault();
    await assessmentService.recordAssessment({
      studentId: selectedStudent.id,
      teacherId: user?.id,
      moduleId: selectedModuleId,
      lessonId: `${selectedModuleId}-l01`,
      understandingLevel,
      score: Number(assessmentScore),
      teacherNotes
    });
    soundEffects.playSuccess();
    setAssessModalOpen(false);
    setTeacherNotes('');
    await loadData();
  };

  // Save Homework
  const handleSaveHomework = async (e) => {
    e.preventDefault();
    const mod = ALL_MODULES.find(m => m.id === hwModuleId);
    await homeworkService.assignHomework({
      teacherId: user?.id || 'teacher-priya-01',
      studentId: selectedStudent.id,
      moduleTitle_ml: mod?.title_ml || 'പാഠം',
      moduleTitle_en: mod?.title_en || 'Module',
      lessonTitle_ml: `${mod?.title_ml} – ഹോംവർക്ക്`,
      lessonTitle_en: `${mod?.title_en} Home Activity`,
      gameCode: hwGameCode,
      instructions_ml: hwInstructions,
      instructions_en: hwInstructions,
      dueDate: hwDueDate
    });
    soundEffects.playSuccess();
    setHomeworkModalOpen(false);
    setHwInstructions('');
    await loadData();
  };

  // Filter students based on search
  const filteredStudents = students.filter(s => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.fullName?.toLowerCase().includes(q) ||
      s.fullName_ml?.toLowerCase().includes(q) ||
      s.studentIdNumber?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      s.groupCode?.toLowerCase().includes(q)
    );
  });

  const pendingSubmissions = homeworkList.filter(h => h.status === 'submitted');
  const teacherDisplayName = user?.fullName_ml || user?.fullName || 'പ്രിയ ലക്ഷ്മി ടീച്ചർ';

  return (
    <div className="space-y-10 animate-fadeIn pb-12">
      {/* =========================================
          SECTION 1: WELCOME SECTION
          ========================================= */}
      <section aria-label="Welcome Section" className="p-6 sm:p-8 rounded-4xl bg-gradient-to-r from-brand-purple via-indigo-600 to-purple-800 text-white shadow-soft-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 text-purple-100 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('സ്പെഷ്യൽ എഡ്യൂക്കേറ്റർ ഡാഷ്‌ബോർഡ്', 'Special Educator Hub')}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            {t(`സ്വാഗതം, ${teacherDisplayName}!`, `Welcome, ${user?.fullName || 'Teacher'}!`)}
          </h2>
          <p className="text-xs sm:text-sm text-purple-200/90 max-w-xl leading-relaxed">
            {t(
              'നിങ്ങൾ നിയന്ത്രിക്കുന്ന 4 ലേണിംഗ് ഗ്രൂപ്പുകളും 36 പാഠ്യവിഭാഗങ്ങളും ക്ലാസ്സ് റൂം ടിവിയിലൂടെ പഠിപ്പിക്കാം.',
              'Teach across all 4 learning groups and 36 exact curriculum modules via Classroom TV.'
            )}
          </p>
        </div>

        {/* Classroom TV Primary Button */}
        <Link
          to="/classroom-tv"
          onClick={() => soundEffects.playPop()}
          className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-3xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-base shadow-bubbly-yellow hover:scale-105 active:translate-y-1 transition-all"
        >
          <Tv className="w-6 h-6" />
          <span>{t('ക്ലാസ്സ് റൂം ടിവി തുടങ്ങൂ', 'Launch Classroom TV')}</span>
        </Link>
      </section>

      {/* =========================================
          SECTION 2: SETTINGS SECTION
          ========================================= */}
      <section aria-label="Settings Section" className="p-6 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-purple-50 gap-2">
          <div className="flex items-center gap-2.5">
            <Settings2 className="w-5 h-5 text-brand-purple" />
            <h3 className="text-base font-black text-slate-800">
              {t('സെറ്റിംഗ്സ് & സെൻസറി നിയന്ത്രണങ്ങൾ (Settings)', 'Settings & Sensory Controls')}
            </h3>
          </div>
          <Link
            to="/teacher/settings"
            className="text-xs font-bold text-brand-purple hover:underline flex items-center gap-1"
          >
            <span>{t('എല്ലാ ക്രമീകരണങ്ങളും കാണുക →', 'Full Settings & Teacher Management →')}</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Sound Toggle - Sound ON: Volume2 | Sound OFF: VolumeX */}
          <button
            type="button"
            onClick={toggleSound}
            className={`p-3.5 rounded-2xl border text-xs font-black flex items-center justify-between transition-all ${
              soundEnabled
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-sm'
                : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
          >
            <span className="flex items-center gap-2">
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-emerald-600" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-400" />
              )}
              <span>{t('ശബ്ദം (Sound)', 'Sound')}</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-white border">
              {soundEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Speech Narration Toggle */}
          <button
            type="button"
            onClick={() => setNarrationEnabled(prev => !prev)}
            className={`p-3.5 rounded-2xl border text-xs font-black flex items-center justify-between transition-all ${
              narrationEnabled
                ? 'bg-purple-50 border-purple-300 text-brand-purple shadow-sm'
                : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>{t('വിവരണം (Speech)', 'Narration')}</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-white border">
              {narrationEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Reduced Motion Toggle */}
          <button
            type="button"
            onClick={() => setReducedMotion(prev => !prev)}
            className={`p-3.5 rounded-2xl border text-xs font-black flex items-center justify-between transition-all ${
              reducedMotion
                ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
                : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>🧘</span>
              <span>{t('ശാന്തം (Calm)', 'Motion')}</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-white border">
              {reducedMotion ? 'CALM' : 'NORM'}
            </span>
          </button>

          {/* High Contrast Toggle */}
          <button
            type="button"
            onClick={() => setHighContrast(prev => !prev)}
            className={`p-3.5 rounded-2xl border text-xs font-black flex items-center justify-between transition-all ${
              highContrast
                ? 'bg-sky-50 border-sky-300 text-sky-900 shadow-sm'
                : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
          >
            <span className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span>{t('കോൺട്രാസ്റ്റ്', 'Contrast')}</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-white border">
              {highContrast ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </section>

      {/* =========================================
          SECTION 3: TEACHER DETAILS SECTION
          ========================================= */}
      <section aria-label="Teacher Details Section" className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-purple-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-pastel-lavender flex items-center justify-center text-2xl shadow-inner">
              {user?.avatar || '👩‍🏫'}
            </div>
            <div>
              <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                AUTHORIZED SPECIAL EDUCATOR
              </span>
              <h3 className="text-lg font-black text-slate-800 mt-0.5">
                {user?.fullName || 'Priya Lakshmi M.'} ({user?.fullName_ml || 'പ്രിയ ലക്ഷ്മി ടീച്ചർ'})
              </h3>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">
            {user?.designation || 'Special Educator & Learning Specialist'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold text-slate-700">
          <div className="p-3.5 rounded-2xl bg-purple-50/40 border border-purple-100 flex items-center gap-3">
            <Building className="w-5 h-5 text-brand-purple flex-shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block font-extrabold">{t('സ്കൂൾ ഐഡി', 'School ID')}</span>
              <span className="font-black text-slate-800">{user?.schoolId || 'SCH001'} (Kerala Inclusive Model School)</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50/40 border border-purple-100 flex items-center gap-3">
            <Mail className="w-5 h-5 text-brand-purple flex-shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block font-extrabold">{t('ഇമെയിൽ', 'Registered Email')}</span>
              <span className="font-black text-slate-800">{user?.email || 'teacher@school.edu'}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50/40 border border-purple-100 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-brand-purple flex-shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 block font-extrabold">{t('അനുവദിച്ച ഗ്രൂപ്പുകൾ', 'Curriculum Access')}</span>
              <span className="font-black text-slate-800">4 Groups • 36 Modules Full Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: STUDENT DETAILS (STATISTICS)
          ========================================= */}
      <section aria-label="Student Details Section" className="space-y-4">
        <div>
          <h3 className="text-lg font-black text-slate-800">
            {t('വിദ്യാർത്ഥി അവലോകനം (Student Details & Metrics)', 'Student Details & Metrics')}
          </h3>
          <p className="text-xs font-bold text-slate-500">
            {t('ക്ലാസ്സിലെ പഠന പുരോഗതിയും സമർപ്പണങ്ങളും', 'Overview of class enrollments, activities and performance')}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card color="purple" bordered={true} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-200/60 flex items-center justify-center text-brand-purple">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-slate-800">{students.length}</span>
              <p className="text-xs font-bold text-slate-500">{t('വിദ്യാർത്ഥികൾ', 'Total Students')}</p>
            </div>
          </Card>

          <Card color="sky" bordered={true} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-200/60 flex items-center justify-center text-sky-700">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-slate-800">36</span>
              <p className="text-xs font-bold text-slate-500">{t('പാഠ്യവിഭാഗങ്ങൾ', 'Total Modules')}</p>
            </div>
          </Card>

          <Card color="yellow" bordered={true} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-200/60 flex items-center justify-center text-amber-700">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-slate-800">{pendingSubmissions.length}</span>
              <p className="text-xs font-bold text-slate-500">{t('പരിശോധിക്കാനുള്ള HW', 'Pending Review')}</p>
            </div>
          </Card>

          <Card color="mint" bordered={true} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-200/60 flex items-center justify-center text-emerald-700">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-slate-800">{assessments.length}</span>
              <p className="text-xs font-bold text-slate-500">{t('വിലയിരുത്തലുകൾ', 'Assessments Saved')}</p>
            </div>
          </Card>
        </div>
      </section>

      {/* =========================================
          SECTION 5: STUDENT LIST SECTION
          ========================================= */}
      <section aria-label="Student List Section" className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2">
          <div>
            <h3 className="text-lg font-black text-slate-800">
              {t('വിദ്യാർത്ഥി പട്ടിക (Student List)', 'Student List & Roster')}
            </h3>
            <p className="text-xs font-bold text-slate-500">
              {t('വിദ്യാർത്ഥികളെ ചേർക്കുക, ഒഴിവാക്കുക, പരിശോധിക്കുക', 'Manage enrolled students, assess individually or assign homework')}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder={t('പേര് അല്ലെങ്കിൽ ഐഡി...', 'Search student name, ID or email...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs font-bold rounded-2xl border border-purple-200 bg-white"
              />
            </div>

            {/* Add Student Button */}
            <Button
              variant="purple"
              size="sm"
              icon={UserPlus}
              onClick={() => {
                soundEffects.playPop();
                setAddStudentOpen(true);
              }}
            >
              {t('കുട്ടിയെ ചേർക്കുക', 'Add Student')}
            </Button>
          </div>
        </div>

        {/* Student Cards Grid or No Results */}
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredStudents.map((st) => (
              <div key={st.id} className="relative group">
                <StudentCard
                  student={st}
                  onAssess={() => {
                    setSelectedStudent(st);
                    setAssessModalOpen(true);
                  }}
                  onAssignHomework={() => {
                    setSelectedStudent(st);
                    setHomeworkModalOpen(true);
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveStudent(st.id, st.fullName)}
                  className="absolute top-3 right-3 p-1.5 rounded-xl bg-white/80 hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors shadow-sm"
                  title={t('വിദ്യാർത്ഥിയെ നീക്കം ചെയ്യുക', 'Remove Student')}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-4xl bg-white border-2 border-dashed border-purple-200 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
            <h4 className="text-base font-black text-slate-800">
              {t('വിദ്യാർത്ഥികളെ കണ്ടെത്താനായില്ല', 'No Results Found')}
            </h4>
            <p className="text-xs font-bold text-slate-500">
              {t(
                `"${searchQuery}" എന്നതിന് അനുയോജ്യമായ കുട്ടികളൊന്നും ലിസ്റ്റിലില്ല.`,
                `No enrolled students match "${searchQuery}". Check spelling or add a new student.`
              )}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchQuery('')}
            >
              {t('തിരച്ചിൽ റദ്ദാക്കുക', 'Clear Search')}
            </Button>
          </div>
        )}
      </section>

      {/* =========================================
          SECTION 6: MODULES SECTION
          ========================================= */}
      <section aria-label="Modules Section" className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-lg font-black text-slate-800">
              {t('4 ലേണിംഗ് ഗ്രൂപ്പുകൾ & 36 പാഠ്യവിഭാഗങ്ങൾ (Modules)', '4 Curriculum Groups & 36 Modules')}
            </h3>
            <p className="text-xs font-bold text-slate-500">
              {t('എല്ലാ ഗ്രൂപ്പുകളിലെയും പാഠങ്ങൾ നേരിട്ട് ക്ലാസ്സ് റൂം ടിവിയിലൂടെ പഠിപ്പിക്കാം', 'Select any module to start visual lessons and turn-taking activities')}
            </p>
          </div>
          <Link to="/teacher/modules" className="text-xs font-black text-brand-purple hover:underline">
            {t('എല്ലാ 36 മോഡ്യൂളുകളും കാണുക →', 'Explore All 36 Modules →')}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-pink-50 border-2 border-pink-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black text-pink-700 bg-white px-2.5 py-0.5 rounded-full border border-pink-200">
                11 പാഠ്യവിഭാഗങ്ങൾ
              </span>
              <h4 className="text-base font-black text-slate-800 mt-2">കെയർ ഗ്രൂപ്പ് (Care Group)</h4>
              <p className="text-xs text-slate-600 mt-1">ഇന്ദ്രിയ പഠനം, സ്വന്തം പേര്, നിറങ്ങൾ, ആകൃതികൾ, ചലനശേഷി.</p>
            </div>
            <Link to="/teacher/modules?group=care" className="mt-4 text-xs font-black text-pink-700 hover:underline flex items-center gap-1">
              <span>പാഠങ്ങൾ കാണുക</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-3xl bg-sky-50 border-2 border-sky-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black text-sky-700 bg-white px-2.5 py-0.5 rounded-full border border-sky-200">
                7 പാഠ്യവിഭാഗങ്ങൾ
              </span>
              <h4 className="text-base font-black text-slate-800 mt-2">പ്രൈമറി (Primary)</h4>
              <p className="text-xs text-slate-600 mt-1">അക്ഷരങ്ങൾ, സംഖ്യകൾ, ചുറ്റുമുള്ള ലോകം, ശുചിത്വം, സുരക്ഷ.</p>
            </div>
            <Link to="/teacher/modules?group=primary" className="mt-4 text-xs font-black text-sky-700 hover:underline flex items-center gap-1">
              <span>പാഠങ്ങൾ കാണുക</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-3xl bg-purple-50 border-2 border-purple-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black text-purple-700 bg-white px-2.5 py-0.5 rounded-full border border-purple-200">
                9 പാഠ്യവിഭാഗങ്ങൾ
              </span>
              <h4 className="text-base font-black text-slate-800 mt-2">സെക്കൻഡറി (Secondary)</h4>
              <p className="text-xs text-slate-600 mt-1">ഭിന്നസംഖ്യകൾ, വ്യക്തിശുചിത്വം, രോഗപ്രതിരോധം, സൂംബാ ഡാൻസ്.</p>
            </div>
            <Link to="/teacher/modules?group=secondary" className="mt-4 text-xs font-black text-purple-700 hover:underline flex items-center gap-1">
              <span>പാഠങ്ങൾ കാണുക</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black text-emerald-700 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                9 പാഠ്യവിഭാഗങ്ങൾ
              </span>
              <h4 className="text-base font-black text-slate-800 mt-2">വൊക്കേഷണൽ (Vocational)</h4>
              <p className="text-xs text-slate-600 mt-1">തൊഴിൽ പരിശീലനം, ലീഡർഷിപ്പ്, ഉത്സവങ്ങൾ, ഫോൺ മര്യാദകൾ.</p>
            </div>
            <Link to="/teacher/modules?group=vocational" className="mt-4 text-xs font-black text-emerald-700 hover:underline flex items-center gap-1">
              <span>പാഠങ്ങൾ കാണുക</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================
          MODAL: ADD STUDENT
          ========================================= */}
      <Modal
        isOpen={addStudentOpen}
        onClose={() => setAddStudentOpen(false)}
        title={t('പുതിയ വിദ്യാർത്ഥിയെ ചേർക്കുക', 'Add New Student')}
        size="md"
      >
        <form onSubmit={handleAddStudentSubmit} className="space-y-4">
          {formError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('വിദ്യാർത്ഥിയുടെ പേര് (English)', 'Student Name (English)')} *
            </label>
            <input
              type="text"
              required
              value={newStudentForm.fullName}
              onChange={(e) => setNewStudentForm({ ...newStudentForm, fullName: e.target.value })}
              placeholder="e.g. Rahul Das"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('മലയാളത്തിലുള്ള പേര് (Malayalam)', 'Student Name (Malayalam)')}
            </label>
            <input
              type="text"
              value={newStudentForm.fullName_ml}
              onChange={(e) => setNewStudentForm({ ...newStudentForm, fullName_ml: e.target.value })}
              placeholder="e.g. രാഹുൽ ദാസ്"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-slate-700 mb-1">
                {t('സ്റ്റുഡന്റ് ഐഡി (Student ID)', 'Student ID')} *
              </label>
              <input
                type="text"
                required
                value={newStudentForm.studentIdNumber}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, studentIdNumber: e.target.value.toUpperCase() })}
                placeholder="e.g. STU105"
                className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 mb-1">
                {t('ലേണിംഗ് ഗ്രൂപ്പ് (Group)', 'Learning Group')} *
              </label>
              <select
                value={newStudentForm.groupCode}
                onChange={(e) => setNewStudentForm({ ...newStudentForm, groupCode: e.target.value })}
                className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
              >
                <option value="care">കെയർ ഗ്രൂപ്പ് (Care)</option>
                <option value="primary">പ്രൈമറി (Primary)</option>
                <option value="secondary">സെക്കൻഡറി (Secondary)</option>
                <option value="vocational">വൊക്കേഷണൽ (Vocational)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('ഇമെയിൽ (Email - Optional)', 'Student Email')}
            </label>
            <input
              type="email"
              value={newStudentForm.email}
              onChange={(e) => setNewStudentForm({ ...newStudentForm, email: e.target.value })}
              placeholder="student@school.edu"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('പാസ്‌വേഡ് (Password)', 'Password')}
            </label>
            <input
              type="password"
              value={newStudentForm.password}
              onChange={(e) => setNewStudentForm({ ...newStudentForm, password: e.target.value })}
              placeholder="Default: student123"
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setAddStudentOpen(false)}>
              {t('റദ്ദാക്കുക', 'Cancel')}
            </Button>
            <Button type="submit" variant="purple">
              {t('കുട്ടിയെ ചേർക്കുക', 'Add Student')}
            </Button>
          </div>
        </form>
      </Modal>

      {/* =========================================
          MODAL: ASSESS INDIVIDUAL STUDENT
          ========================================= */}
      <Modal
        isOpen={assessModalOpen}
        onClose={() => setAssessModalOpen(false)}
        title={t(`വ്യക്തിഗത വിലയിരുത്തൽ: ${selectedStudent?.fullName}`, `Assess: ${selectedStudent?.fullName}`)}
        size="md"
      >
        <form onSubmit={handleSaveAssessment} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('പാഠ്യവിഭാഗം തിരഞ്ഞെടുക്കുക (Module)', 'Select Module')}
            </label>
            <select
              value={selectedModuleId}
              onChange={(e) => setSelectedModuleId(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            >
              {ALL_MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.moduleNumber}. {m.title_ml} ({m.title_en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('ധാരണാ നിലവാരം (Understanding Level)', 'Understanding Level')}
            </label>
            <select
              value={understandingLevel}
              onChange={(e) => setUnderstandingLevel(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            >
              <option value="independent">{t('സ്വതന്ത്രമായി ചെയ്തു (Independent Understanding)', 'Independent')}</option>
              <option value="with_guidance">{t('ടീച്ചറുടെ സഹായത്തോടെ (With Guidance)', 'With Guidance')}</option>
              <option value="developing">{t('വികസിച്ചു വരുന്നു (Developing)', 'Developing')}</option>
              <option value="needs_practice">{t('കൂടുതൽ പരിശീലനം വേണം (Needs Practice)', 'Needs Practice')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('സ്കോർ (Score / 10)', 'Score / 10')}
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={assessmentScore}
              onChange={(e) => setAssessmentScore(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('അധ്യാപികയുടെ കുറിപ്പ് (Teacher Observation Notes)', 'Observation Notes')}
            </label>
            <textarea
              rows={3}
              required
              value={teacherNotes}
              onChange={(e) => setTeacherNotes(e.target.value)}
              placeholder={t('കുട്ടിയുടെ പ്രതികരണവും പുരോഗതിയും രേഖപ്പെടുത്തുക...', 'Enter detailed observation...')}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setAssessModalOpen(false)}>
              {t('റദ്ദാക്കുക', 'Cancel')}
            </Button>
            <Button type="submit" variant="purple">
              {t('രേഖപ്പെടുത്തുക (Save Result)', 'Save Assessment')}
            </Button>
          </div>
        </form>
      </Modal>

      {/* =========================================
          MODAL: INDIVIDUAL HOMEWORK ASSIGNMENT
          ========================================= */}
      <Modal
        isOpen={homeworkModalOpen}
        onClose={() => setHomeworkModalOpen(false)}
        title={t(`വ്യക്തിഗത ഹോംവർക്ക് നൽകുക: ${selectedStudent?.fullName}`, `Assign Individual Homework: ${selectedStudent?.fullName}`)}
        size="md"
      >
        <form onSubmit={handleSaveHomework} className="space-y-4">
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
            ⚠️ {t('ശ്രദ്ധിക്കുക: വ്യക്തിഗത ഹോംവർക്ക് മാത്രമേ അനുവദിക്കൂ. ഗ്രൂപ്പ് ഹോംവർക്ക് നൽകരുത്.', 'Strict Rule: Group homework is NOT allowed. Assign tailored tasks for this student only.')}
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('പാഠ്യവിഭാഗം (Module)', 'Module')}
            </label>
            <select
              value={hwModuleId}
              onChange={(e) => setHwModuleId(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            >
              {ALL_MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.moduleNumber}. {m.title_ml} ({m.title_en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('വീട്ടുപരിശീലന ഗെയിം (Practice Game)', 'Practice Game')}
            </label>
            <select
              value={hwGameCode}
              onChange={(e) => setHwGameCode(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            >
              <option value="picture_match">ചിത്രവും നിഴലും പൊരുത്തപ്പെടുത്തൽ (Picture Match)</option>
              <option value="number_train">നമ്പർ ട്രെയിൻ അഡ്വഞ്ചർ (Number Train)</option>
              <option value="fruit_basket">പഴക്കൂട കളി (Fruit Basket)</option>
              <option value="healthy_food_sort">നല്ല ഭക്ഷണങ്ങൾ തരംതിരിക്കാം (Healthy Food Sort)</option>
              <option value="hygiene_routine">ശുചിത്വ ദിനചര്യ ക്രമം (Hygiene Routine)</option>
              <option value="memory_cards">ഓർമ്മച്ചെപ്പ് (Memory Cards)</option>
              <option value="smart_workshop">സ്മാർട്ട് വർക്ക്‌ഷോപ്പ് (Smart Workshop)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('രക്ഷിതാക്കൾക്കുള്ള ലളിതമായ നിർദ്ദേശങ്ങൾ (Parent/Child Instructions)', 'Instructions')}
            </label>
            <textarea
              rows={3}
              required
              value={hwInstructions}
              onChange={(e) => setHwInstructions(e.target.value)}
              placeholder={t('വീട്ടിൽ അമ്മയോടൊപ്പം ചെയ്യേണ്ട ലളിതമായ നിർദ്ദേശങ്ങൾ മലയാളത്തിൽ എഴുതുക...', 'Enter simple instructions...')}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 mb-1">
              {t('പൂർത്തിയാക്കേണ്ട തീയതി (Due Date)', 'Due Date')}
            </label>
            <input
              type="date"
              required
              value={hwDueDate}
              onChange={(e) => setHwDueDate(e.target.value)}
              className="w-full p-3 rounded-2xl border-2 border-purple-100 font-bold text-sm bg-purple-50/20"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setHomeworkModalOpen(false)}>
              {t('റദ്ദാക്കുക', 'Cancel')}
            </Button>
            <Button type="submit" variant="purple">
              {t('ഹോംവർക്ക് നൽകുക (Assign)', 'Assign Individual HW')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeacherDashboard;
