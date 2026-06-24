// ========== ПАРСЕР ==========
function parseTransaction(text) {
    text = text.trim();
    const numbers = text.match(/\d+[\s\d]*/g);
    if (!numbers) return null;

    const amountStr = numbers[0].replace(/\s/g, '');
    const amount = parseInt(amountStr, 10);
    if (isNaN(amount) || amount <= 0) return null;

    let description = text.replace(/\d+[\s\d]*/g, '').trim();
    if (!description) description = 'Покупка';

    const incomeKeywords = ['зарплат', 'зп', 'доход', 'премия', 'аванс', 'кешбэк', 'возврат', 'пополнение', 'пришло', 'приход'];
    const lower = description.toLowerCase();

    let type = 'expense';
    let category = 'Прочее';

    for (const kw of incomeKeywords) {
        if (lower.includes(kw)) {
            type = 'income';
            category = 'Доход';
            break;
        }
    }

    if (type === 'expense') {
        const categories = {
            'Еда': ['кофе', 'обед', 'еда', 'продукт', 'ресторан', 'суши', 'доставк', 'пицц', 'бургер'],
            'Транспорт': ['такси', 'бензин', 'заправк', 'транспорт', 'метро', 'авто', 'машина'],
            'Развлечения': ['кино', 'игр', 'подписк', 'развлеч', 'бар', 'клуб', 'концерт'],
            'Жильё': ['квартир', 'аренд', 'коммун', 'жкх', 'коммунал', 'интернет', 'свет'],
            'Инвестиции': ['инвест', 'акци', 'облигац', 'фонд', 'вклад'],
        };
        for (const [cat, keywords] of Object.entries(categories)) {
            for (const kw of keywords) {
                if (lower.includes(kw)) {
                    category = cat;
                    break;
                }
            }
            if (category !== 'Прочее') break;
        }
    }

    return {
        text: description.charAt(0).toUpperCase() + description.slice(1),
        amount,
        type,
        category,
        date: Date.now()
    };
}

// ========== ДОБАВИТЬ ==========
function addTransaction(raw) {
    const parsed = parseTransaction(raw);
    if (!parsed) {
        alert('❌ Не распознано. Пример: "Обед 1200"');
        return false;
    }

    parsed.id = DATA.nextTxId++;
    DATA.transactions.push(parsed);
    DATA.xp += 5;

    // Проверка уровня
    if (DATA.xp >= 100) {
        DATA.level += Math.floor(DATA.xp / 100);
        DATA.xp = DATA.xp % 100;
        updateRank();
    }

    saveData();
    renderAll();
    return true;
}

// ========== ОБНОВИТЬ РАНГ ==========
function updateRank() {
    const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Legend'];
    const xpRequired = [0, 200, 500, 1000, 2000, 5000];
    let currentRank = 0;
    for (let i = ranks.length - 1; i >= 0; i--) {
        if (DATA.xp >= xpRequired[i]) {
            currentRank = i;
            break;
        }
    }
    DATA.rank = ranks[currentRank];
}

// ========== УДАЛИТЬ ВСЕ ==========
function clearTransactions() {
    if (confirm('Удалить все транзакции?')) {
        DATA.transactions = [];
        saveData();
        renderAll();
    }
}