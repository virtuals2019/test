// Переключение вкладок категорий виджетов
const filterTabs = document.querySelectorAll('.filter-tab');
const cards = document.querySelectorAll('.w-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.dataset.cat;
    cards.forEach(card => {
      if (category === 'all' || card.dataset.cat === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Живой поиск по названию виджета
const searchInput = document.getElementById('widgetSearch');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    cards.forEach(card => {
      const title = card.dataset.title.toLowerCase();
      card.style.display = title.includes(query) ? 'flex' : 'none';
    });
  });
}

// Уведомление при нажатии «Добавить +»
const toast = document.getElementById('toastMsg');
let toastTimer = null;

document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.widget || 'Виджет';
    toast.textContent = `Виджет «${name}» добавлен в сцену`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  });
});

// Живой отсчёт часов стрима (старт с 03:25:17)
const clockEl = document.getElementById('streamClock');
if (clockEl) {
  let totalSec = 3 * 3600 + 25 * 60 + 17;
  setInterval(() => {
    totalSec++;
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s}`;
  }, 1000);
}
