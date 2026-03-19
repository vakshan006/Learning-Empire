/**
 * Learning Empire - Student Module
 * Profile management, progress tracking, statistics
 */

const StudentModule = (() => {
    const STORAGE_KEY = 'lqe_students';
    const CURRENT_KEY = 'lqe_current_student';

    function loadStudents() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
        catch { return []; }
    }

    function saveStudents(students) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }

    function getCurrentId() {
        return localStorage.getItem(CURRENT_KEY);
    }

    function setCurrentId(id) {
        localStorage.setItem(CURRENT_KEY, id);
    }

    function createStudent(name, avatar, grade, language) {
        const students = loadStudents();
        const student = {
            id: 'student_' + Date.now(),
            name,
            avatar,
            grade,
            language,
            createdAt: new Date().toISOString(),
            // Progress
            levels: {}, // { english: { 1: {score, stars, completed}, ... }, ... }
            totalCoins: 0,
            totalStars: 0,
            totalMaterials: { wood: 0, stone: 0, gold: 0 },
            buildings: [],
            achievements: [],
            // Stats
            stats: {
                levelsCompleted: 0,
                perfectLevels: 0,
                totalCorrect: 0,
                totalAnswered: 0,
                bestStreak: 0,
                fastAnswers: 0,
                languagesPlayed: 0,
                dailyChallenges: 0,
                buildingsBuilt: 0,
                playTime: 0
            },
            // Tracking
            weakAreas: {},
            lastPlayed: null,
            dailyChallengeDate: null,
            languagesUsed: [language]
        };
        students.push(student);
        saveStudents(students);
        setCurrentId(student.id);
        return student;
    }

    function getStudent(id) {
        return loadStudents().find(s => s.id === id) || null;
    }

    function getCurrentStudent() {
        const id = getCurrentId();
        return id ? getStudent(id) : null;
    }

    function updateStudent(id, updates) {
        const students = loadStudents();
        const idx = students.findIndex(s => s.id === id);
        if (idx === -1) return null;
        Object.assign(students[idx], updates);
        saveStudents(students);
        return students[idx];
    }

    function recordLevelComplete(id, lang, level, score, totalQuestions, streak) {
        const student = getStudent(id);
        if (!student) return null;

        if (!student.levels[lang]) student.levels[lang] = {};
        
        const rewards = RewardsSystem.calculateLevelRewards(score, totalQuestions, streak, level);
        const existing = student.levels[lang][level];
        
        // Only update if better score
        if (!existing || score > existing.score) {
            student.levels[lang][level] = {
                score, stars: rewards.stars, completed: true, completedAt: new Date().toISOString()
            };
        }

        // Update totals
        student.totalCoins += rewards.coins;
        student.totalStars += rewards.stars;
        student.totalMaterials.wood += rewards.materials.wood;
        student.totalMaterials.stone += rewards.materials.stone;
        student.totalMaterials.gold += rewards.materials.gold;

        // Update stats
        student.stats.levelsCompleted = Object.keys(student.levels)
            .reduce((sum, l) => sum + Object.keys(student.levels[l]).length, 0);
        if (score === totalQuestions) student.stats.perfectLevels++;
        student.stats.totalCorrect += score;
        student.stats.totalAnswered += totalQuestions;
        if (streak > student.stats.bestStreak) student.stats.bestStreak = streak;
        student.stats.totalCoins = student.totalCoins;
        student.stats.totalStars = student.totalStars;
        student.stats.buildingsBuilt = student.buildings.length;

        // Track languages
        if (!student.languagesUsed.includes(lang)) {
            student.languagesUsed.push(lang);
        }
        student.stats.languagesPlayed = student.languagesUsed.length;

        // Check buildings
        const unlocked = RewardsSystem.getBuildingsForLevel(
            Object.keys(student.levels[lang] || {}).length
        );
        unlocked.forEach(b => {
            if (!student.buildings.find(eb => eb.type === b.type)) {
                student.buildings.push({ ...b, builtAt: new Date().toISOString() });
                student.stats.buildingsBuilt = student.buildings.length;
            }
        });

        // Check achievements
        const newAchievements = RewardsSystem.checkAchievements(student.stats, student.achievements);
        newAchievements.forEach(a => student.achievements.push(a.id));

        student.lastPlayed = new Date().toISOString();

        const students = loadStudents();
        const idx = students.findIndex(s => s.id === id);
        students[idx] = student;
        saveStudents(students);

        return { student, rewards, newAchievements, newBuildings: unlocked.filter(b => !existing) };
    }

    function recordWeakArea(id, questionType, isCorrect) {
        const student = getStudent(id);
        if (!student) return;
        if (!student.weakAreas[questionType]) {
            student.weakAreas[questionType] = { correct: 0, total: 0 };
        }
        student.weakAreas[questionType].total++;
        if (isCorrect) student.weakAreas[questionType].correct++;
        updateStudent(id, { weakAreas: student.weakAreas });
    }

    function getHighestLevel(id, lang) {
        const student = getStudent(id);
        if (!student || !student.levels[lang]) return 0;
        const levels = Object.keys(student.levels[lang]).map(Number);
        return levels.length > 0 ? Math.max(...levels) : 0;
    }

    function getAllStudents() {
        return loadStudents();
    }

    function deleteStudent(id) {
        const students = loadStudents().filter(s => s.id !== id);
        saveStudents(students);
        if (getCurrentId() === id) localStorage.removeItem(CURRENT_KEY);
    }

    function switchStudent(id) {
        setCurrentId(id);
    }

    return {
        createStudent, getStudent, getCurrentStudent, updateStudent,
        recordLevelComplete, recordWeakArea, getHighestLevel,
        getAllStudents, deleteStudent, switchStudent, getCurrentId
    };
})();
