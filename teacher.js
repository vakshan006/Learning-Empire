/**
 * Learning Empire - Teacher Module
 * Secured teacher accounts, student tracking, question management
 * Teacher questions are pushed into the game for their students
 */

const TeacherModule = (() => {
    const STORAGE_KEY = 'lqe_teachers';
    const CURRENT_KEY = 'lqe_current_teacher';
    const TEACHER_QUESTIONS_KEY = 'lqe_teacher_questions'; // Shared question pool

    function loadTeachers() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
        catch { return []; }
    }

    function saveTeachers(teachers) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));
    }

    // Simple hash for password (not cryptographic, but unique per teacher)
    function hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash |= 0;
        }
        return 'h_' + Math.abs(hash).toString(36) + '_' + btoa(password).slice(0, 8);
    }

    function createTeacher(name, password) {
        if (!name || !password || password.length < 4) return null;
        const teachers = loadTeachers();
        if (teachers.find(t => t.name.toLowerCase() === name.toLowerCase())) return null; // Already exists
        const teacher = {
            id: 'teacher_' + Date.now(),
            name,
            passwordHash: hashPassword(password),
            createdAt: new Date().toISOString(),
            customQuestions: [],
            quizzes: [],
            classrooms: [],
            assignedStudentIds: [] // Students linked to this teacher
        };
        teachers.push(teacher);
        saveTeachers(teachers);
        return teacher;
    }

    function loginTeacher(name, password) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t =>
            t.name.toLowerCase() === name.toLowerCase() &&
            t.passwordHash === hashPassword(password)
        );
        if (teacher) {
            localStorage.setItem(CURRENT_KEY, teacher.id);
            return teacher;
        }
        return null;
    }

    function getCurrentTeacher() {
        const id = localStorage.getItem(CURRENT_KEY);
        if (!id) return null;
        return loadTeachers().find(t => t.id === id) || null;
    }

    function logoutTeacher() {
        localStorage.removeItem(CURRENT_KEY);
    }

    // Add a custom question (with language and grade targeting)
    function addCustomQuestion(teacherId, question) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t => t.id === teacherId);
        if (!teacher) return false;
        question.id = 'cq_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
        question.createdAt = new Date().toISOString();
        question.teacherId = teacherId;
        teacher.customQuestions.push(question);
        saveTeachers(teachers);
        // Push to shared question pool so students see them
        pushQuestionToGame(question);
        return true;
    }

    // Push question to shared game pool (accessible during gameplay)
    function pushQuestionToGame(question) {
        try {
            const pool = JSON.parse(localStorage.getItem(TEACHER_QUESTIONS_KEY)) || [];
            pool.push(question);
            localStorage.setItem(TEACHER_QUESTIONS_KEY, JSON.stringify(pool));
        } catch (e) { /* ignore storage errors */ }
    }

    // Get teacher questions available for a specific language and grade
    function getTeacherQuestionsForGame(language, grade) {
        try {
            const pool = JSON.parse(localStorage.getItem(TEACHER_QUESTIONS_KEY)) || [];
            return pool.filter(q =>
                (!q.language || q.language === language) &&
                (!q.grade || q.grade === grade)
            );
        } catch { return []; }
    }

    function importQuestions(teacherId, jsonData) {
        try {
            const questions = JSON.parse(jsonData);
            if (!Array.isArray(questions)) return { success: false, error: 'Data must be an array of questions' };
            const teachers = loadTeachers();
            const teacher = teachers.find(t => t.id === teacherId);
            if (!teacher) return { success: false, error: 'Teacher not found' };

            let imported = 0;
            questions.forEach(q => {
                if (q.question && q.options && q.answer) {
                    q.id = 'cq_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
                    q.createdAt = new Date().toISOString();
                    q.teacherId = teacherId;
                    teacher.customQuestions.push(q);
                    pushQuestionToGame(q);
                    imported++;
                }
            });
            saveTeachers(teachers);
            return { success: true, imported };
        } catch (e) {
            return { success: false, error: 'Invalid JSON format' };
        }
    }

    // Delete a teacher's custom question
    function deleteQuestion(teacherId, questionId) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t => t.id === teacherId);
        if (!teacher) return false;
        teacher.customQuestions = teacher.customQuestions.filter(q => q.id !== questionId);
        saveTeachers(teachers);
        // Also remove from shared pool
        try {
            const pool = JSON.parse(localStorage.getItem(TEACHER_QUESTIONS_KEY)) || [];
            localStorage.setItem(TEACHER_QUESTIONS_KEY, JSON.stringify(pool.filter(q => q.id !== questionId)));
        } catch (e) { /* ignore */ }
        return true;
    }

    function createQuiz(teacherId, quiz) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t => t.id === teacherId);
        if (!teacher) return false;
        quiz.id = 'quiz_' + Date.now();
        quiz.createdAt = new Date().toISOString();
        teacher.quizzes.push(quiz);
        saveTeachers(teachers);
        return quiz.id;
    }

    function createClassroom(teacherId, name) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t => t.id === teacherId);
        if (!teacher) return false;
        const classroom = {
            id: 'class_' + Date.now(),
            name,
            students: [],
            assignedLevels: [],
            createdAt: new Date().toISOString()
        };
        teacher.classrooms.push(classroom);
        saveTeachers(teachers);
        return classroom.id;
    }

    function addStudentToClass(teacherId, classId, studentId) {
        const teachers = loadTeachers();
        const teacher = teachers.find(t => t.id === teacherId);
        if (!teacher) return false;
        const classroom = teacher.classrooms.find(c => c.id === classId);
        if (!classroom) return false;
        if (!classroom.students.includes(studentId)) {
            classroom.students.push(studentId);
            saveTeachers(teachers);
        }
        // Also track in teacher's assigned students
        if (!teacher.assignedStudentIds) teacher.assignedStudentIds = [];
        if (!teacher.assignedStudentIds.includes(studentId)) {
            teacher.assignedStudentIds.push(studentId);
            saveTeachers(teachers);
        }
        return true;
    }

    // Get all students' performance data (for the dashboard)
    function getStudentPerformance(studentIds) {
        if (!studentIds || studentIds.length === 0) {
            // If no specific IDs, show ALL students
            studentIds = StudentModule.getAllStudents().map(s => s.id);
        }
        return studentIds.map(id => {
            const student = StudentModule.getStudent ? StudentModule.getStudent(id) : null;
            if (!student) return null;
            const accuracy = student.stats.totalAnswered > 0
                ? Math.round((student.stats.totalCorrect / student.stats.totalAnswered) * 100)
                : 0;

            return {
                id: student.id,
                name: student.name,
                avatar: student.avatar,
                grade: student.grade,
                language: student.language,
                levelsCompleted: student.stats.levelsCompleted,
                totalCorrect: student.stats.totalCorrect,
                totalAnswered: student.stats.totalAnswered,
                accuracy,
                totalCoins: student.totalCoins,
                totalStars: student.totalStars,
                bestStreak: student.stats.bestStreak,
                weakAreas: student.weakAreas || {},
                buildings: student.buildings ? student.buildings.length : 0,
                lastPlayed: student.lastPlayed
            };
        }).filter(Boolean);
    }

    // Get a single teacher's question count
    function getQuestionCount(teacherId) {
        const teacher = loadTeachers().find(t => t.id === teacherId);
        return teacher ? teacher.customQuestions.length : 0;
    }

    return {
        createTeacher, loginTeacher, getCurrentTeacher, logoutTeacher,
        addCustomQuestion, importQuestions, deleteQuestion,
        createQuiz, createClassroom, addStudentToClass,
        getStudentPerformance, getQuestionCount,
        getTeacherQuestionsForGame
    };
})();
