const gameCards = document.querySelectorAll('.game-card');
const edGameIcon = document.getElementById('edGameIcon');
const edGameTitle = document.getElementById('edGameTitle');
const edGameSub = document.getElementById('edGameSub');
const edHotkeys = document.getElementById('edHotkeys');
const edDelay = document.getElementById('edDelay');
const toast = document.getElementById('toastMsg');
let toastTimer = null;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderHotkeys(keysStr) {
  const parts = keysStr.split('+').map(k => k.trim()).filter(Boolean);
  edHotkeys.innerHTML = parts.map(k => `<kbd>${k}</kbd>`).join('<span>+</span>');
}

// Выбор игры из сетки
gameCards.forEach(card => {
  card.addEventListener('click', () => {
    gameCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    const title = card.dataset.title;
    edGameIcon.src = card.dataset.icon;
    edGameTitle.textContent = title;
    edGameSub.textContent = `Готовый режим для игры ${title}`;
    edDelay.textContent = card.dataset.delay;
    renderHotkeys(card.dataset.keys);
  });
});

// Живой поиск игры
document.getElementById('gameSearch').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  gameCards.forEach(card => {
    const match = card.dataset.title.toLowerCase().includes(q) || card.dataset.genre.toLowerCase().includes(q);
    card.style.display = match ? 'flex' : 'none';
  });
});

// Вкладки вверху
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Переключение 4 плиток действий
const msgCaption = document.getElementById('msgCaption');
const effectMsgInput = document.getElementById('effectMsgInput');

document.querySelectorAll('.act-tile').forEach(tile => {
  tile.addEventListener('click', () => {
    document.querySelectorAll('.act-tile').forEach(t => t.classList.remove('active'));
    tile.classList.add('active');
    msgCaption.textContent = tile.dataset.label;
    effectMsgInput.value = tile.dataset.placeholder;
  });
});

// Изменение задержки
const delays = ['1 сек.', '2 сек.', '3 сек.', '5 сек.', '10 сек.'];
let delayIdx = 2;

document.getElementById('delayUp').addEventListener('click', () => {
  delayIdx = (delayIdx + 1) % delays.length;
  edDelay.textContent = delays[delayIdx];
});

document.getElementById('delayDown').addEventListener('click', () => {
  delayIdx = (delayIdx - 1 + delays.length) % delays.length;
  edDelay.textContent = delays[delayIdx];
});

// Очистка клавиши
document.getElementById('clearKeysBtn').addEventListener('click', () => {
  renderHotkeys('Не задано');
});

// Пагинация 1 / 2
let page = 1;
const pageText = document.getElementById('pageText');
document.getElementById('prevPage').addEventListener('click', () => {
  page = page === 1 ? 2 : 1;
  pageText.textContent = `${page} / 2`;
});
document.getElementById('nextPage').addEventListener('click', () => {
  page = page === 1 ? 2 : 1;
  pageText.textContent = `${page} / 2`;
});

// Кнопки Предпросмотр, Сбросить и Сохранить
document.getElementById('previewBtn').addEventListener('click', () => {
  showToast(`Предпросмотр для «${edGameTitle.textContent}» запущен`);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  edDelay.textContent = '3 сек.';
  renderHotkeys('Ctrl + M');
  effectMsgInput.value = 'Режим активирован! 🎮';
  showToast('Настройки режима сброшены');
});

document.getElementById('saveBtn').addEventListener('click', () => {
  showToast(`Режим для «${edGameTitle.textContent}» сохранён`);
});
