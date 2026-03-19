/**
 * Learning Empire - Smart Question Generator
 * 
 * LANGUAGE MODEL:
 * - English mode: Questions in English, answers in English
 * - Tamil mode: Questions in English, answers in Tamil
 * - Sinhala mode: Questions in English, answers in Sinhala
 * 
 * Uses picture/emoji questions heavily for visual engagement
 * Avoids repeating the same question within a session
 */

const QuestionGenerator = (() => {
    const shownQuestions = new Set();
    let questionCounter = 0;

    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function pick(arr, n = 1) {
        const shuffled = shuffle(arr);
        return n === 1 ? shuffled[0] : shuffled.slice(0, n);
    }

    // Get English word list for a grade
    function getEnglishWords(grade, category) {
        const data = LANG_DATA.english?.grades[grade]?.words;
        if (!data) return [];
        if (category && data[category]) return data[category];
        return Object.values(data).flat();
    }

    // Get word list for target language (Tamil/Sinhala)
    function getTargetWords(lang, grade) {
        const data = LANG_DATA[lang]?.grades[grade]?.words;
        if (!data) return [];
        return Object.values(data).flat();
    }

    // Find native word for an English meaning
    function findNativeWord(lang, grade, englishWord) {
        const words = getTargetWords(lang, grade);
        return words.find(w => {
            if (typeof w === 'string') return w === englishWord;
            return w.meaning && w.meaning.toLowerCase() === englishWord.toLowerCase();
        });
    }

    // Get word and meaning from item
    function getWordAndMeaning(item) {
        if (typeof item === 'string') return { word: item, meaning: item };
        return { word: item.word, meaning: item.meaning };
    }

    // Get all emojis for a English word
    function getEmojiFor(englishWord) {
        for (const cat of Object.values(PICTURE_BANK)) {
            if (cat[englishWord]) return cat[englishWord];
        }
        return null;
    }

    // ========================================
    // QUESTION GENERATORS
    // ========================================

    // 1. PICTURE QUESTION - "What is this?" with emoji, answer in target language
    function generatePictureQ(lang, grade) {
        const allPictures = [];
        for (const [cat, items] of Object.entries(PICTURE_BANK)) {
            for (const [name, emoji] of Object.entries(items)) {
                allPictures.push({ name, emoji, category: cat });
            }
        }
        if (allPictures.length < 4) return null;

        const selected = pick(allPictures, 4);
        const correct = selected[0];

        if (lang === 'english') {
            return {
                type: 'picture',
                question: `What is this?`,
                media: correct.emoji,
                options: shuffle(selected.map(s => s.name)),
                answer: correct.name,
                points: 10
            };
        } else {
            // Find translations for all 4 options
            const translations = selected.map(s => {
                const found = findNativeWord(lang, grade, s.name);
                return found ? { ...s, native: getWordAndMeaning(found).word } : null;
            }).filter(Boolean);

            if (translations.length < 3) return null;
            const correctT = translations[0];

            const qText = lang === 'tamil' ? 'இது என்ன?' : 'මේ කුමක්ද?';

            return {
                type: 'picture',
                question: qText,
                media: correctT.emoji,
                options: shuffle(translations.map(t => t.native)),
                answer: correctT.native,
                points: 10
            };
        }
    }

    // 2. VOCABULARY MCQ - "What is the [Tamil/Sinhala] word for 'cat'?"
    function generateVocabMCQ(lang, grade) {
        if (lang === 'english') {
            // English mode: category-based questions
            const categories = Object.keys(LANG_DATA.english.grades[grade]?.words || {});
            if (categories.length < 2) return null;

            const catWords = {};
            categories.forEach(cat => {
                const w = LANG_DATA.english.grades[grade].words[cat];
                if (w && w.length > 0) catWords[cat] = w;
            });
            const catKeys = Object.keys(catWords);
            if (catKeys.length < 2) return null;

            const correctCat = pick(catKeys);
            const correctWord = pick(catWords[correctCat]);
            const wrongCats = catKeys.filter(c => c !== correctCat);
            const wrongWords = wrongCats.slice(0, 3).map(c => pick(catWords[c]));

            const emoji = getEmojiFor(correctWord);
            return {
                type: 'mcq',
                question: `Which word belongs to the "${correctCat}" category?`,
                media: emoji,
                options: shuffle([correctWord, ...wrongWords]),
                answer: correctWord,
                points: 10
            };
        } else {
            // Tamil/Sinhala mode: "What is the [lang] word for 'X'?"
            const words = getTargetWords(lang, grade);
            if (words.length < 4) return null;

            const selected = pick(words, 4);
            const correct = selected[0];
            const { word: nativeWord, meaning: englishMeaning } = getWordAndMeaning(correct);
            const emoji = getEmojiFor(englishMeaning);

            const qText = lang === 'tamil' 
                ? `"${englishMeaning}" என்பதற்கு சரியான தமிழ் சொல் என்ன?` 
                : `"${englishMeaning}" සඳහා නිවැරදි සිංහල වචනය කුමක්ද?`;

            return {
                type: 'mcq',
                question: qText,
                media: emoji,
                options: shuffle(selected.map(w => getWordAndMeaning(w).word)),
                answer: nativeWord,
                points: 10
            };
        }
    }

    // 3. REVERSE VOCAB - "What does [native word] mean?" (answer still in target lang for Tamil/Sinhala)
    function generateReverseMCQ(lang, grade) {
        if (lang === 'english') {
            // For English: "Which word means 'beautiful'?" 
            const words = getEnglishWords(grade);
            if (words.length < 4) return null;
            const selected = pick(words, 4);
            return {
                type: 'mcq',
                question: `Choose the correct English word:`,
                options: shuffle(selected),
                answer: selected[0],
                points: 10
            };
        } else {
            // Show English word, ask for native translation
            const words = getTargetWords(lang, grade);
            if (words.length < 4) return null;
            const selected = pick(words, 4);
            const correct = selected[0];
            const { word: nativeWord, meaning: englishMeaning } = getWordAndMeaning(correct);
            const emoji = getEmojiFor(englishMeaning);

            const qText = lang === 'tamil'
                ? `இந்த ஆங்கில வார்த்தையின் அர்த்தம் என்ன: "${englishMeaning}"?`
                : `මෙම ඉංග්‍රීසි වචනයේ අර්ථය කුමක්ද: "${englishMeaning}"?`;

            return {
                type: 'mcq',
                question: qText,
                media: emoji,
                options: shuffle(selected.map(w => getWordAndMeaning(w).word)),
                answer: nativeWord,
                points: 15
            };
        }
    }

    // 4. PICTURE + CATEGORY - "Which picture shows a [category]?"
    function generatePictureCategory(lang, grade) {
        const categories = Object.keys(PICTURE_BANK);
        if (categories.length < 2) return null;

        const cat1 = pick(categories);
        const cat2 = pick(categories.filter(c => c !== cat1));
        const items1 = Object.entries(PICTURE_BANK[cat1]);
        const items2 = Object.entries(PICTURE_BANK[cat2]);
        if (items1.length < 1 || items2.length < 3) return null;

        const correctItem = pick(items1);
        const wrongItems = pick(items2, 3);

        const allItems = shuffle([correctItem, ...wrongItems]);

        if (lang === 'english') {
            return {
                type: 'picture',
                question: `Which one is from the "${cat1}" category?`,
                options: allItems.map(([name, emoji]) => `${emoji} ${name}`),
                answer: `${correctItem[1]} ${correctItem[0]}`,
                points: 10
            };
        } else {
            // Answer in native language
            const translations = allItems.map(([name, emoji]) => {
                const found = findNativeWord(lang, grade, name);
                const native = found ? getWordAndMeaning(found).word : name;
                return { name, emoji, native };
            });
            const correctNative = translations.find(t => t.name === correctItem[0]);

            const translatedCat = lang === 'tamil' ? cat1 : cat1; // Could translate categories, but keep simple for now
            const qText = lang === 'tamil'
                ? `எந்தப் படம் "${translatedCat}" வகை?`
                : `කුමන පින්තූරය "${translatedCat}" වර්ගයට අයත්ද?`;

            return {
                type: 'picture',
                question: qText,
                options: translations.map(t => `${t.emoji} ${t.native}`),
                answer: `${correctNative.emoji} ${correctNative.native}`,
                points: 10
            };
        }
    }

    // 5. SPELLING CHECK (English only, or native spelling for Tamil/Sinhala)
    function generateSpelling(lang, grade) {
        if (lang === 'english') {
            const patterns = LANG_DATA.english.grades[grade]?.spellingPatterns
                || LANG_DATA.english.grades["grade1-3"].spellingPatterns;
            if (!patterns || patterns.length === 0) return null;

            const pattern = pick(patterns);
            const wrongOptions = pick(pattern.wrong, Math.min(2, pattern.wrong.length));

            return {
                type: 'spelling',
                question: `Which spelling is CORRECT?`,
                options: shuffle([pattern.word, ...wrongOptions]),
                answer: pattern.word,
                points: 10
            };
        }
        return null; // No spelling for Tamil/Sinhala (complex scripts)
    }

    // 6. GRAMMAR CORRECTION
    function generateGrammar(lang, grade) {
        const gradeData = LANG_DATA[lang]?.grades[grade];
        let rules = gradeData?.grammarRules;
        if (!rules || rules.length === 0) {
            // Try adjacent grades
            const fallbacks = ['grade4-5', 'grade6-9', 'grade1-3'];
            for (const fb of fallbacks) {
                rules = LANG_DATA[lang]?.grades[fb]?.grammarRules;
                if (rules && rules.length > 0) break;
            }
        }
        if (!rules || rules.length === 0) return null;

        const rule = pick(rules);

        if (lang === 'english') {
            return {
                type: 'grammar',
                question: `Which sentence is grammatically CORRECT?`,
                options: shuffle([rule.correct, rule.wrong]),
                answer: rule.correct,
                hint: rule.rule,
                points: 15
            };
        } else {
            const qText = lang === 'tamil'
                ? `எந்த வாக்கியம் சரியானது?`
                : `කුමන වාක්‍යය නිවැරදිද?`;
                
            return {
                type: 'grammar',
                question: qText,
                options: shuffle([rule.correct, rule.wrong]),
                answer: rule.correct,
                hint: rule.rule,
                points: 15
            };
        }
    }

    // 7. FILL IN THE BLANK
    function generateFillBlank(lang, grade) {
        if (lang === 'english') {
            const sentences = LANG_DATA.english.grades[grade]?.sentences
                || LANG_DATA.english.grades["grade1-3"].sentences;
            const words = getEnglishWords(grade);
            if (!sentences || words.length < 4) return null;

            const sentence = pick(sentences);
            const selected = pick(words, 4);

            return {
                type: 'fill_blank',
                question: `Fill in the blank: "${sentence}"`,
                options: shuffle(selected),
                answer: selected[0],
                points: 15
            };
        } else {
            // For Tamil/Sinhala: use native sentences!
            let sentences = LANG_DATA[lang]?.grades[grade]?.sentences;
            if (!sentences || sentences.length === 0) {
                // fallback to grade1-3
                sentences = LANG_DATA[lang]?.grades["grade1-3"]?.sentences;
            }
            const words = getTargetWords(lang, grade);
            if (!sentences || words.length < 4) return null;

            const sentence = pick(sentences);
            const selected = pick(words, 4);
            const correct = selected[0];
            const { word: nativeWord } = getWordAndMeaning(correct);

            const qText = lang === 'tamil'
                ? `கோடிட்ட இடத்தை நிரப்புக: "${sentence}"`
                : `හිස්තැන පුරවන්න: "${sentence}"`;

            return {
                type: 'fill_blank',
                question: qText,
                options: shuffle(selected.map(w => getWordAndMeaning(w).word)),
                answer: nativeWord,
                points: 15
            };
        }
    }

    // 8. LISTENING QUESTION (Text-to-Speech)
    function generateListening(lang, grade) {
        if (lang === 'english') {
            const words = getEnglishWords(grade);
            if (words.length < 4) return null;
            const selected = pick(words, 4);
            return {
                type: 'listening',
                question: `🔊 Listen and choose the correct word:`,
                spokenWord: selected[0],
                spokenLang: lang,
                options: shuffle(selected),
                answer: selected[0],
                points: 15
            };
        } else {
            // Speak English word, choose native translation
            const words = getTargetWords(lang, grade);
            if (words.length < 4) return null;
            const selected = pick(words, 4);
            const correct = selected[0];
            const { word: nativeWord, meaning: englishMeaning } = getWordAndMeaning(correct);

            const qText = lang === 'tamil'
                ? `🔊 வார்த்தையைக் கேட்டு சரியான மொழிபெயர்ப்பைத் தேர்ந்தெடுக்கவும்:`
                : `🔊 වචනය අසා නිවැරදි පරිවර්තනය තෝරන්න:`;

            return {
                type: 'listening',
                question: qText,
                spokenWord: englishMeaning,
                spokenLang: 'english',
                options: shuffle(selected.map(w => getWordAndMeaning(w).word)),
                answer: nativeWord,
                points: 15
            };
        }
    }

    // 9. EMOJI MATCH - "Match the emoji to the word"
    function generateEmojiMatch(lang, grade) {
        const allPictures = [];
        for (const [cat, items] of Object.entries(PICTURE_BANK)) {
            for (const [name, emoji] of Object.entries(items)) {
                allPictures.push({ name, emoji });
            }
        }
        if (allPictures.length < 4) return null;

        const selected = pick(allPictures, 4);
        const correct = selected[0];

        if (lang === 'english') {
            return {
                type: 'picture',
                question: `${correct.emoji} Which word matches this picture?`,
                media: correct.emoji,
                options: shuffle(selected.map(s => s.name)),
                answer: correct.name,
                points: 10
            };
        } else {
            const translations = selected.map(s => {
                const found = findNativeWord(lang, grade, s.name);
                return found ? { ...s, native: getWordAndMeaning(found).word } : null;
            }).filter(Boolean);

            if (translations.length < 3) return generateVocabMCQ(lang, grade);
            const correctT = translations[0];

            const qText = lang === 'tamil'
                ? `${correctT.emoji} இந்தப் படத்திற்குப் பொருத்தமான சொல் எது?`
                : `${correctT.emoji} මෙම පින්තූරයට ගැලපෙන වචනය කුමක්ද?`;

            return {
                type: 'picture',
                question: qText,
                media: correctT.emoji,
                options: shuffle(translations.map(t => t.native)),
                answer: correctT.native,
                points: 10
            };
        }
    }

    // 10. CATEGORY SORT - "Which word is NOT a [category]?"
    function generateOddOneOut(lang, grade) {
        if (lang === 'english') {
            const categories = Object.keys(LANG_DATA.english.grades[grade]?.words || {});
            if (categories.length < 2) return null;

            const mainCat = pick(categories);
            const otherCat = pick(categories.filter(c => c !== mainCat));
            const mainWords = LANG_DATA.english.grades[grade].words[mainCat];
            const otherWords = LANG_DATA.english.grades[grade].words[otherCat];
            if (!mainWords || mainWords.length < 3 || !otherWords || otherWords.length < 1) return null;

            const correctWords = pick(mainWords, 3);
            const oddWord = pick(otherWords);

            return {
                type: 'mcq',
                question: `Which word does NOT belong to "${mainCat}"?`,
                options: shuffle([...correctWords, oddWord]),
                answer: oddWord,
                points: 15
            };
        } else {
            // Show 3 Tamil/Sinhala words from same category + 1 different
            const targetData = LANG_DATA[lang]?.grades[grade]?.words;
            if (!targetData) return generateVocabMCQ(lang, grade);

            const categories = Object.keys(targetData);
            if (categories.length < 2) return generateVocabMCQ(lang, grade);

            const mainCat = pick(categories);
            const otherCat = pick(categories.filter(c => c !== mainCat));
            const mainWords = targetData[mainCat];
            const otherWords = targetData[otherCat];
            if (!mainWords || mainWords.length < 3 || !otherWords || otherWords.length < 1) return generateVocabMCQ(lang, grade);

            const correctWords = pick(mainWords, 3).map(w => getWordAndMeaning(w).word);
            const oddItem = pick(otherWords);
            const oddWord = getWordAndMeaning(oddItem).word;

            const qText = lang === 'tamil'
                ? `பொருந்தாத சொல்லைத் தேர்ந்தெடுக்கவும்:`
                : `නොගැලපෙන වචනය තෝරන්න:`;

            return {
                type: 'mcq',
                question: qText,
                options: shuffle([...correctWords, oddWord]),
                answer: oddWord,
                points: 15
            };
        }
    }

    // ========================================
    // MAIN GENERATOR (weighted random selection)
    // ========================================

    const questionTypes = [
        { fn: generatePictureQ, weight: 20 },
        { fn: generateVocabMCQ, weight: 20 },
        { fn: generateReverseMCQ, weight: 15 },
        { fn: generateEmojiMatch, weight: 15 },
        { fn: generatePictureCategory, weight: 8 },
        { fn: generateFillBlank, weight: 8 },
        { fn: generateGrammar, weight: 5 },
        { fn: generateSpelling, weight: 4 },
        { fn: generateListening, weight: 3 },
        { fn: generateOddOneOut, weight: 2 }
    ];

    function getGradeForLevel(level, playerGrade) {
        if (playerGrade) return playerGrade;
        for (const mapping of LEVEL_GRADE_MAP) {
            if (level >= mapping.minLevel && level <= mapping.maxLevel) return mapping.grade;
        }
        return "grade1-3";
    }

    function selectQuestionType() {
        const totalWeight = questionTypes.reduce((sum, qt) => sum + qt.weight, 0);
        let random = Math.random() * totalWeight;
        for (const qt of questionTypes) {
            random -= qt.weight;
            if (random <= 0) return qt.fn;
        }
        return questionTypes[0].fn;
    }

    function generateQuestion(lang, level, playerGrade) {
        const grade = getGradeForLevel(level, playerGrade);
        let attempts = 0;
        let question = null;

        while (attempts < 15) {
            const generator = selectQuestionType();
            question = generator(lang, grade);
            if (question) {
                // Use counter to make each question unique even with same text
                const key = `${question.type}-${question.question}-${question.answer}-${questionCounter++}`;
                if (!shownQuestions.has(`${question.type}-${question.answer}`)) {
                    shownQuestions.add(`${question.type}-${question.answer}`);
                    question.id = key;
                    break;
                }
                // If we've shown this answer before, still use it but with lower priority
                if (attempts > 8) {
                    question.id = key;
                    break;
                }
            }
            attempts++;
        }

        // Ultimate fallback
        if (!question) {
            if (lang === 'english') {
                question = {
                    type: 'mcq',
                    question: 'Which is a common English word?',
                    options: ['Hello', 'Xyzzy', 'Qwfp', 'Zxcv'],
                    answer: 'Hello',
                    points: 10
                };
            } else {
                const words = getTargetWords(lang, grade);
                if (words.length >= 4) {
                    const selected = pick(words, 4);
                    const correct = selected[0];
                    const { word: nw, meaning: em } = getWordAndMeaning(correct);
                    const qText = lang === 'tamil'
                        ? `"${em}" என்பதற்கு சரியான தமிழ் சொல் என்ன?`
                        : `"${em}" සඳහා නිවැරදි සිංහල වචනය කුමක්ද?`;
                    question = {
                        type: 'mcq',
                        question: qText,
                        options: shuffle(selected.map(w => getWordAndMeaning(w).word)),
                        answer: nw,
                        points: 10
                    };
                } else {
                    question = {
                        type: 'mcq',
                        question: 'Which is a common word?',
                        options: ['Hello', 'Xyzzy', 'Qwfp', 'Zxcv'],
                        answer: 'Hello',
                        points: 10
                    };
                }
            }
        }

        return question;
    }

    function generateLevelQuestions(lang, level, count = 10, playerGrade = null) {
        const questions = [];
        const grade = getGradeForLevel(level, playerGrade);

        // Mix in teacher-created questions (30% chance per slot)
        let teacherQs = [];
        try {
            if (typeof TeacherModule !== 'undefined') {
                teacherQs = TeacherModule.getTeacherQuestionsForGame(lang, grade);
            }
        } catch (e) { /* ignore */ }

        for (let i = 0; i < count; i++) {
            if (teacherQs.length > 0 && Math.random() < 0.3) {
                const tq = teacherQs[Math.floor(Math.random() * teacherQs.length)];
                questions.push({
                    type: tq.type || 'mcq',
                    question: tq.question,
                    options: tq.options ? shuffle([...tq.options]) : [],
                    answer: tq.answer,
                    points: 15,
                    isTeacherQuestion: true
                });
            } else {
                questions.push(generateQuestion(lang, level, playerGrade));
            }
        }
        return questions;
    }

    function resetShownQuestions() {
        shownQuestions.clear();
        questionCounter = 0;
    }

    return {
        generateQuestion,
        generateLevelQuestions,
        resetShownQuestions,
        getGradeForLevel
    };
})();
