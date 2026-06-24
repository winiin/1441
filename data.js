// ========== ДАННЫЕ ==========
const DATA = {
    transactions: [
        { id: 1, text: 'Зарплата', amount: 200000, type: 'income', category: 'Доход' },
        { id: 2, text: 'Продукты', amount: 8500, type: 'expense', category: 'Еда' },
        { id: 3, text: 'Такси', amount: 3200, type: 'expense', category: 'Транспорт' },
        { id: 4, text: 'Кино', amount: 2500, type: 'expense', category: 'Развлечения' },
        { id: 5, text: 'Кафе', amount: 1800, type: 'expense', category: 'Еда' },
    ],
    goals: [
        { id: 1, name: 'MacBook Pro', target: 500000, saved: 190000, emoji: '💻' },
        { id: 2, name: 'Квартира', target: 5000000, saved: 450000, emoji: '🏠' },
    ],
    activeGoalId: 1,
    level: 1,
    xp: 45,
    rank: 'Bronze',
    nextTxId: 6,
    quests: [
        { id: 1, title: 'Без кофе', desc: 'Не трать на кофе сегодня', done: false, reward: 50 },
        { id: 2, title: 'Проверь подписки', desc: 'Найди ненужную подписку', done: false, reward: 100 },
        { id: 3, title: 'Сэкономь 10%', desc: 'Потрать на 10% меньше вчера', done: false, reward: 75 },
        { id: 4, title: 'Запиши все траты', desc: 'Добавь 5 транзакций за день', done: false, reward: 50 },
    ],
    achievements: {
        first_tx: false,
        five_tx: false,
        ten_tx: false,
        first_goal: false,
        goal_50: false,
        quest_master: false,
        saver: false,
        level_5: false,
    }
};

// ========== СОХРАНЕНИЕ ==========
function saveData() {
    try {
        localStorage.setItem('finlife_data', JSON.stringify(DATA));
    } catch (e) {}
}

function loadData() {
    try {
        const raw = localStorage.getItem('finlife_data');
        if (raw) {
            const parsed = JSON.parse(raw);
            Object.assign(DATA, parsed);
        }
    } catch (e) {}
}