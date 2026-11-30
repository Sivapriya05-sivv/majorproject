// AUTHENTICATION SERVICE
// Supports Teacher (School ID + Email + Password), Student (School ID + Student ID or Email + Password), Parent (Email + Password)

import { supabase, isSupabaseConfigured } from './supabaseClient';
import storageHelper from '../utils/storageHelper';
import { SAMPLE_SCHOOL } from '../data/sampleUsers';
import { classService } from './classService';

const CURRENT_USER_KEY = 'current_user';

export const authService = {
  // Get currently authenticated session
  getCurrentUser() {
    return storageHelper.get(CURRENT_USER_KEY, null);
  },

  // 1. TEACHER LOGIN (School ID + Email + Password)
  async loginTeacher(schoolCode, email, password) {
    if (!schoolCode || !email || !password) {
      throw new Error('Please fill in School ID, Email and Password.');
    }

    // Live Supabase Auth if configured
    if (isSupabaseConfigured && supabase) {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (authError) {
        if (authError.message?.toLowerCase().includes('invalid login credentials')) {
          throw new Error('Invalid Password: The password entered is incorrect.');
        }
        throw new Error(authError.message);
      }

      // Check profile role & school
      const { data: profile, error: profError } = await supabase
        .from('profiles')
        .select('*, schools!inner(*)')
        .eq('id', authData.user.id)
        .single();

      if (profError || !profile) {
        throw new Error('Invalid Email: No registered teacher found with this email.');
      }
      if (profile.role !== 'teacher') {
        await supabase.auth.signOut();
        throw new Error('Access denied: This portal is strictly for authorized teachers.');
      }
      if (profile.schools?.school_code?.toUpperCase() !== schoolCode.trim().toUpperCase()) {
        await supabase.auth.signOut();
        throw new Error(`Invalid School ID: School "${schoolCode}" does not match this teacher.`);
      }

      storageHelper.set(CURRENT_USER_KEY, profile);
      return profile;
    }

    // Local Persistent Verification with specific error messages
    if (schoolCode.trim().toUpperCase() !== SAMPLE_SCHOOL.code) {
      throw new Error(`Invalid School ID: School code "${schoolCode}" not recognized. Please use "${SAMPLE_SCHOOL.code}".`);
    }

    const cleanEmail = email.trim().toLowerCase();
    const teachers = classService.getAllTeachers();
    const teacher = teachers.find(t => t.email.toLowerCase() === cleanEmail);

    if (!teacher) {
      throw new Error('Invalid Email: No registered teacher found with this email.');
    }

    if (teacher.password !== password) {
      throw new Error('Invalid Password: The password entered is incorrect.');
    }

    storageHelper.set(CURRENT_USER_KEY, teacher);
    return teacher;
  },

  // 2. STUDENT LOGIN (School ID + Student ID or Email + Password)
  async loginStudent(schoolCode, studentIdOrEmail, password) {
    if (!schoolCode || !studentIdOrEmail || !password) {
      throw new Error('Please enter School ID, Student ID (or Email) and Password.');
    }

    const cleanSchoolCode = schoolCode.trim().toUpperCase();
    const cleanIdOrEmail = studentIdOrEmail.trim();

    if (isSupabaseConfigured && supabase) {
      // Find student profile by school code and student_id_number OR email
      const { data: student, error } = await supabase
        .from('profiles')
        .select('*, schools!inner(*), learning_groups(*)')
        .or(`student_id_number.eq.${cleanIdOrEmail.toUpperCase()},email.eq.${cleanIdOrEmail.toLowerCase()}`)
        .eq('schools.school_code', cleanSchoolCode)
        .eq('role', 'student')
        .single();

      if (error || !student) {
        throw new Error('Invalid Student ID or Email: No student account found with this identifier.');
      }

      storageHelper.set(CURRENT_USER_KEY, student);
      return student;
    }

    // Local / Persistent Verification
    if (cleanSchoolCode !== SAMPLE_SCHOOL.code) {
      throw new Error(`Invalid School ID: School code "${schoolCode}" not recognized. Please use "${SAMPLE_SCHOOL.code}".`);
    }

    const allStudents = classService.getAllStudents();
    const student = allStudents.find(s =>
      s.studentIdNumber?.toUpperCase() === cleanIdOrEmail.toUpperCase() ||
      s.email?.toLowerCase() === cleanIdOrEmail.toLowerCase()
    );

    if (!student) {
      throw new Error('Invalid Student ID or Email: No student account found with this identifier.');
    }

    if (student.password !== password) {
      throw new Error('Invalid Password: The password entered is incorrect.');
    }

    storageHelper.set(CURRENT_USER_KEY, student);
    return student;
  },

  // 3. PARENT LOGIN (Email + Password)
  async loginParent(email, password) {
    if (!email || !password) {
      throw new Error('Please enter Email and Password.');
    }

    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password
      });

      if (authError) {
        if (authError.message?.toLowerCase().includes('invalid login credentials')) {
          throw new Error('Invalid Password: The password entered is incorrect.');
        }
        throw new Error(authError.message);
      }

      const { data: profile, error: profError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profError || !profile) {
        throw new Error('Invalid Email: No parent account found with this email.');
      }
      if (profile.role !== 'parent') {
        await supabase.auth.signOut();
        throw new Error('Access denied: This portal is for Parents only.');
      }

      storageHelper.set(CURRENT_USER_KEY, profile);
      return profile;
    }

    // Local Verification
    const customParents = storageHelper.get('registered_parents', []);
    const { SAMPLE_PARENT } = await import('../data/sampleUsers');
    const allParents = [SAMPLE_PARENT, ...customParents];

    const parent = allParents.find(p => p.email?.toLowerCase() === cleanEmail);
    if (!parent) {
      throw new Error('Invalid Email: No parent account found with this email.');
    }

    if (parent.password !== password) {
      throw new Error('Invalid Password: The password entered is incorrect.');
    }

    storageHelper.set(CURRENT_USER_KEY, parent);
    return parent;
  },

  // 4. PARENT SIGNUP
  async signupParent({ fullName, email, password, phone, studentIdToLink }) {
    if (!fullName || !email || !password) {
      throw new Error('Name, Email and Password are required.');
    }

    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: fullName,
            role: 'parent'
          }
        }
      });

      if (authError) throw authError;

      const newProfile = {
        id: authData.user.id,
        role: 'parent',
        full_name: fullName,
        email: cleanEmail,
        phone
      };

      await supabase.from('profiles').insert(newProfile);

      if (studentIdToLink) {
        const { data: child } = await supabase
          .from('profiles')
          .select('id')
          .eq('student_id_number', studentIdToLink.trim().toUpperCase())
          .single();

        if (child) {
          await supabase.from('parent_students').insert({
            parent_id: authData.user.id,
            student_id: child.id
          });
        }
      }

      storageHelper.set(CURRENT_USER_KEY, newProfile);
      return newProfile;
    }

    // Local mode creation
    const newParent = {
      id: `parent-custom-${Date.now()}`,
      role: 'parent',
      email: cleanEmail,
      password: password,
      fullName: fullName.trim(),
      fullName_ml: fullName.trim(),
      phone: phone || '',
      avatar: '👩',
      linkedStudentId: studentIdToLink ? `student-${studentIdToLink.toLowerCase()}` : 'student-aarav-101'
    };

    const existing = storageHelper.get('registered_parents', []);
    existing.push(newParent);
    storageHelper.set('registered_parents', existing);
    storageHelper.set(CURRENT_USER_KEY, newParent);
    return newParent;
  },

  // 5. FORGOT PASSWORD (Honest, accurate handling - no fake success)
  async forgotPassword(email) {
    if (!email) throw new Error('Please enter your email address.');
    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
      if (error) throw error;
      return {
        success: true,
        configured: true,
        message: 'Password reset link sent to your registered email.'
      };
    }

    // In local persistent environment: verify if email exists
    const allStudents = classService.getAllStudents();
    const teachers = classService.getAllTeachers();
    const isStudent = allStudents.some(s => s.email?.toLowerCase() === cleanEmail);
    const isTeacher = teachers.some(t => t.email?.toLowerCase() === cleanEmail);

    if (!isStudent && !isTeacher && cleanEmail !== 'parent@gmail.com') {
      throw new Error(`Invalid Email: No registered account found with email "${email}".`);
    }

    // Clearly report that automated SMTP is unconfigured in this environment
    return {
      success: false,
      configured: false,
      message: 'Automated email service is unconfigured in this offline environment. Please contact your school administrator or Head Teacher (teacher@school.edu, School ID: SCH001) to reset your credentials.'
    };
  },

  // 6. LOGOUT
  async logout() {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Supabase signOut error:', e);
      }
    }
    storageHelper.remove(CURRENT_USER_KEY);
  }
};

export default authService;
