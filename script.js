const productsDB = [
    {
        id: 1,
        step: 'cleanser',
        stepName: '1. Очищение',
        brand: 'CeraVe',
        name: 'Увлажняющий очищающий крем-гель',
        price: 1150,
        skinTypes: ['dry', 'normal', 'combo'],
        goals: ['hydration', 'sensitive'],
        prefs: ['fragranceFree'],
        desc: 'Бережно очищает без пены, содержит церамиды и гиалуроновую кислоту.'
    },
    {
        id: 2,
        step: 'cleanser',
        stepName: '1. Очищение',
        brand: 'La Roche-Posay',
        name: 'Очищающий пенящийся гель Effaclar',
        price: 1650,
        skinTypes: ['oily', 'combo'],
        goals: ['acne'],
        prefs: ['lightTexture', 'fragranceFree'],
        desc: 'Глубоко очищает поры, регулирует выработку себума, не пересушивает.'
    },
    {
        id: 3,
        step: 'cleanser',
        stepName: '1. Очищение',
        brand: 'ART&FACT',
        name: 'Мягкая пенка для умывания с пантенолом',
        price: 490,
        skinTypes: ['dry', 'normal', 'combo', 'oily'],
        goals: ['hydration', 'sensitive'],
        prefs: ['fragranceFree', 'crueltyFree', 'lightTexture'],
        desc: 'Бюджетное универсальное средство для ежедневного деликатного умывания.'
    },
    {
        id: 4,
        step: 'cleanser',
        stepName: '1. Очищение',
        brand: 'Bioderma',
        name: 'Очищающий гель Sensibio DS+',
        price: 2100,
        skinTypes: ['dry', 'normal', 'combo', 'oily'],
        goals: ['sensitive', 'hydration'],
        prefs: ['fragranceFree', 'lightTexture'],
        desc: 'Аптечная формула для реактивной кожи, склонной к покраснениям.'
    },
    {
        id: 5,
        step: 'toner',
        stepName: '2. Тонизирование',
        brand: 'Librederm',
        name: 'Гиалуроновый увлажняющий тоник',
        price: 450,
        skinTypes: ['dry', 'normal', 'combo'],
        goals: ['hydration', 'sensitive'],
        prefs: ['lightTexture'],
        desc: 'Мгновенно убирает чувство стянутости после контакта с жесткой водой.'
    },
    {
        id: 6,
        step: 'toner',
        stepName: '2. Тонизирование',
        brand: 'icon skin',
        name: 'Тоник-активатор с салициловой кислотой',
        price: 680,
        skinTypes: ['oily', 'combo'],
        goals: ['acne'],
        prefs: ['crueltyFree', 'lightTexture'],
        desc: 'Мягко отшелушивает, предотвращает появление черных точек и жирного блеска.'
    },
    {
        id: 7,
        step: 'toner',
        stepName: '2. Тонизирование',
        brand: 'Round Lab',
        name: 'Тонер с березовым соком Birch Juice',
        price: 1750,
        skinTypes: ['dry', 'normal', 'combo', 'oily'],
        goals: ['hydration', 'sensitive'],
        prefs: ['fragranceFree', 'crueltyFree', 'lightTexture'],
        desc: 'Корейский бестселлер для глубокого увлажнения и успокоения любой кожи.'
    },
    {
        id: 8,
        step: 'toner',
        stepName: '2. Тонизирование',
        brand: 'Clinique',
        name: 'Отшелушивающий лосьон Clarifying Lotion 2',
        price: 2400,
        skinTypes: ['dry', 'combo', 'normal'],
        goals: ['acne', 'hydration'],
        prefs: ['fragranceFree'],
        desc: 'Выравнивает микрорельеф кожи и усиливает действие последующего крема.'
    },
    {
        id: 9,
        step: 'cream',
        stepName: '3. Увлажнение',
        brand: 'Natura Siberica',
        name: 'Легкий увлажняющий крем-гель Гиалурон',
        price: 420,
        skinTypes: ['normal', 'combo', 'oily'],
        goals: ['hydration'],
        prefs: ['crueltyFree', 'lightTexture'],
        desc: 'Быстро впитывается, не оставляет липкости и жирной пленки.'
    },
    {
        id: 10,
        step: 'cream',
        stepName: '3. Увлажнение',
        brand: 'Avene',
        name: 'Восстанавливающий крем Tolerance Control',
        price: 2250,
        skinTypes: ['dry', 'normal'],
        goals: ['sensitive', 'hydration'],
        prefs: ['fragranceFree'],
        desc: 'Успокаивает кожу за 30 секунд, восстанавливает защитный барьер.'
    },
    {
        id: 11,
        step: 'cream',
        stepName: '3. Увлажнение',
        brand: 'Bioderma',
        name: 'Увлажняющий крем Sebium Sensitive',
        price: 1690,
        skinTypes: ['oily', 'combo'],
        goals: ['acne', 'sensitive'],
        prefs: ['lightTexture', 'fragranceFree'],
        desc: 'Матирует кожу, снимает раздражение и борется с несовершенствами.'
    },
    {
        id: 12,
        step: 'cream',
        stepName: '3. Увлажнение',
        brand: 'The Ordinary',
        name: 'Natural Moisturizing Factors + HA',
        price: 1350,
        skinTypes: ['dry', 'normal', 'combo', 'oily'],
        goals: ['hydration', 'sensitive'],
        prefs: ['fragranceFree', 'crueltyFree'],
        desc: 'Базовый крем с аминокислотами без лишних компонентов и отдушек.'
    },
    {
        id: 13,
        step: 'spf',
        stepName: '4. SPF-защита',
        brand: 'Garnier',
        name: 'Солнцезащитный флюид SPF 50+ Супер УФ',
        price: 750,
        skinTypes: ['oily', 'combo', 'normal'],
        goals: ['hydration', 'acne'],
        prefs: ['lightTexture', 'fragranceFree'],
        desc: 'Ультралегкая текстура, не забивает поры и не выбеливает лицо.'
    },
    {
        id: 14,
        step: 'spf',
        stepName: '4. SPF-защита',
        brand: 'Beauty of Joseon',
        name: 'Солнцезащитный крем с пробиотиками SPF 50+',
        price: 1850,
        skinTypes: ['dry', 'normal', 'combo'],
        goals: ['hydration', 'sensitive'],
        prefs: ['fragranceFree', 'crueltyFree', 'lightTexture'],
        desc: 'Комфортный кремовый санскрин, работающий как дополнительное увлажнение.'
    },
    {
        id: 15,
        step: 'spf',
        stepName: '4. SPF-защита',
        brand: 'Floresan',
        name: 'Крем-барьер солнцезащитный SPF 45',
        price: 290,
        skinTypes: ['dry', 'normal'],
        goals: ['sensitive', 'hydration'],
        prefs: ['crueltyFree'],
        desc: 'Максимально доступная базовая защита от солнца на каждый день.'
    },
    {
        id: 16,
        step: 'spf',
        stepName: '4. SPF-защита',
        brand: 'La Roche-Posay',
        name: 'Невидимый флюид Anthelios UVMune 400 SPF 50+',
        price: 2350,
        skinTypes: ['oily', 'combo', 'normal', 'dry'],
        goals: ['sensitive', 'acne', 'hydration'],
        prefs: ['fragranceFree', 'lightTexture'],
        desc: 'Максимальная степень защиты от всех типов УФ-лучей, устойчив к поту.'
    }
];

