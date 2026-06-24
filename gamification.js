// ========== ПРОВЕРИТЬ ДОСТИЖЕНИЯ ==========
function checkAchievements() {
    const a = DATA.achievements;

    if (DATA.transactions.length >= 1) a.first_tx = true;
    if (DATA.transactions.length >= 5) a.five_tx = true;
    if (DATA.transactions.length >= 10) a.ten_tx = true;
    if (DATA.goals.length >= 1) a.first_goal = true;

    DATA.goals.forEach(g => {
        if ((g.saved / g.target) >= 0.5) a.goal_50 = true;
    });

    if (DATA.quests.filter(q => q.done).length >= 3) a.quest_master = true;

    const totalSaved = DATA.goals.reduce((s, g) => s + g.saved, 0);
    if (totalSaved >= 100000) a.saver = true;
    if (DATA.level >= 5) a.level_5 = true;

    saveData();
}

// ========== ВЫПОЛНИТЬ КВЕСТ ==========
function completeQuest(id) {
    const quest = DATA.quests.find(q => q.id === id);
    if (!quest || quest.done) return;

    quest.done = true;
    DATA.xp += quest.reward;

    if (DATA.xp >= 100) {
        DATA.level += Math.floor(DATA.xp / 100);
        DATA.xp = DATA.xp % 100;
        updateRank();
    }

    saveData();
    renderAll();
}

// ========== ПОЛУЧИТЬ РАНГ ==========
function getRankInfo() {
    const ranks = [
        { name: 'Bronze', icon: '🥉', xp: 0 },
        { name: 'Silver', icon: '🥈', xp: 200 },
        { name: 'Gold', icon: '🥇', xp: 500 },
        { name: 'Platinum', icon: '💎', xp: 1000 },
        { name: 'Diamond', icon: '🔷', xp: 2000 },
        { name: 'Legend', icon: '🌟', xp: 5000 },
    ];

    let current = ranks[0];
    let next = ranks[1];

    for (let i = ranks.length - 1; i >= 0; i--) {
        if (DATA.xp >= ranks[i].xp) {
            current = ranks[i];
            next = ranks[i + 1] || null;
            break;
        }
    }

    return { current, next };
}