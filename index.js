// Запуск и остановка стрима с таймером
const startStreamBtn = document.getElementById('startStreamBtn');
const streamStatusText = document.getElementById('streamStatusText');
const streamDot = document.getElementById('streamDot');
let isStreaming = false;
let streamTimer = null;
let seconds = 0;

function formatDuration(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

if (startStreamBtn) {
  startStreamBtn.addEventListener('click', () => {
    isStreaming = !isStreaming;
    if (isStreaming) {
      startStreamBtn.innerHTML = '<span>■</span><span>Остановить стрим</span>';
      streamDot.style.background = '#22c55e';
      streamDot.style.boxShadow = '0 0 8px #22c55e';
      seconds = 0;
      streamStatusText.textContent = 'Трансляция в эфире • 00:00:00';
      streamTimer = setInterval(() => {
        seconds++;
        streamStatusText.textContent = `Трансляция в эфире • ${formatDuration(seconds)}`;
      }, 1000);
    } else {
      clearInterval(streamTimer);
      startStreamBtn.innerHTML = '<span class="live-ring">((•))</span><span>Начать стрим</span>';
      streamDot.style.background = '';
      streamDot.style.boxShadow = '';
      streamStatusText.textContent = 'Трансляция не запущена';
    }
  });
}

// Фильтрация чата по платформам
document.querySelectorAll('.tab-btn[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.chat-msg').forEach(msg => {
      msg.style.display = (filter === 'all' || msg.dataset.plat === filter) ? 'flex' : 'none';
    });
  });
});

// Отправка и очистка сообщений в чате
const chatInput = document.getElementById('chatInput');
const sendMsgBtn = document.getElementById('sendMsgBtn');
const chatMessages = document.getElementById('chatMessages');

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  const now = new Date();
  const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const div = document.createElement('div');
  div.className = 'chat-msg';
  div.dataset.plat = 'twitch';
  div.innerHTML = `
    <div class="msg-left">
      <div class="avatar">V</div>
      <div class="plat-mini" style="background:#eb243e;"><img src="icons/logo-v.svg" alt="" width="11" height="11" /></div>
      <div>
        <div class="msg-author">Вы</div>
        <div class="msg-text">${text}</div>
      </div>
    </div>
    <span class="msg-time">${time}</span>
  `;
  chatMessages.appendChild(div);
  chatInput.value = '';
}

if (sendMsgBtn) sendMsgBtn.addEventListener('click', sendMessage);
if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

const clearChatBtn = document.getElementById('clearChatBtn');
if (clearChatBtn && chatMessages) {
  clearChatBtn.addEventListener('click', () => {
    chatMessages.innerHTML = '';
  });
}

// Тестовые оповещения в историю
const alertHistory = document.getElementById('alertHistory');
function pushAlertHistory(text) {
  if (!alertHistory) return;
  const row = document.createElement('div');
  row.className = 'history-row';
  row.innerHTML = `
    <div class="history-left">
      <span class="plat-mini" style="background:#eb243e;"><img src="icons/logo-v.svg" alt="" width="11" height="11" /></span>
      <span>${text}</span>
    </div>
    <span class="history-time">только что</span>
  `;
  alertHistory.prepend(row);
  if (alertHistory.children.length > 3) {
    alertHistory.lastElementChild.remove();
  }
}

document.querySelectorAll('.alert-tiles .tile-btn').forEach(tile => {
  tile.addEventListener('click', () => {
    pushAlertHistory(tile.dataset.alert || 'Тестовое оповещение');
  });
});

const quickAlertBtn = document.getElementById('quickAlertBtn');
if (quickAlertBtn) {
  quickAlertBtn.addEventListener('click', () => {
    pushAlertHistory('Тест оповещения: Новый подписчик!');
  });
}

// Переключение и добавление сцен
const scenesGrid = document.getElementById('scenesGrid');
if (scenesGrid) {
  scenesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.scene-card');
    if (!card) return;
    document.querySelectorAll('.scene-card').forEach(c => {
      c.classList.remove('active');
      const badge = c.querySelector('.badge-active');
      if (badge) badge.remove();
    });
    card.classList.add('active');
    const badge = document.createElement('span');
    badge.className = 'badge-active';
    badge.textContent = 'Активна';
    card.querySelector('.scene-thumb').appendChild(badge);
  });
}

const addSceneBtn = document.getElementById('addSceneBtn');
if (addSceneBtn && scenesGrid) {
  addSceneBtn.addEventListener('click', () => {
    const name = prompt('Название новой сцены:', 'Новая сцена');
    if (!name || !name.trim()) return;
    const card = document.createElement('div');
    card.className = 'scene-card';
    card.innerHTML = `
      <div class="scene-thumb">
        <img src="icons/logo-v.svg" alt="" width="28" height="28" />
      </div>
      <div class="scene-name">${name.trim()}</div>
    `;
    scenesGrid.insertBefore(card, addSceneBtn);
  });
}