let savedItems = JSON.parse(localStorage.getItem('glowup_saved')) || [];
let currentRecommended = [];

const budgetRange = document.getElementById('budgetRange');
const budgetValue = document.getElementById('budgetValue');
const skincareForm = document.getElementById('skincareForm');
const resultsSection = document.getElementById('resultsSection');
const recommendedGrid = document.getElementById('recommendedGrid');
const totalPriceEl = document.getElementById('totalPrice');
const resultsSummary = document.getElementById('resultsSummary');
const catalogGrid = document.getElementById('catalogGrid');
const savedCountEl = document.getElementById('savedCount');

budgetRange.addEventListener('input', (e) => {
    budgetValue.textContent = `${Number(e.target.value).toLocaleString('ru-RU')} ₽`;
});
function createProductCard(product) {
    const prefsMap = {
        fragranceFree: 'Без отдушек',
        crueltyFree: 'Cruelty-Free',
        lightTexture: 'Легкая текстура'
    };

    const tagsHtml = product.prefs
        .map(p => `<span class="tag">${prefsMap[p] || p}</span>`)
        .join('');

    return `
        <div class="product-card">
            <div>
                <div class="product-step">${product.stepName}</div>
                <div class="product-brand">${product.brand}</div>
                <h4 class="product-title">${product.name}</h4>
                <p class="product-desc">${product.desc}</p>
                <div class="product-tags">${tagsHtml}</div>
            </div>
            <div class="product-footer">
                <span class="product-price">${product.price.toLocaleString('ru-RU')} ₽</span>
                <button class="btn btn--outline btn-small" onclick="addToSaved(${product.id})">
                    + В набор
                </button>
            </div>
        </div>
    `;
}

skincareForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const skinType = document.querySelector('input[name="skinType"]:checked').value;
    const goal = document.querySelector('input[name="goal"]:checked').value;
    const maxBudget = Number(budgetRange.value);
    const selectedPrefs = Array.from(document.querySelectorAll('input[name="pref"]:checked'))
        .map(cb => cb.value);

    const steps = ['cleanser', 'toner', 'cream', 'spf'];
    const targetPerItem = maxBudget / 4;

    let selectedRoutine = [];

    steps.forEach(step => {
        let candidates = productsDB.filter(item =>
            item.step === step && item.skinTypes.includes(skinType)
        );

        if (candidates.length === 0) {
            candidates = productsDB.filter(item => item.step === step);
        }

        const scored = candidates.map(item => {
            let score = 0;

            if (item.goals.includes(goal)) score += 30;

            selectedPrefs.forEach(pref => {
                if (item.prefs.includes(pref)) score += 15;
            });

            if (item.price <= targetPerItem * 1.15) {
                score += 25;
            } else {
                score -= (item.price - targetPerItem) / 50;
            }

            return { item, score };
        });

        scored.sort((a, b) => b.score - a.score);
        selectedRoutine.push(scored[0].item);
    });

    let total = selectedRoutine.reduce((sum, item) => sum + item.price, 0);
    if (total > maxBudget) {
        selectedRoutine = selectedRoutine.map(currentItem => {
            const cheaper = productsDB
                .filter(p => p.step === currentItem.step && p.skinTypes.includes(skinType) && p.price < currentItem.price)
                .sort((a, b) => a.price - b.price);

            if (cheaper.length > 0 && total > maxBudget) {
                total = total - currentItem.price + cheaper[0].price;
                return cheaper[0];
            }
            return currentItem;
        });
    }

    currentRecommended = selectedRoutine;
    renderResults(selectedRoutine, skinType, maxBudget);
});

function renderResults(items, skinType, maxBudget) {
    const skinNames = {
        dry: 'сухой кожи',
        oily: 'жирной кожи',
        combo: 'комбинированной кожи',
        normal: 'нормальной кожи'
    };

    const totalSum = items.reduce((acc, item) => acc + item.price, 0);

    resultsSummary.textContent = `Подобрано 4 базовых средства для ${skinNames[skinType]} (ваш лимит: ${maxBudget.toLocaleString('ru-RU')} ₽)`;
    totalPriceEl.textContent = `${totalSum.toLocaleString('ru-RU')} ₽`;

    recommendedGrid.innerHTML = items.map(item => createProductCard(item)).join('');
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

document.getElementById('resetQuizBtn').addEventListener('click', () => {
    skincareForm.reset();
    budgetValue.textContent = '3 500 ₽';
    resultsSection.classList.add('hidden');
});

document.getElementById('saveRoutineBtn').addEventListener('click', () => {
    currentRecommended.forEach(item => {
        if (!savedItems.some(saved => saved.id === item.id)) {
            savedItems.push(item);
        }
    });
    updateSavedStorage();
    alert('Весь персональный набор добавлен в «Мой набор»!');
});

function renderCatalog(category = 'all') {
    const filtered = category === 'all'
        ? productsDB
        : productsDB.filter(item => item.step === category);

    catalogGrid.innerHTML = filtered.map(item => createProductCard(item)).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalog(btn.dataset.category);
    });
});

function addToSaved(id) {
    const product = productsDB.find(p => p.id === id);
    if (!product) return;

    if (!savedItems.some(item => item.id === id)) {
        savedItems.push(product);
        updateSavedStorage();
    } else {
        alert('Это средство уже есть в вашем наборе.');
    }
}

function removeFromSaved(id) {
    savedItems = savedItems.filter(item => item.id !== id);
    updateSavedStorage();
    renderModalList();
}

function updateSavedStorage() {
    localStorage.setItem('glowup_saved', JSON.stringify(savedItems));
    savedCountEl.textContent = savedItems.length;
}

const savedModal = document.getElementById('savedModal');
const savedItemsList = document.getElementById('savedItemsList');
const modalTotalPrice = document.getElementById('modalTotalPrice');

function renderModalList() {
    if (savedItems.length === 0) {
        savedItemsList.innerHTML = '<p>Вы пока не сохранили ни одного средства.</p>';
        modalTotalPrice.textContent = '0 ₽';
        return;
    }

    let sum = 0;
    savedItemsList.innerHTML = savedItems.map(item => {
        sum += item.price;
        return `
            <div class="saved-row">
                <div>
                    <small style="color: var(--accent); font-weight: 600;">${item.stepName}</small>
                    <div><strong>${item.brand}</strong> — ${item.name}</div>
                </div>
                <div>
                    <strong>${item.price.toLocaleString('ru-RU')} ₽</strong>
                    <button class="remove-item-btn" onclick="removeFromSaved(${item.id})">Удалить</button>
                </div>
            </div>
        `;
    }).join('');

    modalTotalPrice.textContent = `${sum.toLocaleString('ru-RU')} ₽`;
}

document.getElementById('openSavedBtn').addEventListener('click', () => {
    renderModalList();
    savedModal.classList.remove('hidden');
});

document.getElementById('closeModalBtn').addEventListener('click', () => {
    savedModal.classList.add('hidden');
});

document.querySelector('.modal__backdrop').addEventListener('click', () => {
    savedModal.classList.add('hidden');
});

document.getElementById('clearSavedBtn').addEventListener('click', () => {
    savedItems = [];
    updateSavedStorage();
    renderModalList();
});

updateSavedStorage();
renderCatalog();
