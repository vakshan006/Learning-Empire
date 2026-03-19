/**
 * Language Quest Empire - Multiplayer Module
 * Local hot-seat competitive mode
 */

const MultiplayerModule = (() => {
    let mpState = null;

    function startMatch(player1Name, player2Name, lang, level, playerGrade) {
        const questions = QuestionGenerator.generateLevelQuestions(lang, level, 10, playerGrade);
        mpState = {
            players: [
                { name: player1Name, score: 0, answers: [], time: 0 },
                { name: player2Name, score: 0, answers: [], time: 0 }
            ],
            questions,
            currentQuestion: 0,
            currentPlayer: 0, // alternates between 0 and 1
            lang,
            level,
            phase: 'playing', // 'playing' | 'results'
            startTime: Date.now()
        };
        return mpState;
    }

    function getCurrentQuestion() {
        if (!mpState || mpState.phase !== 'playing') return null;
        return mpState.questions[mpState.currentQuestion];
    }

    function getCurrentPlayer() {
        if (!mpState) return null;
        return mpState.players[mpState.currentPlayer];
    }

    function submitAnswer(answer, timeTaken) {
        if (!mpState || mpState.phase !== 'playing') return null;
        
        const question = mpState.questions[mpState.currentQuestion];
        const isCorrect = answer === question.answer;
        const player = mpState.players[mpState.currentPlayer];
        
        player.answers.push({ 
            questionIndex: mpState.currentQuestion, 
            answer, 
            correct: isCorrect, 
            timeTaken 
        });

        if (isCorrect) {
            // Faster answers get more points
            const speedBonus = Math.max(0, Math.floor((10 - timeTaken) * 2));
            player.score += question.points + speedBonus;
        }
        player.time += timeTaken;

        // Move to next player or next question
        if (mpState.currentPlayer === 0) {
            mpState.currentPlayer = 1;
        } else {
            mpState.currentPlayer = 0;
            mpState.currentQuestion++;
            if (mpState.currentQuestion >= mpState.questions.length) {
                mpState.phase = 'results';
            }
        }

        return {
            isCorrect,
            playerScore: player.score,
            phase: mpState.phase,
            currentPlayer: mpState.currentPlayer,
            currentQuestion: mpState.currentQuestion
        };
    }

    function getResults() {
        if (!mpState) return null;
        const p1 = mpState.players[0];
        const p2 = mpState.players[1];
        const winner = p1.score > p2.score ? 0 : p2.score > p1.score ? 1 : -1;

        return {
            players: mpState.players,
            winner,
            winnerName: winner >= 0 ? mpState.players[winner].name : 'Tie!',
            totalQuestions: mpState.questions.length
        };
    }

    function isActive() {
        return mpState !== null && mpState.phase === 'playing';
    }

    function endMatch() {
        const results = getResults();
        mpState = null;
        return results;
    }

    return {
        startMatch, getCurrentQuestion, getCurrentPlayer,
        submitAnswer, getResults, isActive, endMatch
    };
})();
