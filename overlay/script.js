// Настройки виджета: можно менять ники, лайки, аватарки, картинки элементов и режим рамок
const widgetConfig = {
  // 'single' — одна рамка у карточек, 'double' — двойная рамка у лидера/карточек
  cardFrameMode: 'single',
  // Пути к картинкам из архива (папка assets/)
  assets: {
    crown: 'assets/crown.png',
    medal2: 'assets/medal_silver.png',
    medal3: 'assets/medal_bronze.png',
    heart: 'assets/heart.png',
    defaultAvatar: 'assets/avatar_empty.png',
    rings: {
      1: 'assets/ring_gold.png',
      2: 'assets/ring_silver.png',
      3: 'assets/ring_bronze.png',
      4: 'assets/ring_pink.png',
      5: 'assets/ring_pink.png',
      6: 'assets/ring_purple.png',
      7: 'assets/ring_purple.png',
      8: 'assets/ring_purple.png',
      9: 'assets/ring_purple.png',
      10: 'assets/ring_purple.png'
    }
  },
  users: [
    { rank: 1, username: '@artem_gold', likes: '12.4K', avatar: '', doubleFrame: false },
    { rank: 2, username: '@masha_k', likes: '9.8K', avatar: '', doubleFrame: false },
    { rank: 3, username: '@danil_pro', likes: '8.5K', avatar: '', doubleFrame: false },
    { rank: 4, username: '@vlad_star', likes: '7.1K', avatar: '', doubleFrame: false },
    { rank: 5, username: '@katya_life', likes: '6.5K', avatar: '', doubleFrame: false },
    { rank: 6, username: '@dima_x', likes: '5.8K', avatar: '', doubleFrame: false },
    { rank: 7, username: '@anya_sm', likes: '5.1K', avatar: '', doubleFrame: false },
    { rank: 8, username: '@kirill_b', likes: '4.9K', avatar: '', doubleFrame: false },
    { rank: 9, username: '@olga_v', likes: '4.2K', avatar: '', doubleFrame: false },
    { rank: 10, username: '@zhenya', likes: '3.8K', avatar: '', doubleFrame: false }
  ]
};

function renderRankBadge(rank) {
  if (rank === 1) return `<img src="${widgetConfig.assets.crown}" alt="1 место" />`;
  if (rank === 2) return `<img src="${widgetConfig.assets.medal2}" alt="2 место" />`;
  if (rank === 3) return `<img src="${widgetConfig.assets.medal3}" alt="3 место" />`;
  const numClass = rank <= 5 ? 'rank-num-pink' : 'rank-num-purple';
  return `<span class="${numClass}">${rank}</span>`;
}

function renderWidget() {
  const grid = document.getElementById('topGrid');
  grid.innerHTML = '';

  widgetConfig.users.forEach((user) => {
    const card = document.createElement('div');
    const isDouble = user.doubleFrame || widgetConfig.cardFrameMode === 'double';
    card.className = `liker-card rank-${user.rank} ${isDouble ? 'double-frame' : 'single-frame'}`;

    const avatarSrc = user.avatar || widgetConfig.assets.defaultAvatar;
    const ringSrc = widgetConfig.assets.rings[user.rank] || widgetConfig.assets.rings[6];

    card.innerHTML = `
      <div class="rank-badge">${renderRankBadge(user.rank)}</div>
      <div class="avatar-box">
        <img class="avatar-img" src="${avatarSrc}" alt="${user.username}" />
        <img class="avatar-ring" src="${ringSrc}" alt="Рамка" />
      </div>
      <div class="user-info">
        <div class="likes-row">
          <span class="likes-count">${user.likes}</span>
          <img class="heart-icon" src="${widgetConfig.assets.heart}" alt="Лайки" />
        </div>
        <div class="username">${user.username}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Публичный API для обновления данных из стриминговой программы
window.updateTopLikers = function(newUsers, options = {}) {
  if (Array.isArray(newUsers)) widgetConfig.users = newUsers;
  if (options.cardFrameMode) widgetConfig.cardFrameMode = options.cardFrameMode;
  renderWidget();
};

renderWidget();
