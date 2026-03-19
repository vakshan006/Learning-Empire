/**
 * Language Quest Empire - Game Logic
 * Level progression, gameplay flow, timer, streak tracking
 */

const GameEngine = (() => {
    let gameState = {
        mode: 'single', // 'single' | 'multiplayer' | 'daily'
        currentLevel: 1,
        currentLanguage: 'english',
        questions: [],
        currentQuestionIndex: 0,
        score: 0,
        streak: 0,
        maxStreak: 0,
        fastAnswerCount: 0,
        timer: null,
        timeLeft: 0,
        questionStartTime: 0,
        isPlaying: false,
        answeredQuestions: [] // track each answer for review
    };

    function startLevel(lang, level, playerGrade) {
        gameState.mode = 'single';
        gameState.currentLanguage = lang;
        gameState.currentLevel = level;
        gameState.questions = QuestionGenerator.generateLevelQuestions(lang, level, 10, playerGrade);
        gameState.currentQuestionIndex = 0;
        gameState.score = 0;
        gameState.streak = 0;
        gameState.maxStreak = 0;
        gameState.fastAnswerCount = 0;
        gameState.isPlaying = true;
        gameState.answeredQuestions = [];
        gameState.questionStartTime = Date.now();
        return gameState.questions[0];
    }

    function startDailyChallenge(lang, playerGrade) {
        const challenge = RewardsSystem.getDailyChallenge();
        gameState.mode = 'daily';
        gameState.currentLanguage = lang;
        gameState.currentLevel = 50; // mid-difficulty
        gameState.questions = QuestionGenerator.generateLevelQuestions(lang, 50, 10, playerGrade);
        gameState.currentQuestionIndex = 0;
        gameState.score = 0;
        gameState.streak = 0;
        gameState.maxStreak = 0;
        gameState.fastAnswerCount = 0;
        gameState.isPlaying = true;
        gameState.answeredQuestions = [];
        gameState.questionStartTime = Date.now();

        if (challenge.timeLimit) {
            gameState.timeLeft = challenge.timeLimit;
        }

        return { question: gameState.questions[0], challenge };
    }

    function getCurrentQuestion() {
        if (!gameState.isPlaying) return null;
        return gameState.questions[gameState.currentQuestionIndex] || null;
    }

    function submitAnswer(answer) {
        if (!gameState.isPlaying) return null;

        const question = gameState.questions[gameState.currentQuestionIndex];
        const timeTaken = (Date.now() - gameState.questionStartTime) / 1000;
        const isCorrect = answer === question.answer;

        if (isCorrect) {
            gameState.score++;
            gameState.streak++;
            if (gameState.streak > gameState.maxStreak) {
                gameState.maxStreak = gameState.streak;
            }
            if (timeTaken < 3) {
                gameState.fastAnswerCount++;
            }
        } else {
            gameState.streak = 0;
        }

        gameState.answeredQuestions.push({
            question: question.question,
            type: question.type,
            userAnswer: answer,
            correctAnswer: question.answer,
            isCorrect,
            timeTaken
        });

        // Track weak areas
        const student = StudentModule.getCurrentStudent();
        if (student) {
            StudentModule.recordWeakArea(student.id, question.type, isCorrect);
        }

        return {
            isCorrect,
            correctAnswer: question.answer,
            score: gameState.score,
            streak: gameState.streak,
            timeTaken,
            questionNumber: gameState.currentQuestionIndex + 1,
            totalQuestions: gameState.questions.length
        };
    }

    function nextQuestion() {
        gameState.currentQuestionIndex++;
        gameState.questionStartTime = Date.now();
        
        if (gameState.currentQuestionIndex >= gameState.questions.length) {
            return finishLevel();
        }
        
        return {
            finished: false,
            question: gameState.questions[gameState.currentQuestionIndex],
            questionNumber: gameState.currentQuestionIndex + 1,
            totalQuestions: gameState.questions.length
        };
    }

    function finishLevel() {
        gameState.isPlaying = false;
        const totalQuestions = gameState.questions.length;
        
        // Record completion for student
        const student = StudentModule.getCurrentStudent();
        let result = {
            finished: true,
            score: gameState.score,
            totalQuestions,
            streak: gameState.maxStreak,
            fastAnswers: gameState.fastAnswerCount,
            answeredQuestions: gameState.answeredQuestions,
            level: gameState.currentLevel,
            language: gameState.currentLanguage,
            rewards: null,
            newAchievements: [],
            newBuildings: []
        };

        if (student) {
            const completion = StudentModule.recordLevelComplete(
                student.id,
                gameState.currentLanguage,
                gameState.currentLevel,
                gameState.score,
                totalQuestions,
                gameState.maxStreak
            );
            if (completion) {
                result.rewards = completion.rewards;
                result.newAchievements = completion.newAchievements;
            }
        }

        // Calculate rewards even without student
        if (!result.rewards) {
            result.rewards = RewardsSystem.calculateLevelRewards(
                gameState.score, totalQuestions, gameState.maxStreak, gameState.currentLevel
            );
        }

        return result;
    }

    function getProgress() {
        return {
            questionNumber: gameState.currentQuestionIndex + 1,
            totalQuestions: gameState.questions.length,
            score: gameState.score,
            streak: gameState.streak,
            percentage: ((gameState.currentQuestionIndex) / gameState.questions.length) * 100
        };
    }

    function getState() {
        return { ...gameState };
    }

    return {
        startLevel, startDailyChallenge, getCurrentQuestion, submitAnswer,
        nextQuestion, finishLevel, getProgress, getState
    };
})();
