/**
 * Learning Empire - Main App Controller
 * Manages screen navigation, event binding, and all user interactions
 */

const App = (() => {
    // ============================================
    // STATE
    // ============================================
    let currentScreen = 'screen-welcome';
    let screenHistory = []; // track navigation for back button
    let selectedAvatar = '🦸';
    let selectedGrade = 'grade1-3';
    let selectedLang = 'english';
    let currentPlayLang = 'english';
    let mpTimerInterval = null;
    let levelTimerId = null;
    let levelTimeLeft = 300; // 5 minutes (in seconds)
    let storageAvailable = true;

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        // Check storage permission
        storageAvailable = AudioEngine.checkStoragePermission();
        if (!storageAvailable) {
            showStorageWarning();
        }

        initParticles();
        bindWelcomeEvents();
        bindProfileEvents();
        bindHubEvents();
        bindPlayEvents();
        bindLevelCompleteEvents();
        bindWorldEvents();
        bindTeacherEvents();
        bindMultiplayerEvents();
        bindAchievementEvents();
        bindSettingsEvents();
        bindBackButtons();
        addHoverSoundsToButtons();

        // Check for existing student
        const student = StudentModule.getCurrentStudent();
        if (student) {
            selectedLang = student.language;
            currentPlayLang = student.language;
            showScreen('screen-hub', false);
            refreshHub();
        }

        // Auto-save indicator
        showSaveStatus();
    }

    function showStorageWarning() {
        const banner = document.createElement('div');
        banner.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:12px 20px;background:linear-gradient(90deg,#FF6B6B,#FF9800);color:white;text-align:center;font-size:0.85rem;font-weight:700;z-index:9999;font-family:var(--font-body);';
        banner.textContent = '⚠️ Storage access is limited. Your progress may not be saved. Please allow cookies/localStorage for this site.';
        const closeBtn = document.createElement('span');
        closeBtn.textContent = ' ✕';
        closeBtn.style.cssText = 'cursor:pointer;margin-left:10px;';
        closeBtn.onclick = () => banner.remove();
        banner.appendChild(closeBtn);
        document.body.prepend(banner);
    }

    function showSaveStatus() {
        if (!storageAvailable) return;
        // Add a subtle save indicator to the app
        const indicator = document.createElement('div');
        indicator.id = 'save-indicator';
        indicator.style.cssText = 'position:fixed;bottom:10px;right:10px;background:rgba(107,203,119,0.2);color:#6BCB77;padding:4px 10px;border-radius:20px;font-size:0.65rem;font-weight:700;z-index:9999;opacity:0;transition:opacity 0.3s;pointer-events:none;';
        indicator.textContent = '💾 Saved';
        document.body.appendChild(indicator);
    }

    function flashSaveIndicator() {
        const el = document.getElementById('save-indicator');
        if (!el) return;
        el.style.opacity = '1';
        setTimeout(() => { el.style.opacity = '0'; }, 1500);
    }

    function addHoverSoundsToButtons() {
        // Add subtle hover sounds to major buttons
        document.querySelectorAll('.btn-primary, .btn-secondary, .btn-accent, .btn-purple').forEach(btn => {
            btn.addEventListener('mouseenter', () => AudioEngine.playHover());
        });
    }

    // ============================================
    // PARTICLES BACKGROUND
    // ============================================
    function initParticles() {
        const canvas = document.getElementById('particles-bg');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let particles = [];
        const colors = ['#6C63FF', '#FF6B6B', '#FFD93D', '#6BCB77', '#A78BFA'];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < 40; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 3 + 1,
                dx: (Math.random() - 0.5) * 0.5,
                dy: (Math.random() - 0.5) * 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: Math.random() * 0.5 + 0.1
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // ============================================
    // SCREEN MANAGEMENT
    // ============================================
    function showScreen(screenId, addToHistory = true) {
        if (addToHistory && currentScreen !== screenId) {
            screenHistory.push(currentScreen);
            if (screenHistory.length > 20) screenHistory.shift();
        }
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.classList.add('hidden');
        });
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('active');
            target.scrollTop = 0;
            currentScreen = screenId;
        }
        AudioEngine.playNavigate();
    }

    function goBack() {
        AudioEngine.playBack();
        if (screenHistory.length > 0) {
            const prevScreen = screenHistory.pop();
            showScreen(prevScreen, false);
            if (prevScreen === 'screen-hub') refreshHub();
        } else {
            showScreen('screen-welcome', false);
        }
    }

    // ============================================
    // WELCOME SCREEN
    // ============================================
    function bindWelcomeEvents() {
        document.getElementById('btn-student-mode').addEventListener('click', () => {
            showScreen('screen-profile');
            loadExistingProfiles();
        });

        document.getElementById('btn-teacher-mode').addEventListener('click', () => {
            showScreen('screen-teacher-login');
        });
    }

    // ============================================
    // PROFILE SCREEN
    // ============================================
    function bindProfileEvents() {
        // Avatar selection
        document.getElementById('avatar-grid').addEventListener('click', (e) => {
            const opt = e.target.closest('.avatar-option');
            if (!opt) return;
            document.querySelectorAll('.avatar-option').forEach(a => a.classList.remove('selected'));
            opt.classList.add('selected');
            selectedAvatar = opt.dataset.avatar;
            AudioEngine.playSelect();
        });

        // Grade selection
        document.getElementById('grade-options').addEventListener('click', (e) => {
            const opt = e.target.closest('.grade-option');
            if (!opt) return;
            document.querySelectorAll('.grade-option').forEach(a => a.classList.remove('selected'));
            opt.classList.add('selected');
            selectedGrade = opt.dataset.grade;
            AudioEngine.playSelect();
        });

        // Language selection
        document.getElementById('lang-options').addEventListener('click', (e) => {
            const opt = e.target.closest('.lang-option');
            if (!opt) return;
            document.querySelectorAll('.lang-option').forEach(a => a.classList.remove('selected'));
            opt.classList.add('selected');
            selectedLang = opt.dataset.lang;
            AudioEngine.playSelect();
        });

        // Create profile
        document.getElementById('btn-create-profile').addEventListener('click', () => {
            const name = document.getElementById('input-name').value.trim();
            if (!name) {
                document.getElementById('input-name').style.borderColor = 'var(--error)';
                document.getElementById('input-name').placeholder = 'Please enter your name!';
                AudioEngine.playError();
                return;
            }
            const student = StudentModule.createStudent(name, selectedAvatar, selectedGrade, selectedLang);
            currentPlayLang = selectedLang;
            showScreen('screen-hub');
            refreshHub();
            AudioEngine.playLevelUp();
            flashSaveIndicator();
        });
    }

    function loadExistingProfiles() {
        const students = StudentModule.getAllStudents();
        const container = document.getElementById('existing-profiles');
        const list = document.getElementById('profiles-list');

        if (students.length === 0) {
            container.classList.add('hidden');
            return;
        }

        container.classList.remove('hidden');
        list.innerHTML = '';

        students.forEach(s => {
            const item = document.createElement('div');
            item.className = 'profile-item';
            item.innerHTML = `
                <span class="profile-avatar">${s.avatar}</span>
                <div class="profile-info">
                    <div class="profile-name">${s.name}</div>
                    <div class="profile-detail">${s.grade} • ${s.language} • Level ${s.stats.levelsCompleted}</div>
                </div>
            `;
            item.addEventListener('click', () => {
                StudentModule.switchStudent(s.id);
                currentPlayLang = s.language;
                showScreen('screen-hub');
                refreshHub();
            });
            list.appendChild(item);
        });
    }

    // ============================================
    // HUB SCREEN
    // ============================================
    function refreshHub() {
        const student = StudentModule.getCurrentStudent();
        if (!student) return;

        document.getElementById('hub-avatar').textContent = student.avatar;
        document.getElementById('hub-name').textContent = student.name;
        document.getElementById('hub-grade').textContent = LANG_DATA[currentPlayLang]?.grades[student.grade]?.label || student.grade;
        document.getElementById('hub-coins').textContent = student.totalCoins;
        document.getElementById('hub-stars').textContent = student.totalStars;

        const highestLevel = StudentModule.getHighestLevel(student.id, currentPlayLang);
        document.getElementById('hub-level').textContent = highestLevel + 1;

        // Language selector
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.lang === currentPlayLang);
        });

        // Mini world
        WorldBuilder.renderMiniWorld('mini-world-container', student.buildings, highestLevel);

        // Level map
        renderLevelMap(student, currentPlayLang);

        // Progress text
        document.getElementById('levels-progress-text').textContent = `${highestLevel}/100`;
    }

    function renderLevelMap(student, lang) {
        const map = document.getElementById('level-map');
        map.innerHTML = '';

        const highestCompleted = StudentModule.getHighestLevel(student.id, lang);

        for (let i = 1; i <= 100; i++) {
            const node = document.createElement('div');
            node.className = 'level-node';

            const levelData = student.levels[lang]?.[i];
            if (levelData && levelData.completed) {
                node.classList.add('completed');
                node.innerHTML = `${i}`;
                if (levelData.stars === 3) {
                    node.innerHTML += '<span class="star-indicator">⭐</span>';
                }
            } else if (i === highestCompleted + 1) {
                node.classList.add('current');
                node.innerHTML = `${i}`;
            } else {
                node.classList.add('locked');
                node.innerHTML = `${i}`;
            }

            node.addEventListener('click', () => {
                if (i <= highestCompleted + 1) {
                    startGameLevel(lang, i, student.grade);
                }
            });

            map.appendChild(node);
        }
    }

    function bindHubEvents() {
        // Language selector
        document.getElementById('hub-lang-selector').addEventListener('click', (e) => {
            const btn = e.target.closest('.lang-btn');
            if (!btn) return;
            currentPlayLang = btn.dataset.lang;
            AudioEngine.playSelect();
            refreshHub();
        });

        // Play next level
        document.getElementById('btn-play-next').addEventListener('click', () => {
            const student = StudentModule.getCurrentStudent();
            if (!student) return;
            const nextLevel = StudentModule.getHighestLevel(student.id, currentPlayLang) + 1;
            if (nextLevel > 100) {
                AudioEngine.playAchievement();
                alert('🎉 You completed all 100 levels! Amazing!');
                return;
            }
            startGameLevel(currentPlayLang, nextLevel, student.grade);
        });

        // View World
        document.getElementById('btn-view-world').addEventListener('click', () => {
            showScreen('screen-world');
            const student = StudentModule.getCurrentStudent();
            if (student) {
                const level = StudentModule.getHighestLevel(student.id, currentPlayLang);
                WorldBuilder.renderWorld('world-container', student.buildings, level);
            }
        });

        // Daily Challenge
        document.getElementById('btn-daily-challenge').addEventListener('click', () => {
            const student = StudentModule.getCurrentStudent();
            if (!student) return;

            const today = new Date().toDateString();
            if (student.dailyChallengeDate === today) {
                AudioEngine.playError();
                alert('🗓️ You already completed today\'s challenge! Come back tomorrow.');
                return;
            }

            const result = GameEngine.startDailyChallenge(currentPlayLang, student.grade);
            showPlayScreen(result.question, currentPlayLang, 'Daily Challenge');
        });

        // Multiplayer
        document.getElementById('btn-multiplayer').addEventListener('click', () => {
            showScreen('screen-multiplayer-setup');
            const student = StudentModule.getCurrentStudent();
            if (student) {
                document.getElementById('mp-player1').value = student.name;
            }
        });

        // Weekly Quiz
        document.getElementById('btn-weekly-quiz').addEventListener('click', () => {
            const student = StudentModule.getCurrentStudent();
            if (!student) return;

            // Pick weekly quiz based on current week
            const weekNum = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
            const quizType = WEEKLY_QUIZ_TYPES[weekNum % WEEKLY_QUIZ_TYPES.length];

            AudioEngine.playSelect();
            const result = GameEngine.startLevel(currentPlayLang, Math.min(StudentModule.getHighestLevel(student.id, currentPlayLang) + 1, 100), student.grade);
            showPlayScreen(result, currentPlayLang, `📋 ${quizType.name}`);
        });

        // Leaderboard
        document.getElementById('btn-leaderboard').addEventListener('click', () => {
            showScreen('screen-leaderboard');
            renderLeaderboard();
        });

        // Achievements
        document.getElementById('btn-achievements').addEventListener('click', () => {
            showScreen('screen-achievements');
            renderAchievements();
        });

        // Stats
        document.getElementById('btn-stats').addEventListener('click', () => {
            showScreen('screen-stats');
            renderStats();
        });

        // Settings
        document.getElementById('btn-settings').addEventListener('click', () => {
            showScreen('screen-settings');
            loadSettings();
        });
    }

    // ============================================
    // GAMEPLAY SCREEN
    // ============================================
    function startGameLevel(lang, level, playerGrade) {
        const question = GameEngine.startLevel(lang, level, playerGrade);
        AudioEngine.playGameStart();
        showPlayScreen(question, lang, `Level ${level}`);
    }

    function showPlayScreen(question, lang, label) {
        showScreen('screen-play');
        document.getElementById('play-level-label').textContent = label;
        document.getElementById('play-lang-label').textContent = LANG_DATA[lang]?.name || lang;
        document.getElementById('play-score').textContent = '0';
        document.getElementById('play-streak').textContent = '0';

        // Setup Timer
        clearInterval(levelTimerId);
        levelTimeLeft = 300; // 5 minutes
        updateTimerDisplay();
        levelTimerId = setInterval(() => {
            levelTimeLeft--;
            updateTimerDisplay();

            if (levelTimeLeft <= 10 && levelTimeLeft > 0) {
                AudioEngine.playCountdown();
            }

            if (levelTimeLeft <= 0) {
                clearInterval(levelTimerId);
                AudioEngine.playError();
                alert("⏰ Time's up! The level is over.");
                document.getElementById('feedback-overlay').classList.add('hidden');
                const result = GameEngine.finishLevel();
                showLevelComplete(result);
            }
        }, 1000);

        updatePlayProgress();
        renderQuestion(question);
    }

    function updateTimerDisplay() {
        const m = Math.floor(levelTimeLeft / 60).toString().padStart(2, '0');
        const s = (levelTimeLeft % 60).toString().padStart(2, '0');
        const timerEl = document.getElementById('play-timer');
        if (timerEl) {
            timerEl.textContent = `${m}:${s}`;
            if (levelTimeLeft <= 30) {
                timerEl.style.color = 'var(--error)';
                timerEl.style.animation = 'pulse 1s infinite';
            } else {
                timerEl.style.color = 'inherit';
                timerEl.style.animation = 'none';
            }
        }
    }

    function renderQuestion(question) {
        if (!question) return;

        const typeLabels = {
            mcq: 'Multiple Choice', fill_blank: 'Fill in the Blank',
            picture: 'Picture Recognition', spelling: 'Spelling Check',
            grammar: 'Grammar Correction', match: 'Match the Word',
            sentence_build: 'Sentence Building', listening: 'Listening',
            translation: 'Translation'
        };

        document.getElementById('question-type-badge').textContent = typeLabels[question.type] || 'Question';
        document.getElementById('question-text').textContent = question.question;

        // Media
        const mediaDiv = document.getElementById('question-media');
        if (question.media) {
            mediaDiv.textContent = question.media;
            mediaDiv.style.display = 'flex';
        } else {
            mediaDiv.textContent = '';
            mediaDiv.style.display = 'none';
        }

        // Hint
        const hintDiv = document.getElementById('question-hint');
        if (question.hint) {
            hintDiv.textContent = '💡 Hint: ' + question.hint;
            hintDiv.classList.remove('hidden');
        } else {
            hintDiv.classList.add('hidden');
        }

        // Listen button
        const listenBtn = document.getElementById('btn-listen');
        if (question.type === 'listening') {
            listenBtn.classList.remove('hidden');
            listenBtn.onclick = () => AudioEngine.speak(question.spokenWord, question.spokenLang);
            // Auto-play
            setTimeout(() => AudioEngine.speak(question.spokenWord, question.spokenLang), 500);
        } else {
            listenBtn.classList.add('hidden');
        }

        // Options
        const optionsArea = document.getElementById('options-area');
        optionsArea.innerHTML = '';

        if (question.options) {
            question.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = opt;
                btn.addEventListener('click', () => handleAnswer(opt, btn));
                optionsArea.appendChild(btn);
            });
        }

        // Scrambled words for sentence build
        if (question.type === 'sentence_build' && question.scrambled) {
            const scrambledDiv = document.createElement('div');
            scrambledDiv.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;justify-content:center;';
            question.scrambled.forEach(word => {
                const chip = document.createElement('span');
                chip.style.cssText = 'background:rgba(108,99,255,0.15);padding:6px 14px;border-radius:20px;font-weight:700;font-size:0.95rem;';
                chip.textContent = word;
                scrambledDiv.appendChild(chip);
            });
            optionsArea.insertBefore(scrambledDiv, optionsArea.firstChild);
        }

        // Hide feedback
        document.getElementById('feedback-overlay').classList.add('hidden');
        AudioEngine.playQuestionAppear();
    }

    function handleAnswer(answer, buttonEl) {
        // Disable all option buttons
        document.querySelectorAll('#options-area .option-btn').forEach(btn => btn.disabled = true);

        const result = GameEngine.submitAnswer(answer);
        if (!result) return;

        // Visual feedback on buttons
        if (result.isCorrect) {
            buttonEl.classList.add('correct');
            AudioEngine.playCorrect();
        } else {
            buttonEl.classList.add('wrong');
            // Highlight correct answer
            document.querySelectorAll('#options-area .option-btn').forEach(btn => {
                if (btn.textContent === result.correctAnswer) {
                    btn.classList.add('correct');
                }
            });
            AudioEngine.playWrong();
        }

        // Update score & streak display
        document.getElementById('play-score').textContent = result.score;
        document.getElementById('play-streak').textContent = result.streak;
        if (result.streak >= 3) {
            document.getElementById('play-streak-container').style.animation = 'streak-glow 1s infinite';
            AudioEngine.playStreak();
        } else {
            document.getElementById('play-streak-container').style.animation = 'none';
        }

        // Show feedback overlay
        setTimeout(() => showFeedbackOverlay(result), 600);
    }

    function showFeedbackOverlay(result) {
        const overlay = document.getElementById('feedback-overlay');
        overlay.classList.remove('hidden');

        document.getElementById('feedback-icon').textContent = result.isCorrect ? '✅' : '❌';
        document.getElementById('feedback-title').textContent = result.isCorrect ? 'Correct!' : 'Wrong!';
        document.getElementById('feedback-title').style.color = result.isCorrect ? 'var(--success)' : 'var(--error)';
        document.getElementById('feedback-detail').textContent = result.isCorrect
            ? `Great job! ${result.timeTaken.toFixed(1)}s`
            : `The answer was: ${result.correctAnswer}`;
        document.getElementById('feedback-points').textContent = result.isCorrect
            ? `+${result.score > 0 ? '10' : '0'} ⭐`
            : '0 ⭐';

        if (result.isCorrect) {
            try {
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
            } catch (e) { }
        }
    }

    function updatePlayProgress() {
        const progress = GameEngine.getProgress();
        const pct = progress.percentage;
        document.getElementById('play-progress-fill').style.width = `${pct}%`;
        document.getElementById('play-progress-text').textContent = `${progress.questionNumber}/${progress.totalQuestions}`;
    }

    function bindPlayEvents() {
        document.getElementById('btn-quit-level').addEventListener('click', () => {
            if (confirm('Are you sure you want to quit this level?')) {
                clearInterval(levelTimerId);
                showScreen('screen-hub');
                refreshHub();
            }
        });

        document.getElementById('btn-next-question').addEventListener('click', () => {
            document.getElementById('feedback-overlay').classList.add('hidden');
            const result = GameEngine.nextQuestion();
            if (result.finished) {
                clearInterval(levelTimerId);
                showLevelComplete(result);
            } else {
                updatePlayProgress();
                renderQuestion(result.question);
            }
        });
    }

    // ============================================
    // LEVEL COMPLETE SCREEN
    // ============================================
    function showLevelComplete(result) {
        showScreen('screen-level-complete');
        AudioEngine.playLevelComplete();
        AudioEngine.playCoin();
        if (result.score === result.totalQuestions) AudioEngine.playPerfect();
        flashSaveIndicator();

        document.getElementById('lc-level-badge').textContent = `Level ${result.level}`;
        document.getElementById('lc-score').textContent = `${result.score}/${result.totalQuestions}`;

        const stars = result.rewards.stars;
        document.getElementById('lc-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
        if (stars > 0) AudioEngine.playStar();
        document.getElementById('lc-coins').textContent = `💰 ${result.rewards.coins}`;
        document.getElementById('lc-streak').textContent = `🔥 ${result.streak}`;
        document.getElementById('lc-materials').textContent =
            `🪵${result.rewards.materials.wood} 🪨${result.rewards.materials.stone} 🥇${result.rewards.materials.gold}`;

        // New building
        const student = StudentModule.getCurrentStudent();
        const buildingCard = document.getElementById('lc-new-building');
        if (student) {
            const buildings = student.buildings;
            const latestBuilding = buildings[buildings.length - 1];
            const prev = BUILDING_PROGRESSION.findIndex(b => b.level === result.level);
            if (prev >= 0) {
                const building = BUILDING_PROGRESSION[prev];
                buildingCard.classList.remove('hidden');
                document.getElementById('lc-building-emoji').textContent = BUILDING_EMOJIS[building.type] || '🏠';
                document.getElementById('lc-building-name').textContent = building.name;
                AudioEngine.playBuild();
            } else {
                buildingCard.classList.add('hidden');
            }
        } else {
            buildingCard.classList.add('hidden');
        }

        // New achievements
        const achContainer = document.getElementById('lc-achievements');
        const achList = document.getElementById('lc-achievement-list');
        if (result.newAchievements && result.newAchievements.length > 0) {
            achContainer.classList.remove('hidden');
            achList.innerHTML = '';
            AudioEngine.playAchievement();
            result.newAchievements.forEach(a => {
                const card = document.createElement('div');
                card.className = 'achievement-card earned';
                card.innerHTML = `
                    <span class="achievement-icon">${a.icon}</span>
                    <div class="achievement-name">${a.name}</div>
                    <div class="achievement-desc">${a.desc}</div>
                `;
                achList.appendChild(card);
            });
        } else {
            achContainer.classList.add('hidden');
        }

        // Confetti!
        try {
            const duration = 2000;
            const end = Date.now() + duration;
            const interval = setInterval(() => {
                if (Date.now() >= end) return clearInterval(interval);
                confetti({ particleCount: 30, spread: 100, origin: { x: Math.random(), y: Math.random() * 0.5 } });
            }, 200);
        } catch (e) { }
    }

    function bindLevelCompleteEvents() {
        document.getElementById('btn-next-level').addEventListener('click', () => {
            const student = StudentModule.getCurrentStudent();
            if (!student) return;
            const nextLevel = StudentModule.getHighestLevel(student.id, currentPlayLang) + 1;
            if (nextLevel > 100) {
                alert('🎉 You have completed all levels! Amazing!');
                showScreen('screen-hub');
                refreshHub();
                return;
            }
            startGameLevel(currentPlayLang, nextLevel, student.grade);
        });

        document.getElementById('btn-back-hub').addEventListener('click', () => {
            showScreen('screen-hub');
            refreshHub();
        });
    }

    // ============================================
    // WORLD VIEW
    // ============================================
    function bindWorldEvents() {
        // Back button handled by generic back buttons
    }

    // ============================================
    // TEACHER MODE
    // ============================================
    function bindTeacherEvents() {
        document.getElementById('btn-teacher-login').addEventListener('click', () => {
            const name = document.getElementById('teacher-name').value.trim();
            const pass = document.getElementById('teacher-password').value;
            if (!name || !pass) {
                showTeacherError('Please enter name and password');
                return;
            }
            const teacher = TeacherModule.loginTeacher(name, pass);
            if (teacher) {
                showScreen('screen-teacher-dashboard');
                refreshTeacherDashboard(teacher);
            } else {
                showTeacherError('Invalid credentials. Use "Create Account" if new.');
            }
        });

        document.getElementById('btn-teacher-register').addEventListener('click', () => {
            const name = document.getElementById('teacher-name').value.trim();
            const pass = document.getElementById('teacher-password').value;
            if (!name || !pass) {
                showTeacherError('Please enter name and password');
                return;
            }
            const teacher = TeacherModule.createTeacher(name, pass);
            if (teacher) {
                TeacherModule.loginTeacher(name, pass);
                showScreen('screen-teacher-dashboard');
                refreshTeacherDashboard(teacher);
            } else {
                showTeacherError('Account already exists. Try logging in.');
            }
        });

        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => { c.classList.add('hidden'); c.classList.remove('active'); });
                btn.classList.add('active');
                const tab = document.getElementById(btn.dataset.tab);
                if (tab) { tab.classList.remove('hidden'); tab.classList.add('active'); }
            });
        });

        // Add custom question
        document.getElementById('btn-add-question').addEventListener('click', () => {
            const teacher = TeacherModule.getCurrentTeacher();
            if (!teacher) return;
            const q = document.getElementById('cq-question').value.trim();
            const opts = document.getElementById('cq-options').value.split(',').map(o => o.trim()).filter(Boolean);
            const ans = document.getElementById('cq-answer').value.trim();
            const lang = document.getElementById('cq-language').value;

            if (!q || opts.length < 2 || !ans) {
                alert('Please fill in all fields');
                return;
            }

            TeacherModule.addCustomQuestion(teacher.id, {
                question: q, options: opts, answer: ans, language: lang, type: 'mcq'
            });
            alert('✅ Question added!');
            AudioEngine.playSelect();
            flashSaveIndicator();
            document.getElementById('cq-question').value = '';
            document.getElementById('cq-options').value = '';
            document.getElementById('cq-answer').value = '';
            refreshTeacherDashboard(TeacherModule.getCurrentTeacher());
        });

        // Import JSON
        document.getElementById('btn-import-json').addEventListener('click', () => {
            const teacher = TeacherModule.getCurrentTeacher();
            if (!teacher) return;
            const json = document.getElementById('json-import-area').value;
            const result = TeacherModule.importQuestions(teacher.id, json);
            if (result.success) {
                alert(`✅ Imported ${result.imported} questions!`);
                document.getElementById('json-import-area').value = '';
                refreshTeacherDashboard(TeacherModule.getCurrentTeacher());
            } else {
                alert('❌ ' + result.error);
            }
        });

        // Create quiz
        document.getElementById('btn-create-quiz').addEventListener('click', () => {
            const teacher = TeacherModule.getCurrentTeacher();
            if (!teacher) return;
            const name = document.getElementById('quiz-name').value.trim();
            const grade = document.getElementById('quiz-grade').value;
            if (!name) { alert('Enter a quiz name'); return; }
            TeacherModule.createQuiz(teacher.id, { name, grade, questions: [] });
            alert('✅ Quiz created!');
            AudioEngine.playSelect();
            flashSaveIndicator();
            document.getElementById('quiz-name').value = '';
            refreshTeacherDashboard(TeacherModule.getCurrentTeacher());
        });

        // Create classroom
        document.getElementById('btn-create-classroom').addEventListener('click', () => {
            const teacher = TeacherModule.getCurrentTeacher();
            if (!teacher) return;
            const name = document.getElementById('classroom-name').value.trim();
            if (!name) { alert('Enter a classroom name'); return; }
            TeacherModule.createClassroom(teacher.id, name);
            alert('✅ Classroom created!');
            AudioEngine.playSelect();
            flashSaveIndicator();
            document.getElementById('classroom-name').value = '';
            refreshTeacherDashboard(TeacherModule.getCurrentTeacher());
        });
    }

    function showTeacherError(msg) {
        const el = document.getElementById('teacher-login-error');
        el.textContent = msg;
        el.classList.remove('hidden');
        setTimeout(() => el.classList.add('hidden'), 3000);
    }

    function refreshTeacherDashboard(teacher) {
        document.getElementById('teacher-dash-name').textContent = teacher.name;

        // ---- Students Tab: Show detailed abilities ----
        const allStudents = StudentModule.getAllStudents();
        const perfList = document.getElementById('student-performance-list');
        if (allStudents.length === 0) {
            perfList.innerHTML = '<p class="empty-state">No students registered yet. Students will appear here when they create profiles.</p>';
        } else {
            const performance = TeacherModule.getStudentPerformance(allStudents.map(s => s.id));
            perfList.innerHTML = '';
            performance.forEach((p, i) => {
                const accColor = p.accuracy >= 70 ? 'var(--success)' : p.accuracy >= 40 ? 'var(--warning)' : 'var(--error)';
                const weakAreasHtml = Object.entries(p.weakAreas || {}).map(([type, data]) => {
                    const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                    const c = pct >= 70 ? 'var(--success)' : pct >= 40 ? 'var(--warning)' : 'var(--error)';
                    return `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.7rem;padding:2px 0">
                        <span>${type}</span>
                        <div style="display:flex;align-items:center;gap:4px">
                            <div style="width:50px;height:4px;background:rgba(255,255,255,0.1);border-radius:2px;overflow:hidden">
                                <div style="width:${pct}%;height:100%;background:${c};border-radius:2px"></div>
                            </div>
                            <span style="color:${c};font-weight:700">${pct}%</span>
                        </div>
                    </div>`;
                }).join('') || '<span style="font-size:0.7rem;color:var(--text-muted)">No data yet</span>';

                const item = document.createElement('div');
                item.className = 'performance-item stagger-item';
                item.style.cssText = 'flex-direction:column;align-items:stretch;gap:8px;animation-delay:' + (i * 0.05) + 's';
                item.innerHTML = `
                    <div style="display:flex;align-items:center;gap:10px">
                        <span style="font-size:1.5rem">${p.avatar || '🧑‍🎓'}</span>
                        <div style="flex:1">
                            <div style="font-weight:900">${p.name}</div>
                            <div style="font-size:0.7rem;color:var(--text-muted)">${p.grade} • ${p.language || 'english'}</div>
                        </div>
                        <div style="text-align:right">
                            <div style="font-size:1.1rem;font-weight:900;color:${accColor}">${p.accuracy}%</div>
                            <div style="font-size:0.6rem;color:var(--text-muted)">accuracy</div>
                        </div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:0.7rem">
                        <div><div style="font-weight:900;color:var(--accent)">${p.levelsCompleted}</div>Levels</div>
                        <div><div style="font-weight:900;color:var(--accent)">⭐${p.totalStars}</div>Stars</div>
                        <div><div style="font-weight:900;color:var(--accent)">💰${p.totalCoins}</div>Coins</div>
                        <div><div style="font-weight:900;color:var(--secondary)">🔥${p.bestStreak}</div>Streak</div>
                    </div>
                    <div style="border-top:1px solid rgba(255,255,255,0.05);padding-top:6px">
                        <div style="font-size:0.7rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px">Ability by Question Type:</div>
                        ${weakAreasHtml}
                    </div>
                    <div style="font-size:0.65rem;color:var(--text-muted);text-align:right">
                        🏗️ ${p.buildings} buildings • Last played: ${p.lastPlayed ? new Date(p.lastPlayed).toLocaleDateString() : 'Never'}
                    </div>
                `;
                perfList.appendChild(item);
            });
        }

        // ---- Custom Questions Tab ----
        const qList = document.getElementById('custom-questions-list');
        qList.innerHTML = '';
        if (teacher.customQuestions.length === 0) {
            qList.innerHTML = '<p class="empty-state">No custom questions yet. Add questions above!</p>';
        } else {
            teacher.customQuestions.forEach(q => {
                const item = document.createElement('div');
                item.className = 'question-item';
                item.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
                item.innerHTML = `
                    <div>
                        <strong style="color:var(--primary-light)">${q.language || 'english'}</strong>: ${q.question}
                        <div style="font-size:0.75rem;color:var(--success);margin-top:2px">✓ ${q.answer}</div>
                    </div>
                    <button class="btn btn-small btn-danger btn-delete-q" data-qid="${q.id}" title="Delete">🗑️</button>
                `;
                qList.appendChild(item);
            });
            // Attach delete handlers
            qList.querySelectorAll('.btn-delete-q').forEach(btn => {
                btn.addEventListener('click', () => {
                    const qid = btn.dataset.qid;
                    if (confirm('Delete this question?')) {
                        TeacherModule.deleteQuestion(teacher.id, qid);
                        refreshTeacherDashboard(TeacherModule.getCurrentTeacher());
                    }
                });
            });
        }

        // ---- Quizzes Tab ----
        const quizList = document.getElementById('quizzes-list');
        quizList.innerHTML = '';
        if (teacher.quizzes.length === 0) {
            quizList.innerHTML = '<p class="empty-state">No quizzes created yet.</p>';
        } else {
            teacher.quizzes.forEach(q => {
                const item = document.createElement('div');
                item.className = 'question-item';
                item.innerHTML = `<strong>${q.name}</strong> <span style="color:var(--text-muted)">(${q.grade})</span>`;
                quizList.appendChild(item);
            });
        }

        // ---- Classrooms Tab ----
        const classList = document.getElementById('classrooms-list');
        classList.innerHTML = '';
        if (teacher.classrooms.length === 0) {
            classList.innerHTML = '<p class="empty-state">No classrooms created yet.</p>';
        } else {
            teacher.classrooms.forEach(c => {
                const item = document.createElement('div');
                item.className = 'question-item';
                item.innerHTML = `<strong>${c.name}</strong> — <span style="color:var(--accent)">${c.students.length} students</span>`;
                classList.appendChild(item);
            });
        }
    }

    // ============================================
    // MULTIPLAYER
    // ============================================
    function bindMultiplayerEvents() {
        document.getElementById('btn-start-mp').addEventListener('click', () => {
            const p1 = document.getElementById('mp-player1').value.trim() || 'Player 1';
            const p2 = document.getElementById('mp-player2').value.trim() || 'Player 2';
            const student = StudentModule.getCurrentStudent();
            const grade = student ? student.grade : 'grade1-3';

            MultiplayerModule.startMatch(p1, p2, currentPlayLang, 50, grade);
            showScreen('screen-multiplayer-play');
            renderMPQuestion();
        });

        document.getElementById('btn-mp-next').addEventListener('click', () => {
            document.getElementById('mp-feedback').classList.add('hidden');
            if (!MultiplayerModule.isActive()) {
                showMPResults();
            } else {
                renderMPQuestion();
            }
        });

        document.getElementById('btn-mp-rematch').addEventListener('click', () => {
            showScreen('screen-multiplayer-setup');
        });

        document.getElementById('btn-mp-back').addEventListener('click', () => {
            showScreen('screen-hub');
            refreshHub();
        });
    }

    function renderMPQuestion() {
        const question = MultiplayerModule.getCurrentQuestion();
        const player = MultiplayerModule.getCurrentPlayer();
        if (!question || !player) return;

        const state = MultiplayerModule; // access through module
        // Update scoreboard
        document.getElementById('mp-p1-name').textContent = MultiplayerModule.getResults()?.players[0]?.name || 'P1';
        document.getElementById('mp-p2-name').textContent = MultiplayerModule.getResults()?.players[1]?.name || 'P2';
        document.getElementById('mp-p1-score').textContent = MultiplayerModule.getResults()?.players[0]?.score || 0;
        document.getElementById('mp-p2-score').textContent = MultiplayerModule.getResults()?.players[1]?.score || 0;

        const results = MultiplayerModule.getResults();
        const currentPlayerIdx = results.players.findIndex(p => p.name === player.name);
        document.getElementById('mp-current-player').textContent = `${player.name}'s Turn`;
        document.getElementById('mp-current-player').style.background =
            currentPlayerIdx === 0 ? 'var(--primary)' : 'var(--secondary)';

        document.getElementById('mp-question-text').textContent = question.question;

        const mediaDiv = document.getElementById('mp-question-media');
        if (question.media) {
            mediaDiv.textContent = question.media;
            mediaDiv.style.display = 'flex';
        } else {
            mediaDiv.style.display = 'none';
        }

        const optionsArea = document.getElementById('mp-options-area');
        optionsArea.innerHTML = '';
        if (question.options) {
            question.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = opt;
                btn.addEventListener('click', () => handleMPAnswer(opt, btn));
                optionsArea.appendChild(btn);
            });
        }

        document.getElementById('mp-feedback').classList.add('hidden');
    }

    function handleMPAnswer(answer, btnEl) {
        document.querySelectorAll('#mp-options-area .option-btn').forEach(b => b.disabled = true);

        const startTime = Date.now();
        const result = MultiplayerModule.submitAnswer(answer, 5); // placeholder time

        if (result.isCorrect) {
            btnEl.classList.add('correct');
            AudioEngine.playCorrect();
        } else {
            btnEl.classList.add('wrong');
            AudioEngine.playWrong();
        }

        // Update scores
        const results = MultiplayerModule.getResults();
        document.getElementById('mp-p1-score').textContent = results.players[0].score;
        document.getElementById('mp-p2-score').textContent = results.players[1].score;

        const feedbackDiv = document.getElementById('mp-feedback');
        const feedbackText = document.getElementById('mp-feedback-text');
        feedbackDiv.classList.remove('hidden');

        if (result.phase === 'results') {
            feedbackText.textContent = result.isCorrect ? '✅ Correct! Game finished!' : '❌ Wrong! Game finished!';
            document.getElementById('btn-mp-next').textContent = 'See Results 🏆';
        } else {
            feedbackText.textContent = result.isCorrect ? '✅ Correct! Next player\'s turn.' : '❌ Wrong! Next player\'s turn.';
            document.getElementById('btn-mp-next').textContent = 'Next ➡️';
        }
    }

    function showMPResults() {
        const results = MultiplayerModule.endMatch();
        if (!results) return;

        showScreen('screen-multiplayer-results');

        document.getElementById('mp-winner-name').textContent =
            results.winner >= 0 ? `${results.winnerName} Wins!` : 'It\'s a Tie!';
        document.getElementById('mp-r-p1-name').textContent = results.players[0].name;
        document.getElementById('mp-r-p2-name').textContent = results.players[1].name;
        document.getElementById('mp-r-p1-score').textContent = results.players[0].score;
        document.getElementById('mp-r-p2-score').textContent = results.players[1].score;

        AudioEngine.playLevelUp();
        try {
            confetti({ particleCount: 100, spread: 100, origin: { y: 0.6 } });
        } catch (e) { }
    }

    // ============================================
    // ACHIEVEMENTS
    // ============================================
    function renderAchievements() {
        const student = StudentModule.getCurrentStudent();
        const grid = document.getElementById('achievements-grid');
        grid.innerHTML = '';

        ACHIEVEMENTS.forEach(ach => {
            const earned = student && student.achievements.includes(ach.id);
            const card = document.createElement('div');
            card.className = `achievement-card ${earned ? 'earned' : 'locked'}`;
            card.innerHTML = `
                <span class="achievement-icon">${ach.icon}</span>
                <div class="achievement-name">${ach.name}</div>
                <div class="achievement-desc">${ach.desc}</div>
            `;
            grid.appendChild(card);
        });
    }

    function bindAchievementEvents() { }

    // ============================================
    // STATS
    // ============================================
    function renderStats() {
        const student = StudentModule.getCurrentStudent();
        if (!student) return;

        const container = document.getElementById('stats-container');
        const accuracy = student.stats.totalAnswered > 0
            ? Math.round((student.stats.totalCorrect / student.stats.totalAnswered) * 100)
            : 0;

        container.innerHTML = `
            <div class="stat-card">
                <h4>📊 Overview</h4>
                <div class="stat-grid">
                    <div class="stat-item">
                        <span class="stat-number">${student.stats.levelsCompleted}</span>
                        <span class="stat-label">Levels Done</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${accuracy}%</span>
                        <span class="stat-label">Accuracy</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${student.totalCoins}</span>
                        <span class="stat-label">Total Coins</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${student.totalStars}</span>
                        <span class="stat-label">Total Stars</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${student.stats.bestStreak}</span>
                        <span class="stat-label">Best Streak</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${student.buildings.length}</span>
                        <span class="stat-label">Buildings</span>
                    </div>
                </div>
            </div>

            <div class="stat-card">
                <h4>📦 Resources</h4>
                <div class="stat-grid">
                    <div class="stat-item">
                        <span class="stat-number">🪵 ${student.totalMaterials.wood}</span>
                        <span class="stat-label">Wood</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">🪨 ${student.totalMaterials.stone}</span>
                        <span class="stat-label">Stone</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">🥇 ${student.totalMaterials.gold}</span>
                        <span class="stat-label">Gold</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${student.achievements.length}</span>
                        <span class="stat-label">Achievements</span>
                    </div>
                </div>
            </div>

            <div class="stat-card">
                <h4>📈 Progress Per Language</h4>
                ${renderLanguageProgress(student)}
            </div>

            <div class="stat-card">
                <h4>🎯 Accuracy by Question Type</h4>
                ${renderWeakAreas(student)}
            </div>
        `;
    }

    function renderLanguageProgress(student) {
        return ['english', 'tamil', 'sinhala'].map(lang => {
            const levels = student.levels[lang] || {};
            const count = Object.keys(levels).length;
            const pct = (count / 100) * 100;
            return `
                <div style="margin-bottom:12px">
                    <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                        <span>${LANG_DATA[lang]?.name || lang}</span>
                        <span style="color:var(--text-muted)">${count}/100</span>
                    </div>
                    <div class="progress-bar-track">
                        <div class="progress-bar-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--teal))"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderWeakAreas(student) {
        const areas = student.weakAreas;
        if (Object.keys(areas).length === 0) return '<p class="empty-state">Play more to see your stats!</p>';

        return Object.entries(areas).map(([type, data]) => {
            const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            const color = pct >= 70 ? 'var(--success)' : pct >= 40 ? 'var(--warning)' : 'var(--error)';
            return `
                <div class="weak-area-item">
                    <span>${type}</span>
                    <div style="display:flex;align-items:center;gap:8px">
                        <div class="progress-bar-track" style="width:80px">
                            <div class="progress-bar-fill" style="width:${pct}%;background:${color}"></div>
                        </div>
                        <span style="color:${color};font-weight:700;font-size:0.85rem">${pct}%</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // ============================================
    // LEADERBOARD
    // ============================================
    function renderLeaderboard() {
        const container = document.getElementById('leaderboard-list');
        const students = StudentModule.getAllStudents();

        if (students.length === 0) {
            container.innerHTML = '<p class="empty-state">No players yet! Be the first to play.</p>';
            return;
        }

        // Sort by coins (descending)
        const sorted = [...students].sort((a, b) => b.totalCoins - a.totalCoins);
        const currentId = StudentModule.getCurrentStudent()?.id;

        const rankEmojis = ['🥇', '🥈', '🥉'];

        container.innerHTML = sorted.map((s, i) => {
            const isMe = s.id === currentId;
            const rankBadge = i < 3 ? rankEmojis[i] : `#${i + 1}`;
            return `
                <div class="leaderboard-row ${isMe ? 'leaderboard-me' : ''} stagger-item" style="animation-delay: ${i * 0.05}s">
                    <span class="lb-rank">${rankBadge}</span>
                    <span class="lb-avatar">${s.avatar}</span>
                    <div class="lb-info">
                        <div class="lb-name">${s.name}${isMe ? ' (You)' : ''}</div>
                        <div class="lb-detail">Level ${s.stats.levelsCompleted} • ⭐${s.totalStars}</div>
                    </div>
                    <div class="lb-coins">💰 ${s.totalCoins}</div>
                </div>
            `;
        }).join('');
    }

    // ============================================
    // SETTINGS
    // ============================================
    function loadSettings() {
        const student = StudentModule.getCurrentStudent();
        if (student) {
            document.getElementById('settings-language').value = student.language;
            document.getElementById('settings-grade').value = student.grade;
        }
        document.getElementById('btn-toggle-sound').textContent = AudioEngine.isEnabled ? 'ON' : 'OFF';
        document.getElementById('btn-toggle-music').textContent = AudioEngine.isMusicEnabled ? 'ON' : 'OFF';
    }

    function bindSettingsEvents() {
        document.getElementById('btn-toggle-sound').addEventListener('click', () => {
            const on = AudioEngine.toggle();
            document.getElementById('btn-toggle-sound').textContent = on ? 'ON' : 'OFF';
        });

        document.getElementById('btn-toggle-music').addEventListener('click', () => {
            const on = AudioEngine.toggleMusic();
            document.getElementById('btn-toggle-music').textContent = on ? 'ON' : 'OFF';
        });

        document.getElementById('settings-language').addEventListener('change', (e) => {
            const student = StudentModule.getCurrentStudent();
            if (student) {
                StudentModule.updateStudent(student.id, { language: e.target.value });
                currentPlayLang = e.target.value;
            }
        });

        document.getElementById('settings-grade').addEventListener('change', (e) => {
            const student = StudentModule.getCurrentStudent();
            if (student) {
                StudentModule.updateStudent(student.id, { grade: e.target.value });
            }
        });

        document.getElementById('btn-switch-profile').addEventListener('click', () => {
            showScreen('screen-profile');
            loadExistingProfiles();
        });

        document.getElementById('btn-reset-data').addEventListener('click', () => {
            if (confirm('⚠️ This will delete ALL game data. Are you sure?')) {
                localStorage.clear();
                location.reload();
            }
        });
    }

    // ============================================
    // BACK BUTTONS
    // ============================================
    function bindBackButtons() {
        document.querySelectorAll('.btn-back[data-screen]').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = 'screen-' + btn.dataset.screen;
                showScreen(target);
                if (target === 'screen-hub') refreshHub();
                if (target === 'screen-welcome') TeacherModule.logoutTeacher();
            });
        });

        // Also handle browser back button
        window.addEventListener('popstate', (e) => {
            if (currentScreen !== 'screen-welcome') {
                goBack();
            }
        });

        // Push initial state
        try { history.pushState({ screen: 'welcome' }, ''); } catch (e) { }
    }

    // Start the app
    document.addEventListener('DOMContentLoaded', init);

    return { showScreen, refreshHub, goBack };
})();
