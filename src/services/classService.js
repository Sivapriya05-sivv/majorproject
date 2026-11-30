// SCHOOL & CLASS SERVICES
// Persistent Student Management, Teacher Assignment, Search & RLS-ready Local Fallback
import { supabase, isSupabaseConfigured } from './supabaseClient';
import storageHelper from '../utils/storageHelper';
import { SAMPLE_SCHOOL, SAMPLE_STUDENTS, SAMPLE_TEACHER } from '../data/sampleUsers';

const MANAGED_STUDENTS_KEY = 'managed_students';
const MANAGED_TEACHERS_KEY = 'managed_teachers';

export const schoolService = {
  async getSchoolByCode(schoolCode) {
    if (!schoolCode) return null;
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.from('schools').select('*').eq('school_code', schoolCode.toUpperCase()).single();
      if (error) throw error;
      return data;
    }
    if (schoolCode.trim().toUpperCase() === SAMPLE_SCHOOL.code) {
      return SAMPLE_SCHOOL;
    }
    return null;
  }
};

export const classService = {
  // Initialize and get all students (seeds SAMPLE_STUDENTS if empty)
  getAllStudents() {
    const saved = storageHelper.get(MANAGED_STUDENTS_KEY, null);
    if (!saved || !Array.isArray(saved) || saved.length === 0) {
      storageHelper.set(MANAGED_STUDENTS_KEY, SAMPLE_STUDENTS);
      return [...SAMPLE_STUDENTS];
    }
    return saved;
  },

  // Get teacher's assigned students
  async getTeacherAssignedStudents(teacherId) {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('teacher_students')
          .select('*, student:profiles!student_id(*)')
          .eq('teacher_id', teacherId);
        if (!error && data && data.length > 0) {
          return data.map(d => d.student);
        }
      } catch (e) {
        console.warn('Supabase fetch assigned students error:', e);
      }
    }
    return this.getAllStudents();
  },

  // Get student details by ID, Student ID number, or Email
  async getStudentDetails(identifier) {
    if (!identifier) return null;
    const cleanId = String(identifier).trim().toUpperCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .or(`id.eq.${identifier},student_id_number.eq.${cleanId},email.eq.${identifier}`)
          .single();
        if (!error && data) return data;
      } catch (e) {
        console.warn('Supabase getStudentDetails fallback:', e);
      }
    }

    const students = this.getAllStudents();
    return (
      students.find(
        s =>
          s.id === identifier ||
          s.studentIdNumber?.toUpperCase() === cleanId ||
          s.email?.toLowerCase() === String(identifier).toLowerCase()
      ) || students[0]
    );
  },

  // Add a new student
  async addStudent({ fullName, fullName_ml, studentIdNumber, email, groupCode, password }) {
    if (!fullName || !studentIdNumber) {
      throw new Error('Student name and Student ID number are required.');
    }

    const cleanNum = studentIdNumber.trim().toUpperCase();
    const currentStudents = this.getAllStudents();

    // Check duplicate Student ID
    const exists = currentStudents.some(s => s.studentIdNumber?.toUpperCase() === cleanNum);
    if (exists) {
      throw new Error(`Student ID "${cleanNum}" is already registered. Please choose another.`);
    }

    const groupNames = {
      care: { en: 'Care Group', ml: 'കെയർ ഗ്രൂപ്പ്' },
      primary: { en: 'Primary Group', ml: 'പ്രൈമറി ഗ്രൂപ്പ്' },
      secondary: { en: 'Secondary Group', ml: 'സെക്കൻഡറി ഗ്രൂപ്പ്' },
      vocational: { en: 'Vocational Group', ml: 'വൊക്കേഷണൽ ഗ്രൂപ്പ്' }
    };

    const targetGroup = groupCode || 'care';
    const newStudent = {
      id: `student-custom-${Date.now()}`,
      schoolId: SAMPLE_SCHOOL.code,
      studentIdNumber: cleanNum,
      email: email ? email.trim().toLowerCase() : `${cleanNum.toLowerCase()}@school.edu`,
      password: password || 'student123',
      role: 'student',
      fullName: fullName.trim(),
      fullName_ml: fullName_ml ? fullName_ml.trim() : fullName.trim(),
      avatar: ['👦', '👧', '🧑', '🧒', '🧕'][Math.floor(Math.random() * 5)],
      groupCode: targetGroup,
      groupName_en: groupNames[targetGroup]?.en || 'Care Group',
      groupName_ml: groupNames[targetGroup]?.ml || 'കെയർ ഗ്രൂപ്പ്',
      stars: 10,
      badges: ['STARTER'],
      completedLessons: 0,
      completedGames: 0,
      parentLinkedId: null,
      createdAt: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').insert({
          id: newStudent.id,
          role: 'student',
          full_name: newStudent.fullName,
          student_id_number: newStudent.studentIdNumber,
          email: newStudent.email
        });
      } catch (e) {
        console.warn('Supabase addStudent error:', e);
      }
    }

    const updated = [newStudent, ...currentStudents];
    storageHelper.set(MANAGED_STUDENTS_KEY, updated);
    return newStudent;
  },

  // Remove a student
  async removeStudent(studentId) {
    if (!studentId) throw new Error('Student ID is required to remove.');
    const currentStudents = this.getAllStudents();
    const updated = currentStudents.filter(s => s.id !== studentId && s.studentIdNumber !== studentId);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').delete().eq('id', studentId);
      } catch (e) {
        console.warn('Supabase removeStudent error:', e);
      }
    }

    storageHelper.set(MANAGED_STUDENTS_KEY, updated);
    return true;
  },

  // Robust Search for students
  searchStudents(query = '') {
    const students = this.getAllStudents();
    const q = query.trim().toLowerCase();
    if (!q) return students;

    return students.filter(s => {
      const matchNameEn = s.fullName?.toLowerCase().includes(q);
      const matchNameMl = s.fullName_ml?.toLowerCase().includes(q);
      const matchId = s.studentIdNumber?.toLowerCase().includes(q);
      const matchEmail = s.email?.toLowerCase().includes(q);
      const matchGroup = s.groupCode?.toLowerCase().includes(q);
      return matchNameEn || matchNameMl || matchId || matchEmail || matchGroup;
    });
  },

  // Teachers Management
  getAllTeachers() {
    const saved = storageHelper.get(MANAGED_TEACHERS_KEY, null);
    if (!saved || !Array.isArray(saved) || saved.length === 0) {
      storageHelper.set(MANAGED_TEACHERS_KEY, [SAMPLE_TEACHER]);
      return [SAMPLE_TEACHER];
    }
    return saved;
  },

  async addTeacher({ fullName, fullName_ml, email, password, designation }) {
    if (!fullName || !email) throw new Error('Teacher name and email are required.');
    const cleanEmail = email.trim().toLowerCase();
    const teachers = this.getAllTeachers();
    if (teachers.some(t => t.email.toLowerCase() === cleanEmail)) {
      throw new Error(`Teacher email "${cleanEmail}" is already registered.`);
    }

    const newTeacher = {
      id: `teacher-custom-${Date.now()}`,
      schoolId: SAMPLE_SCHOOL.code,
      role: 'teacher',
      email: cleanEmail,
      password: password || 'password123',
      fullName: fullName.trim(),
      fullName_ml: fullName_ml ? fullName_ml.trim() : fullName.trim(),
      avatar: '👩‍🏫',
      designation: designation || 'Special Educator',
      assignedGroups: ['care', 'primary', 'secondary', 'vocational'],
      assignedStudentIds: ['student-aarav-101', 'student-diya-102', 'student-advaith-103', 'student-fathima-104']
    };

    const updated = [...teachers, newTeacher];
    storageHelper.set(MANAGED_TEACHERS_KEY, updated);
    return newTeacher;
  }
};

export default classService;
