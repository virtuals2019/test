const setsList = document.getElementById('setsList');
const selectedSetTitle = document.getElementById('selectedSetTitle');
const widgetTitle = document.getElementById('widgetTitle');
const widgetSubtitle = document.getElementById('widgetSubtitle');

if (setsList) {
  setsList.addEventListener('click', (e) => {
    const card = e.target.closest('.set-card');
    if (!card) return;
    document.querySelectorAll('.set-card').forEach(el => el.classList.remove('active'));
    card.classList.add('active');
    selectedSetTitle.textContent = card.dataset.name || 'Основной набор';
    widgetTitle.textContent = card.dataset.title || 'Новый подписчик!';
    widgetSubtitle.textContent = card.dataset.sub || 'Спасибо за подписку!';
  });
}

const createSetBtn = document.getElementById('createSetBtn');
if (createSetBtn && setsList) {
  createSetBtn.addEventListener('click', () => {
    const name = prompt('Введите название нового набора:', 'Новый набор');
    if (!name || !name.trim()) return;
    const cleanName = name.trim();
    const card = document.createElement('div');
    card.className = 'set-card';
    card.dataset.name = cleanName;
    card.dataset.title = cleanName + '!';
    card.dataset.sub = 'Спасибо за активность на стриме!';
    card.innerHTML = `
      <div class="set-card-left">
        <img src="icons/bell-header.svg" alt="" class="set-ico" />
        <div>
          <div class="set-title">${cleanName}</div>
          <div class="set-sub">1 триггер • 1 оповещение</div>
        </div>
      </div>
      <button class="dots-btn">•••</button>
    `;
    setsList.appendChild(card);
    card.click();
  });
}

const renameBtn = document.getElementById('renameBtn');
if (renameBtn) {
  renameBtn.addEventListener('click', () => {
    const activeCard = document.querySelector('.set-card.active');
    if (!activeCard) return;
    const nextName = prompt('Новое название набора:', selectedSetTitle.textContent);
    if (!nextName || !nextName.trim()) return;
    const clean = nextName.trim();
    selectedSetTitle.textContent = clean;
    activeCard.dataset.name = clean;
    activeCard.querySelector('.set-title').textContent = clean;
  });
}

const addTriggerBtn = document.getElementById('addTriggerBtn');
const triggersStack = document.getElementById('triggersStack');
if (addTriggerBtn && triggersStack) {
  addTriggerBtn.addEventListener('click', () => {
    const label = prompt('Название нового триггера:', 'Рейд');
    if (!label || !label.trim()) return;
    const item = document.createElement('div');
    item.className = 'node-item';
    item.innerHTML = `
      <div class="node-info">
        <img src="icons/star.svg" alt="" class="node-glyph" />
        <div>
          <div class="node-name">${label.trim()}</div>
          <div class="node-meta">Все платформы</div>
        </div>
      </div>
      <button class="dots-btn">•••</button>
      <span class="connector-dot right"></span>
    `;
    triggersStack.appendChild(item);
  });
}

const copyUrlBtn = document.getElementById('copyUrlBtn');
const obsUrlInput = document.getElementById('obsUrlInput');
const urlCaption = document.getElementById('urlCaption');

if (copyUrlBtn && obsUrlInput) {
  copyUrlBtn.addEventListener('click', () => {
    obsUrlInput.select();
    navigator.clipboard?.writeText(obsUrlInput.value);
    urlCaption.textContent = 'Ссылка скопирована!';
    urlCaption.style.color = '#22c55e';
    setTimeout(() => {
      urlCaption.textContent = 'Ссылка для OBS';
      urlCaption.style.color = '';
    }, 2000);
  });
}

const createUrlBtn = document.getElementById('createUrlBtn');
if (createUrlBtn && obsUrlInput) {
  createUrlBtn.addEventListener('click', () => {
    const token = Math.random().toString(36).substring(2, 8);
    obsUrlInput.value = `http://127.0.0.1:3210/alerts/${token}`;
  });
}

const testAlertBtn = document.getElementById('testAlertBtn');
const streamAlertWidget = document.getElementById('streamAlertWidget');

if (testAlertBtn && streamAlertWidget) {
  testAlertBtn.addEventListener('click', () => {
    streamAlertWidget.classList.remove('animate-hit');
    void streamAlertWidget.offsetWidth;
    streamAlertWidget.classList.add('animate-hit');
    setTimeout(() => streamAlertWidget.classList.remove('animate-hit'), 600);
  });
}
