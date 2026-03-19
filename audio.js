/**
 * Learning Empire - Sound Effects Engine
 * Rich, polished sound effects for game events and UI interactions
 * No BGM - just satisfying event-driven sounds
 */

const AudioEngine = (() => {
    let ctx = null;
    let enabled = true;
    let musicEnabled = false;
    let bgmOscillators = [];
    let bgmGain = null;
    let bgmInterval = null;

    function getCtx() {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    // Helper: play a tone with envelope
    function tone(freq, type, start, duration, vol = 0.2) {
        const c = getCtx();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.connect(gain); gain.connect(c.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime + start);
        gain.gain.setValueAtTime(0, c.currentTime + start);
        gain.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + duration);
        osc.start(c.currentTime + start);
        osc.stop(c.currentTime + start + duration);
    }

    // Helper: play noise burst (for whoosh/impact effects)
    function noiseBurst(start, duration, vol = 0.08) {
        const c = getCtx();
        const bufferSize = c.sampleRate * duration;
        const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
        const source = c.createBufferSource();
        source.buffer = buffer;
        const gain = c.createGain();
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2000, c.currentTime + start);
        source.connect(filter); filter.connect(gain); gain.connect(c.destination);
        gain.gain.setValueAtTime(vol, c.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + duration);
        source.start(c.currentTime + start);
        source.stop(c.currentTime + start + duration);
    }

    // ============================
    // GAME EVENT SOUNDS
    // ============================

    // ✅ Correct answer - sparkly ascending arpeggio with shimmer
    function playCorrect() {
        if (!enabled) return;
        const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
        notes.forEach((f, i) => {
            tone(f, 'sine', i * 0.07, 0.2, 0.25);
            tone(f * 2, 'sine', i * 0.07 + 0.02, 0.12, 0.06); // shimmer harmonic
        });
        noiseBurst(0.25, 0.1, 0.03); // soft sparkle
    }

    // ❌ Wrong answer - sympathetic descending buzz (not harsh)  
    function playWrong() {
        if (!enabled) return;
        tone(280, 'triangle', 0, 0.15, 0.2);
        tone(220, 'triangle', 0.08, 0.2, 0.2);
        tone(180, 'sawtooth', 0.15, 0.15, 0.08);
    }

    // 🎉 Level up - triumphant fanfare
    function playLevelUp() {
        if (!enabled) return;
        const fanfare = [523, 659, 784, 1047, 784, 1047, 1319];
        fanfare.forEach((f, i) => {
            const dur = i === fanfare.length - 1 ? 0.4 : 0.12;
            tone(f, 'sine', i * 0.1, dur, 0.2);
            tone(f * 0.5, 'triangle', i * 0.1, dur * 0.8, 0.08); // bass support
        });
        noiseBurst(0.6, 0.15, 0.04);
    }

    // 🏗️ Building construction - hammering + rising tone
    function playBuild() {
        if (!enabled) return;
        for (let i = 0; i < 4; i++) {
            noiseBurst(i * 0.08, 0.05, 0.1);
            tone(300 + i * 150, 'triangle', i * 0.08, 0.08, 0.15);
        }
        tone(800, 'sine', 0.35, 0.3, 0.12);
    }

    // 💰 Coin collect - bright two-note chime
    function playCoin() {
        if (!enabled) return;
        tone(1319, 'sine', 0, 0.08, 0.25);
        tone(1568, 'sine', 0.06, 0.15, 0.2);
        tone(1568 * 2, 'sine', 0.08, 0.08, 0.05); // sparkle
    }

    // 🏆 Achievement unlock - grand ascending chord + sparkle burst
    function playAchievement() {
        if (!enabled) return;
        const cascade = [523, 659, 784, 1047, 1319, 1568];
        cascade.forEach((f, i) => {
            tone(f, 'sine', i * 0.08, 0.3, 0.18);
        });
        // Final major chord
        setTimeout(() => {
            const c = getCtx();
            [1047, 1319, 1568].forEach(f => {
                tone(f, 'sine', 0, 0.6, 0.15);
                tone(f * 2, 'sine', 0.1, 0.4, 0.04);
            });
            noiseBurst(0.1, 0.2, 0.04);
        }, 500);
    }

    // ⭐ Star earned - twinkling chime
    function playStar() {
        if (!enabled) return;
        tone(1047, 'sine', 0, 0.1, 0.15);
        tone(1319, 'sine', 0.05, 0.1, 0.15);
        tone(1568, 'sine', 0.1, 0.15, 0.12);
        tone(2093, 'sine', 0.15, 0.2, 0.08);
    }

    // 🔥 Streak bonus - energetic ascending burst
    function playStreak() {
        if (!enabled) return;
        [440, 554, 659, 880, 1047].forEach((f, i) => {
            tone(f, 'sine', i * 0.04, 0.1, 0.15);
        });
        noiseBurst(0.2, 0.08, 0.05);
    }

    // ============================
    // UI INTERACTION SOUNDS
    // ============================

    // 🖱️ Button click - satisfying soft pop
    function playClick() {
        if (!enabled) return;
        tone(800, 'sine', 0, 0.06, 0.12);
        tone(1200, 'sine', 0.01, 0.04, 0.06);
    }

    // 🔀 Screen navigation - smooth swoosh
    function playNavigate() {
        if (!enabled) return;
        const c = getCtx();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.connect(gain); gain.connect(c.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, c.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, c.currentTime + 0.1);
        osc.frequency.exponentialRampToValueAtTime(400, c.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, c.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.18);
        osc.start(c.currentTime); osc.stop(c.currentTime + 0.18);
        noiseBurst(0, 0.06, 0.03);
    }

    // ✋ Select / pick option - crisp selection tick
    function playSelect() {
        if (!enabled) return;
        tone(880, 'sine', 0, 0.05, 0.12);
        tone(1100, 'sine', 0.03, 0.06, 0.08);
    }

    // ⏱️ Countdown tick
    function playTick() {
        if (!enabled) return;
        tone(1000, 'sine', 0, 0.03, 0.08);
    }

    // ⏰ Countdown warning beep (last 3 seconds)
    function playCountdown() {
        if (!enabled) return;
        tone(700, 'sine', 0, 0.12, 0.18);
        tone(700, 'sine', 0.08, 0.06, 0.08);
    }

    // ❗ Error / invalid action - gentle double-buzz
    function playError() {
        if (!enabled) return;
        tone(200, 'square', 0, 0.1, 0.1);
        tone(160, 'square', 0.12, 0.1, 0.1);
    }

    // 🔄 Hover over interactive element - very subtle tick
    function playHover() {
        if (!enabled) return;
        tone(1200, 'sine', 0, 0.02, 0.04);
    }

    // ⬅️ Back button - gentle descending
    function playBack() {
        if (!enabled) return;
        tone(600, 'sine', 0, 0.08, 0.1);
        tone(400, 'sine', 0.05, 0.1, 0.08);
    }

    // 🎮 Game start - energetic intro jingle
    function playGameStart() {
        if (!enabled) return;
        const notes = [523, 659, 784, 1047, 784, 1047];
        notes.forEach((f, i) => {
            tone(f, 'sine', i * 0.08, 0.12, 0.18);
        });
        noiseBurst(0.45, 0.1, 0.03);
    }

    // 🏁 Level complete - short victory melody
    function playLevelComplete() {
        if (!enabled) return;
        const melody = [523, 659, 784, 659, 784, 1047];
        melody.forEach((f, i) => {
            const dur = i === melody.length - 1 ? 0.35 : 0.1;
            tone(f, 'sine', i * 0.1, dur, 0.2);
        });
        // Harmony
        setTimeout(() => {
            [784, 1047, 1319].forEach(f => {
                tone(f, 'sine', 0, 0.5, 0.1);
            });
        }, 500);
    }

    // 📢 Question appear - soft notification ping
    function playQuestionAppear() {
        if (!enabled) return;
        tone(659, 'sine', 0, 0.08, 0.1);
        tone(784, 'sine', 0.05, 0.1, 0.08);
    }

    // 🎯 Perfect score - extra special fanfare
    function playPerfect() {
        if (!enabled) return;
        const notes = [523, 659, 784, 1047, 1319, 1568, 2093];
        notes.forEach((f, i) => {
            tone(f, 'sine', i * 0.08, 0.25, 0.18);
            tone(f * 1.5, 'sine', i * 0.08 + 0.02, 0.15, 0.04);
        });
        setTimeout(() => {
            noiseBurst(0, 0.2, 0.05);
            [1047, 1319, 1568, 2093].forEach(f => {
                tone(f, 'sine', 0, 0.8, 0.1);
            });
        }, 600);
    }

    // 🔊 Text-to-Speech
    function speak(text, lang = 'en-US') {
        if (!('speechSynthesis' in window)) return Promise.resolve();
        return new Promise(resolve => {
            const u = new SpeechSynthesisUtterance(text);
            const map = { english: 'en-US', tamil: 'ta-IN', sinhala: 'si-LK' };
            u.lang = map[lang] || lang;
            u.rate = 0.8; u.pitch = 1.0;
            u.onend = resolve; u.onerror = resolve;
            speechSynthesis.cancel();
            speechSynthesis.speak(u);
        });
    }

    // Storage permission check
    function checkStoragePermission() {
        try {
            const k = '__lqe_test__';
            localStorage.setItem(k, '1');
            localStorage.removeItem(k);
            return true;
        } catch (e) { return false; }
    }

    // ============================
    // BACKGROUND MUSIC (BGM)
    // ============================
    const chords = [
        [130.81, 196.00, 261.63, 329.63, 392.00], // C major
        [110.00, 164.81, 220.00, 261.63, 329.63], // A minor
        [87.31, 130.81, 174.61, 220.00, 261.63],  // F major
        [98.00, 146.83, 196.00, 246.94, 293.66]   // G major
    ];
    let currentChord = 0;

    function playGuitarNote(freq, startTime, duration) {
        if (!musicEnabled || !ctx) return;
        const c = getCtx();
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();
        
        osc.connect(filter);
        filter.connect(gain);
        if (bgmGain) gain.connect(bgmGain);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, startTime);
        
        // Pluck filter envelope
        filter.type = 'lowpass';
        filter.Q.value = 1;
        filter.frequency.setValueAtTime(3000, startTime);
        filter.frequency.exponentialRampToValueAtTime(300, startTime + 0.3);
        
        // Pluck volume envelope
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.1, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
        bgmOscillators.push(osc);
    }

    function playBGMChord() {
        if (!musicEnabled || !ctx) return;
        const c = getCtx();
        const chord = chords[currentChord];
        const now = c.currentTime;
        
        // Strum effect: stagger note starts slightly
        chord.forEach((freq, i) => {
            playGuitarNote(freq, now + (i * 0.04), 3.0);
        });
        
        // Fingerpicking pattern after the strum
        playGuitarNote(chord[2], now + 1.0, 2.0); // 3rd note
        playGuitarNote(chord[0], now + 1.5, 2.0); // Root note
        playGuitarNote(chord[3], now + 2.0, 2.0); // 4th note
        playGuitarNote(chord[1], now + 2.5, 2.0); // 2nd note
        playGuitarNote(chord[4] || chord[2], now + 3.0, 2.0); // Top note

        currentChord = (currentChord + 1) % chords.length;
    }

    function startBGM() {
        if (!musicEnabled) return;
        stopBGM();
        const c = getCtx();
        bgmGain = c.createGain();
        bgmGain.connect(c.destination);
        bgmGain.gain.value = 0.5; // overall BGM volume

        playBGMChord();
        bgmInterval = setInterval(() => {
            if (musicEnabled) playBGMChord();
        }, 4000); // New chord every 4 seconds
    }

    function stopBGM() {
        if (bgmInterval) {
            clearInterval(bgmInterval);
            bgmInterval = null;
        }
        bgmOscillators.forEach(osc => {
            try { osc.stop(); } catch (e) {}
        });
        bgmOscillators = [];
        if (bgmGain) {
            // fade out instead of stopping immediately
            bgmGain.gain.linearRampToValueAtTime(0, getCtx().currentTime + 1);
            setTimeout(() => {
                if (bgmGain) bgmGain.disconnect();
                bgmGain = null;
            }, 1000);
        }
    }

    function toggleMusic() {
        musicEnabled = !musicEnabled;
        if (musicEnabled) {
            startBGM();
        } else {
            stopBGM();
        }
        return musicEnabled;
    }

    // Stub function for mood switching as the track is now ambient
    function switchMood() {}

    return {
        // Game events
        playCorrect, playWrong, playLevelUp, playBuild, playCoin,
        playAchievement, playStar, playStreak, playLevelComplete,
        playPerfect, playGameStart, playQuestionAppear,
        // UI events
        playClick, playNavigate, playSelect, playTick, playCountdown,
        playError, playHover, playBack,
        // Utilities
        speak, checkStoragePermission,
        // Stubs for compatibility
        startBGM, stopBGM, switchMood,
        toggle() { enabled = !enabled; return enabled; },
        toggleMusic,
        get isEnabled() { return enabled; },
        get isMusicEnabled() { return musicEnabled; }
    };
})();
