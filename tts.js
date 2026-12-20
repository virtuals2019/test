// Обновление заполнения и значений всех красных ползунков
function updateSliderVisual(slider) {
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(90deg, #ff2644 ${pct}%, #2b2933 ${pct}%)`;

  const targetId = slider.dataset.target;
  const targetEl = document.getElementById(targetId);
  if (targetEl) {
    const scale = parseFloat(slider.dataset.scale || '1');
    const unit = slider.dataset.unit || '';
    const formatted = scale < 1 ? (val * scale).toFixed(1) : Math.round(val);
    targetEl.textContent = `${formatted}${unit}`;
  }
}

document.querySelectorAll('.red-slider').forEach(slider => {
  updateSliderVisual(slider);
  slider.addEventListener('input', () => updateSliderVisual(slider));
});

// Подсветка активных карточек платформ
document.querySelectorAll('.plat-tile input[type="checkbox"]').forEach(chk => {
  chk.addEventListener('change', () => {
    const tile = chk.closest('.plat-tile');
    tile.classList.toggle('active-plat', chk.checked);
  });
});

// Добавление и удаление пользователей в чёрном списке
const addBlockedBtn = document.getElementById('addBlockedBtn');
const blockedList = document.getElementById('blockedList');

if (addBlockedBtn && blockedList) {
  addBlockedBtn.addEventListener('click', () => {
    const nick = prompt('Введите никнейм пользователя для блокировки озвучки:', 'Spammer_99');
    if (!nick || !nick.trim()) return;

    const row = document.createElement('div');
    row.className = 'blocked-row';
    row.innerHTML = `
      <div class="user-info">
        <img src="icons/avatar-darkfox.svg" alt="" class="user-ava" />
        <span class="user-nick">${nick.trim()}</span>
      </div>
      <div class="blocked-actions">
        <span class="through-label"><img src="icons/clock-muted.svg" alt="" width="14" height="14" /> Через:</span>
        <select class="dark-select sm">
          <option>1 день</option>
          <option>1 час</option>
          <option>Навсегда</option>
        </select>
        <button class="trash-btn" title="Удалить"><img src="icons/trash.svg" alt="" width="15" height="15" /></button>
      </div>
    `;
    blockedList.appendChild(row);
  });

  blockedList.addEventListener('click', (e) => {
    const trash = e.target.closest('.trash-btn');
    if (trash) {
      trash.closest('.blocked-row').remove();
    }
  });
}

// Сброс настроек к исходным значениям
const resetBtn = document.getElementById('resetSettingsBtn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    document.getElementById('masterTtsToggle').checked = true;
    document.getElementById('excludeInput').value = '!@#$%^&*';

    const defaults = {
      timbreVal: 70,
      speedVal: 10,
      volVal: 80,
      pSpeedVal: 10,
      pVolVal: 80
    };

    document.querySelectorAll('.red-slider').forEach(slider => {
      const def = defaults[slider.dataset.target];
      if (def !== undefined) {
        slider.value = def;
        updateSliderVisual(slider);
      }
    });
  });
}
