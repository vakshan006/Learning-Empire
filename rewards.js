/**
 * Language Quest Empire - Rewards System
 * Manages coins, stars, materials, achievements, and badges
 */

const RewardsSystem = (() => {
    function calculateLevelRewards(score, totalQuestions, streak, level) {
        const percentage = score / totalQuestions;
        const stars = percentage >= 1 ? 3 : percentage >= 0.7 ? 2 : percentage >= 0.4 ? 1 : 0;
        const baseCoins = score * 10;
        const streakBonus = Math.floor(streak * 5);
        const levelBonus = Math.floor(level * 2);
        const coins = baseCoins + streakBonus + levelBonus;
        
        const materials = {
            wood: Math.floor(coins * 0.3),
            stone: Math.floor(coins * 0.2),
            gold: Math.floor(coins * 0.1)
        };

        return { stars, coins, materials, streakBonus, levelBonus, percentage };
    }

    function checkAchievements(stats, earnedAchievements) {
        const newAchievements = [];
        for (const achievement of ACHIEVEMENTS) {
            if (!earnedAchievements.includes(achievement.id) && achievement.condition(stats)) {
                newAchievements.push(achievement);
            }
        }
        return newAchievements;
    }

    function getBuildingsForLevel(level) {
        return BUILDING_PROGRESSION.filter(b => b.level <= level);
    }

    function getNextBuilding(level) {
        return BUILDING_PROGRESSION.find(b => b.level > level) || null;
    }

    function getCivilizationStage(level) {
        if (level >= 100) return { name: "Empire City", icon: "🌆", color: "#FFD700" };
        if (level >= 70) return { name: "Town", icon: "🏘️", color: "#4CAF50" };
        if (level >= 40) return { name: "Village", icon: "🏡", color: "#8BC34A" };
        if (level >= 20) return { name: "Settlement", icon: "🏠", color: "#FF9800" };
        if (level >= 10) return { name: "Camp", icon: "🛖", color: "#795548" };
        return { name: "Wilderness", icon: "🌿", color: "#388E3C" };
    }

    function getDailyChallenge() {
        const today = new Date().toDateString();
        const seed = today.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
        const index = seed % DAILY_CHALLENGE_TYPES.length;
        return { ...DAILY_CHALLENGE_TYPES[index], date: today };
    }

    return {
        calculateLevelRewards,
        checkAchievements,
        getBuildingsForLevel,
        getNextBuilding,
        getCivilizationStage,
        getDailyChallenge
    };
})();
