// Анимация кнопки «Обновить»
const refreshBtn = document.getElementById('refreshBtn');
const refreshIcon = document.getElementById('refreshIcon');

if (refreshBtn && refreshIcon) {
  refreshBtn.addEventListener('click', () => {
    refreshIcon.classList.remove('spinning');
    void refreshIcon.offsetWidth;
    refreshIcon.classList.add('spinning');
  });
}

// Переключение статуса аккаунта (Подключён <-> Отключён) с обновлением счётчиков
const connectedEl = document.getElementById('connectedAccounts');
const disconnectedEl = document.getElementById('disconnectedAccounts');
const totalEl = document.getElementById('totalAccounts');

document.addEventListener('click', (e) => {
  const badge = e.target.closest('.status-badge');
  if (!badge) return;

  let connected = parseInt(connectedEl.textContent, 10);
  let disconnected = parseInt(disconnectedEl.textContent, 10);

  if (badge.classList.contains('online')) {
    badge.classList.remove('online');
    badge.classList.add('offline');
    badge.innerHTML = '<span class="st-dot"></span> Отключён';
    connectedEl.textContent = connected - 1;
    disconnectedEl.textContent = disconnected + 1;
  } else {
    badge.classList.remove('offline');
    badge.classList.add('online');
    badge.innerHTML = '<span class="st-dot"></span> Подключён';
    connectedEl.textContent = connected + 1;
    disconnectedEl.textContent = disconnected - 1;
  }
});

// Подключение нового аккаунта через кнопку «Подключить»
document.querySelectorAll('.btn-connect').forEach(btn => {
  btn.addEventListener('click', () => {
    const platform = btn.dataset.platform;
    const card = btn.closest('.plat-card');
    const list = card.querySelector('.accounts-list');
    const countSpan = card.querySelector('.acc-cnt');
    const currentCount = parseInt(countSpan.textContent, 10);

    if (currentCount >= 10) {
      alert(`Достигнут лимит аккаунтов (10 / 10) для ${platform}`);
      return;
    }

    const nick = prompt(`Введите никнейм аккаунта ${platform}:`, `${platform}_User_${currentCount + 1}`);
    if (!nick || !nick.trim()) return;

    const row = document.createElement('div');
    row.className = 'acc-row';
    row.innerHTML = `
      <div class="acc-left">
        <div class="acc-avatar-box" style="background:#221830;">
          <img src="icons/avatar-user.svg" alt="" width="16" height="16" />
        </div>
        <span class="acc-name">${nick.trim()}</span>
      </div>
      <div class="acc-right">
        <span class="status-badge online"><span class="st-dot"></span> Подключён</span>
        <button class="more-btn">•••</button>
      </div>
    `;
    list.appendChild(row);

    countSpan.textContent = currentCount + 1;
    totalEl.textContent = parseInt(totalEl.textContent, 10) + 1;
    connectedEl.textContent = parseInt(connectedEl.textContent, 10) + 1;
  });
});
