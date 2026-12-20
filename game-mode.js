const actionCards = document.querySelectorAll('.action-card');
const edTitle = document.getElementById('edTitle');
const edDesc = document.getElementById('edDesc');
const edIcon = document.getElementById('edIcon');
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
  document.querySelectorAll('.kb-key').forEach(btn => {
    btn.classList.toggle('active-key', parts.includes(btn.dataset.key));
  });
}

// Выбор карточки действия слева
actionCards.forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('.switch')) return;
    actionCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    edTitle.textContent = card.dataset.title;
    edDesc.textContent = card.dataset.desc;
    edIcon.src = card.dataset.icon;
    edDelay.textContent = card.dataset.delay;
    renderHotkeys(card.dataset.keys);
  });
});

// Вкладки фильтрации
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    actionCards.forEach(card => {
      if (filter === 'popular') {
        card.style.display = card.dataset.popular === 'true' ? 'flex' : 'none';
      } else {
        card.style.display = 'flex';
      }
    });
  });
});

// Поиск действий
document.getElementById('actionSearch').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  actionCards.forEach(card => {
    card.style.display = card.dataset.title.toLowerCase().includes(q) ? 'flex' : 'none';
  });
});

// Клики по экранной клавиатуре
document.querySelectorAll('.kb-key').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active-key');
    const activeKeys = Array.from(document.querySelectorAll('.kb-key.active-key')).map(b => b.dataset.key);
    renderHotkeys(activeKeys.length ? activeKeys.join(' + ') : 'Не задано');
  });
});

document.getElementById('clearKeysBtn').addEventListener('click', () => {
  renderHotkeys('');
});

// Изменение задержки
const delays = ['5 сек.', '15 сек.', '30 сек.', '1 мин.', '3 мин.'];
let delayIdx = 2;

document.getElementById('delayUp').addEventListener('click', () => {
  delayIdx = (delayIdx + 1) % delays.length;
  edDelay.textContent = delays[delayIdx];
});

document.getElementById('delayDown').addEventListener('click', () => {
  delayIdx = (delayIdx - 1 + delays.length) % delays.length;
  edDelay.textContent = delays[delayIdx];
});

// Кнопки Предпросмотр и Сохранить
document.getElementById('previewBtn').addEventListener('click', () => {
  showToast(`Предпросмотр действия «${edTitle.textContent}» запущен`);
});

document.getElementById('saveBtn').addEventListener('click', () => {
  showToast(`Действие «${edTitle.textContent}» успешно сохранено`);
});
