const stageText = document.getElementById('stageText');
const alertTextInput = document.getElementById('alertTextInput');
const alertWidgetBox = document.getElementById('alertWidgetBox');
const toast = document.getElementById('toastMsg');
let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// Обновление текста оповещения на сцене в реальном времени
function updateStageText(fullText) {
  const words = fullText.trim().split(' ');
  if (words.length <= 1) {
    stageText.innerHTML = `<span class="t-red">${fullText}</span>`;
    return;
  }
  const last = words.pop();
  stageText.innerHTML = `<span class="t-white">${words.join(' ')}</span> <span class="t-red">${last}</span>`;
}

alertTextInput.addEventListener('input', (e) => {
  updateStageText(e.target.value);
});

// Выбор шаблона слева
document.querySelectorAll('.tpl-tile').forEach(tile => {
  tile.addEventListener('click', () => {
    document.querySelectorAll('.tpl-tile').forEach(t => t.classList.remove('active'));
    tile.classList.add('active');
    const combined = `${tile.dataset.main} ${tile.dataset.accent}`;
    alertTextInput.value = combined;
    stageText.innerHTML = `<span class="t-white">${tile.dataset.main}</span> <span class="t-red">${tile.dataset.accent}</span>`;
  });
});

// Переключение верхних вкладок редактора
document.querySelectorAll('.ed-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ed-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Шрифт и размер текста
document.getElementById('fontSelect').addEventListener('change', (e) => {
  stageText.style.fontFamily = e.target.value;
});

document.getElementById('sizeSelect').addEventListener('change', (e) => {
  stageText.style.fontSize = e.target.value;
});

// Цвета текста и акцента
document.getElementById('textColorPicker').addEventListener('input', (e) => {
  const w = stageText.querySelector('.t-white');
  if (w) w.style.color = e.target.value;
});

document.getElementById('accentColorPicker').addEventListener('input', (e) => {
  const r = stageText.querySelector('.t-red');
  if (r) r.style.color = e.target.value;
});

// Прозрачность элемента
const opacitySlider = document.getElementById('opacitySlider');
const opacityVal = document.getElementById('opacityVal');
opacitySlider.addEventListener('input', () => {
  const val = opacitySlider.value;
  opacityVal.textContent = `${val}%`;
  alertWidgetBox.style.opacity = val / 100;
});

// Анимация воспроизведения таймлайна
const tlPlay = document.getElementById('tlPlay');
const playhead = document.getElementById('playhead');
const tlTime = document.getElementById('tlTime');
let playing = false;
let playTimer = null;
let progress = 0;

tlPlay.addEventListener('click', () => {
  playing = !playing;
  tlPlay.textContent = playing ? '⏸' : '▶';
  if (playing) {
    playTimer = setInterval(() => {
      progress += 2;
      if (progress > 100) progress = 0;
      playhead.style.left = `${progress}%`;
      const sec = Math.floor((progress / 100) * 5);
      tlTime.textContent = `00:0${sec} / 00:05`;
    }, 100);
  } else {
    clearInterval(playTimer);
  }
});

// Кнопки Сохранить и Применить
document.getElementById('saveBtn').addEventListener('click', () => showToast('Шаблон оповещения сохранён'));
document.getElementById('applyBtn').addEventListener('click', () => showToast('Оповещение применено к эфиру!'));
