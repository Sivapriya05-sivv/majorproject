import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Building, ArrowLeft, AlertCircle, Sparkles, Mail } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/common/Button';
import Ollie from '../../components/mascot/Ollie';
import soundEffects from '../../utils/soundSynth';
import { SAMPLE_SCHOOL } from '../../data/sampleUsers';
import { classService } from '../../services/classService';

export const StudentLogin = () => {
  const { loginStudent } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [studentsList, setStudentsList] = useState([]);
  const [schoolCode, setSchoolCode] = useState(SAMPLE_SCHOOL.code);
  const [studentIdOrEmail, setStudentIdOrEmail] = useState('STU101');
  const [password, setPassword] = useState('student123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const list = classService.getAllStudents();
    setStudentsList(list);
    if (list.length > 0) {
      setStudentIdOrEmail(list[0].studentIdNumber || 'STU101');
      setPassword(list[0].password || 'student123');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await loginStudent(schoolCode, studentIdOrEmail, password);
      soundEffects.playSuccess();
      navigate('/student/dashboard');
    } catch (err) {
      soundEffects.playTryAgain();
      setError(err.message || 'Login failed. Please check student details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-4xl border-3 border-amber-300 shadow-soft-lg p-7 sm:p-9 animate-scaleUp">
        {/* Back Link */}
        <Link
          to="/welcome"
          onClick={() => soundEffects.playPop()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('പിന്നോട്ട്', 'Back to Welcome')}</span>
        </Link>

        {/* Mascot & Header */}
        <div className="text-center mb-6">
          <Ollie state="happy" size="md" className="mx-auto mb-2" />
          <span className="text-[11px] font-black text-amber-900 uppercase tracking-wider bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            {t('വിദ്യാർത്ഥി & രക്ഷിതാവ് പോർട്ടൽ', 'Student & Parent Portal')}
          </span>
          <h2 className="text-2xl font-black text-slate-800 mt-2">
            {t('വിദ്യാർത്ഥി പ്രവേശനം', 'Student Login')}
          </h2>
          <p className="text-xs font-bold text-slate-500 mt-1">
            {t('ഐഡി കാർഡിലുള്ള നമ്പറോ ഇമെയിലോ നൽകൂ!', 'Enter your Student ID or Email and Password!')}
          </p>
        </div>

        {error && (
          <div className="p-3.5 mb-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* School ID */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              {t('സ്കൂൾ ഐഡി (School ID)', 'School ID')}
            </label>
            <div className="relative">
              <Building className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value)}
                placeholder="e.g. SCH001"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 font-bold text-sm bg-amber-50/20"
              />
            </div>
          </div>

          {/* Student ID Number or Email */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              {t('സ്റ്റുഡന്റ് ഐഡി അല്ലെങ്കിൽ ഇമെയിൽ (Student ID or Email)', 'Student ID Number or Email')}
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={studentIdOrEmail}
                onChange={(e) => setStudentIdOrEmail(e.target.value)}
                placeholder="e.g. STU101 or aarav@school.edu"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 font-bold text-sm bg-amber-50/20"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-extrabold text-slate-700">
                {t('പാസ്‌വേഡ് (Password)', 'Password')}
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] font-bold text-amber-800 hover:underline"
              >
                {t('പാസ്‌വേഡ് മറന്നോ?', 'Forgot Password?')}
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 font-bold text-sm bg-amber-50/20"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="yellow"
            size="lg"
            fullWidth
            loading={loading}
            className="mt-6"
          >
            {t('കളിച്ചു തുടങ്ങാം! (Start Adventure)', 'Start Learning Adventure!')}
          </Button>
        </form>

        {/* Quick hint of registered students */}
        <div className="mt-6 pt-4 border-t border-amber-100">
          <p className="text-[11px] font-bold text-slate-500 text-center mb-2">
            {t('രജിസ്റ്റർ ചെയ്ത അക്കൗണ്ടുകൾ (Quick Select):', 'Registered Student Accounts:')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-h-24 overflow-y-auto">
            {studentsList.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  soundEffects.playPop();
                  setStudentIdOrEmail(st.studentIdNumber || st.email);
                  setPassword(st.password);
                }}
                className="text-[11px] font-black px-2.5 py-1 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200"
              >
                {st.avatar} {st.studentIdNumber} ({st.groupCode})
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
