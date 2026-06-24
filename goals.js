// ========== ДОБАВИТЬ ЦЕЛЬ ==========
function addGoal(name, target) {
    if (!name.trim() || target <= 0) {
        alert('Введите название и сумму');
        return;
    }

    const emojis = ['💻', '🏠', '🚗', '✈️', '🎓', '💎', '🏖️', '🎨', '🚀', '🌍'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    DATA.goals.push({
        id: Date.now(),
        name: name.trim(),
        target,
        saved: 0,
        emoji
    });

    saveData();
    renderAll();
}

// ========== АКТИВИРОВАТЬ ЦЕЛЬ ==========
function setActiveGoal(id) {
    DATA.activeGoalId = id;
    saveData();
    renderAll();
}

// ========== ДОБАВИТЬ В ЦЕЛЬ ==========
function contributeToGoal(id, amount) {
    const goal = DATA.goals.find(g => g.id === id);
    if (!goal) return;

    // Проверка баланса
    const totalIncome = DATA.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = DATA.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = totalIncome - totalExpense;

    if (balance < amount) {
        alert('❌ Недостаточно средств!');
        return;
    }

    goal.saved += amount;
    DATA.transactions.push({
        id: DATA.nextTxId++,
        text: `Вклад: ${goal.name}`,
        amount,
        type: 'expense',
        category: 'Инвестиции'
    });

    saveData();
    renderAll();
}