/* ============ 弘叶题石 — 单页文章应用 ============ */

// ============ 数据存储 ============
const STORAGE_KEY = 'hongye_community_v1';
const THEME_KEY = 'hongye_theme_v1';
const PROFILE_KEY = 'hongye_profile_v1';

const AVATAR_COLORS = [
  'linear-gradient(135deg, #c0392b, #e67e22)',
  'linear-gradient(135deg, #16a085, #27ae60)',
  'linear-gradient(135deg, #2980b9, #3498db)',
  'linear-gradient(135deg, #8e44ad, #9b59b6)',
  'linear-gradient(135deg, #d35400, #f39c12)',
  'linear-gradient(135deg, #2c3e50, #34495e)',
  'linear-gradient(135deg, #c0392b, #8e44ad)',
  'linear-gradient(135deg, #16a085, #2980b9)',
];

const COVER_IMAGES = [
  'https://picsum.photos/seed/hongye1/800/440',
  'https://picsum.photos/seed/hongye2/800/440',
  'https://picsum.photos/seed/hongye3/800/440',
  'https://picsum.photos/seed/hongye4/800/440',
  'https://picsum.photos/seed/hongye5/800/440',
  'https://picsum.photos/seed/hongye6/800/440',
];

// ============ 初始示例数据 ============
const DEFAULT_ARTICLES = [
  {
    id: 'a1',
    title: '在山间小住三日',
    topic: '随笔',
    cover: 'https://picsum.photos/seed/hongye1/800/440',
    content: `清晨,推开木窗,雾气还没散尽。

山里的时间,流得比城里慢。一杯清茶,一本旧书,就是整个上午。

午后沿着溪边走,听水声、看远山,什么都不想,却又什么都在心里。

三日太短,却足以让人重新学会呼吸。`,
    author: '林深',
    authorColor: 0,
    time: Date.now() - 1000 * 60 * 60 * 24 * 2,
    likes: 24,
    liked: false,
    views: 187,
    comments: [
      { id: 'c1', author: '云水', content: '好美的文字,仿佛身临其境。', time: Date.now() - 1000 * 60 * 60 },
      { id: 'c2', author: '夜归人', content: '同感,山里真的是疗愈之地。', time: Date.now() - 1000 * 60 * 30 },
    ],
  },
  {
    id: 'a2',
    title: '我理解了「延迟满足」的真正含义',
    topic: '观点',
    cover: 'https://picsum.photos/seed/hongye2/800/440',
    content: `过去几年,我一直以为「延迟满足」就是「忍耐」。

忍住刷短视频,去读书;忍住买买买,去存钱。但结果往往是,**忍到一定程度,就彻底放飞自我**。

直到今年我才明白:**真正的延迟满足,不是忍住不去做想做的事,而是让自己真心想做那些「该做的事」。**

当你爱上跑步,就不会再纠结要不要去吃炸鸡;当你在阅读中找到乐趣,就会忘了手机的存在。

延迟满足的本质,是**价值观的重塑**,是**热爱的迁移**,而不是**对欲望的压榨**。`,
    author: '云水',
    authorColor: 1,
    time: Date.now() - 1000 * 60 * 60 * 8,
    likes: 56,
    liked: false,
    views: 423,
    comments: [
      { id: 'c3', author: '林深', content: '深以为然,这才是关键。', time: Date.now() - 1000 * 60 * 60 * 2 },
    ],
  },
  {
    id: 'a3',
    title: '一碗深夜的番茄鸡蛋面',
    topic: '美食',
    cover: 'https://picsum.photos/seed/hongye3/800/440',
    content: `加班到深夜,肚子咕咕叫。走进厨房,翻一翻,只剩两个番茄和三颗鸡蛋。

番茄切块、鸡蛋打散、热油爆香,加点水煮开。下点挂面,撒一把葱花。

端上桌,热气腾腾。一口下去,**整个人都被熨平了**。

原来最简单的食物,反而最有力量。`,
    author: '夜归人',
    authorColor: 2,
    time: Date.now() - 1000 * 60 * 60 * 26,
    likes: 38,
    liked: false,
    views: 256,
    comments: [],
  },
  {
    id: 'a4',
    title: '用 Vue3 Composition API 重构组件',
    topic: '技术',
    cover: 'https://picsum.photos/seed/hongye4/800/440',
    content: `从 Options API 转到 Composition API,最大的感受是:**逻辑复用变得前所未有的清晰**。

\`\`\`javascript
// 之前要 mixins,要 computed,逻辑散落各处
// 现在一个 useXxx 函数就能搞定
\`\`\`

推荐三个实战技巧:

1. **按业务拆分文件** —— 把 \`useTable\`、\`useForm\` 拆开,而不是全堆在 setup 里
2. **合理使用 ref vs reactive** —— 简单值用 ref,对象用 reactive
3. **善用 computed** —— 派生状态不要写在 watch 里

代码真的可以写得既简洁又优雅。`,
    author: '前端小王',
    authorColor: 3,
    time: Date.now() - 1000 * 60 * 60 * 50,
    likes: 92,
    liked: false,
    views: 678,
    comments: [
      { id: 'c4', author: '云水', content: '分享得很到位,已收藏!', time: Date.now() - 1000 * 60 * 60 * 12 },
      { id: 'c5', author: '代码狂人', content: '同意!composables 是真的香。', time: Date.now() - 1000 * 60 * 60 * 8 },
    ],
  },
  {
    id: 'a5',
    title: '京都四日漫游',
    topic: '旅行',
    cover: 'https://picsum.photos/seed/hongye5/800/440',
    content: `京都的美,要慢慢走。

# 清水寺

清晨 6 点,游客未至。石板路上只有我和一位僧人。

# 岚山竹林

风穿过竹叶的声音,像轻柔的雨。

# 鸭川河畔

当地人在河边野餐、聊天、遛狗。这就是日常的诗意。

京都教我一件事:**老的东西,不一定要旧。**`,
    author: '林深',
    authorColor: 0,
    time: Date.now() - 1000 * 60 * 60 * 100,
    likes: 147,
    liked: false,
    views: 1234,
    comments: [
      { id: 'c6', author: '爱旅行的猫', content: '收藏了!今年秋天就去。', time: Date.now() - 1000 * 60 * 60 * 20 },
    ],
  },
];

// ============ 状态 ============
let state = {
  articles: [],
  currentTab: 'latest',
  currentTopic: null,
  searchQuery: '',
  editingArticle: null,
};

// ============ 工具函数 ============
const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

function uid() { return 'id_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36); }

function formatTime(ts) {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return '刚刚';
  if (min < 60) return `${min} 分钟前`;
  if (hr < 24) return `${hr} 小时前`;
  if (day < 7) return `${day} 天前`;
  const d = new Date(ts);
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

function formatDate(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 简易 Markdown 渲染(标题、粗体、斜体、代码、引用、段落)
function renderMarkdown(text) {
  const safe = escapeHtml(text);
  return safe
    .split(/\n{2,}/)
    .map(block => {
      if (/^###\s/.test(block)) return `<h3>${block.replace(/^###\s/, '')}</h3>`;
      if (/^##\s/.test(block)) return `<h2>${block.replace(/^##\s/, '')}</h2>`;
      if (/^#\s/.test(block)) return `<h2>${block.replace(/^#\s/, '')}</h2>`;
      if (/^>\s/.test(block)) return `<blockquote>${block.replace(/^>\s/, '')}</blockquote>`;
      let html = block.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
      html = html.replace(/\n/g, '<br>');
      return `<p>${html}</p>`;
    })
    .join('');
}

function getExcerpt(text, len = 140) {
  const flat = text.replace(/\n+/g, ' ').replace(/[#*`>]/g, '');
  return flat.length > len ? flat.slice(0, len) + '…' : flat;
}

function showToast(msg, type = '') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  $('#toastContainer').appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function getProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}; } catch { return {}; }
}
function setProfile(p) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}

function getTheme() { return localStorage.getItem(THEME_KEY) || 'light'; }
function setTheme(t) { localStorage.setItem(THEME_KEY, t); document.documentElement.dataset.theme = t; }

// ============ 数据持久化 ============
function saveArticles() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.articles)); }
function loadArticles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state.articles = JSON.parse(raw);
    } else {
      state.articles = DEFAULT_ARTICLES;
      saveArticles();
    }
  } catch {
    state.articles = DEFAULT_ARTICLES;
  }
}

// ============ 渲染 ============
function renderAll() {
  renderProfile();
  renderTopics();
  renderAuthors();
  renderTabs();
  renderArticleList();
  renderStats();
  renderFeatured();
  renderArchive();
}

function renderProfile() {
  const profile = getProfile();
  $('#myName').textContent = profile.name || '访客用户';
  $('#myAvatar').textContent = (profile.name || '我').slice(0, 1);
  const authorName = profile.name || '我';
  const myArticles = state.articles.filter(a => a.author === authorName);
  const myLikes = myArticles.reduce((sum, a) => sum + a.likes, 0);
  $('#myArticles').textContent = myArticles.length;
  $('#myLikes').textContent = myLikes;
}

function renderTopics() {
  const topicCount = {};
  state.articles.forEach(a => { topicCount[a.topic] = (topicCount[a.topic] || 0) + 1; });
  const topics = Object.entries(topicCount).sort((a, b) => b[1] - a[1]);
  const allTopics = ['全部', ...new Set(state.articles.map(a => a.topic))];
  const list = allTopics.map(topic => {
    const count = topic === '全部' ? state.articles.length : (topicCount[topic] || 0);
    const isActive = state.currentTopic === topic || (!state.currentTopic && topic === '全部');
    const emoji = { 全部: '🏠', 随笔: '✒️', 技术: '💻', 生活: '🌿', 旅行: '✈️', 美食: '🍜', 读书: '📚', 影评: '🎬', 观点: '💡' }[topic] || '🏷️';
    return `<div class="topic-item ${isActive ? 'active' : ''}" data-topic="${escapeHtml(topic)}">
      <span class="topic-name">${emoji} ${escapeHtml(topic)}</span>
      <span class="topic-count">${count}</span>
    </div>`;
  }).join('');
  $('#topicList').innerHTML = list;

  $$('#topicList .topic-item').forEach(el => {
    el.addEventListener('click', () => {
      const topic = el.dataset.topic;
      state.currentTopic = topic === '全部' ? null : topic;
      renderTopics();
      renderArticleList();
    });
  });
}

function renderAuthors() {
  const map = new Map();
  state.articles.forEach(a => {
    if (!map.has(a.author)) {
      map.set(a.author, { name: a.author, color: a.authorColor, count: 0, likes: 0 });
    }
    const item = map.get(a.author);
    item.count++;
    item.likes += a.likes;
  });
  const list = [...map.values()].sort((a, b) => b.likes - a.likes).slice(0, 5);
  $('#authorList').innerHTML = list.map(a =>
    `<div class="author-item" data-author="${escapeHtml(a.name)}">
      <div class="author-avatar" style="background:${AVATAR_COLORS[a.color % AVATAR_COLORS.length]}">${escapeHtml(a.name).slice(0, 1)}</div>
      <div class="author-name">${escapeHtml(a.name)}</div>
      <span class="topic-count">${a.likes} ❤</span>
    </div>`
  ).join('') || '<div style="color:var(--text-muted);font-size:13px;padding:10px;">暂无作者</div>';

  $$('#authorList .author-item').forEach(el => {
    el.addEventListener('click', () => {
      const author = el.dataset.author;
      const a = state.articles.find(x => x.author === author);
      if (a) openArticleDetail(a.id);
    });
  });
}

function renderTabs() {
  $$('#tabs .tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === state.currentTab);
  });
}

function getFilteredArticles() {
  let list = [...state.articles];
  if (state.currentTopic) list = list.filter(a => a.topic === state.currentTopic);
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.topic.toLowerCase().includes(q)
    );
  }
  switch (state.currentTab) {
    case 'hot': list.sort((a, b) => b.likes - a.likes); break;
    case 'following': list.sort((a, b) => b.time - a.time); break;
    default: list.sort((a, b) => b.time - a.time);
  }
  return list;
}

function renderArticleList() {
  const list = getFilteredArticles();
  const container = $('#articleList');
  const empty = $('#emptyState');
  if (list.length === 0) {
    container.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  container.innerHTML = list.map(articleCardHTML).join('');
  bindArticleEvents();
}

function articleCardHTML(a) {
  return `<article class="article-card" data-id="${a.id}">
    <img class="article-cover" src="${escapeHtml(a.cover || '')}" alt="" loading="lazy" onerror="this.style.display='none'">
    <div class="article-meta-top">
      <div class="article-author-avatar" style="background:${AVATAR_COLORS[a.authorColor % AVATAR_COLORS.length]}">${escapeHtml(a.author).slice(0, 1)}</div>
      <span class="article-author-name">${escapeHtml(a.author)}</span>
      <span>·</span>
      <span class="article-tag">${escapeHtml(a.topic)}</span>
      <span>·</span>
      <span>${formatTime(a.time)}</span>
    </div>
    <h2 class="article-title">${escapeHtml(a.title)}</h2>
    <p class="article-excerpt">${escapeHtml(getExcerpt(a.content))}</p>
    <div class="article-footer">
      <div class="article-stats">
        <span class="article-stat">👁 ${a.views}</span>
        <span class="article-stat">❤ ${a.likes}</span>
        <span class="article-stat">💬 ${a.comments.length}</span>
      </div>
      <div class="article-actions">
        <button class="article-action-btn ${a.liked ? 'liked' : ''}" data-action="like" data-id="${a.id}">
          ${a.liked ? '❤ 已赞' : '🤍 点赞'}
        </button>
        ${a.author === (getProfile().name || '我') ? `
          <button class="article-action-btn" data-action="edit" data-id="${a.id}">✏️ 编辑</button>
          <button class="article-action-btn danger" data-action="delete" data-id="${a.id}">🗑️ 删除</button>
        ` : ''}
      </div>
    </div>
  </article>`;
}

function bindArticleEvents() {
  $$('#articleList .article-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('[data-action]')) return;
      openArticleDetail(card.dataset.id);
    });
  });
  $$('#articleList [data-action="like"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleLike(btn.dataset.id);
    });
  });
  $$('#articleList [data-action="edit"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openWriteModal(btn.dataset.id);
    });
  });
  $$('#articleList [data-action="delete"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      confirmDelete(btn.dataset.id);
    });
  });
}

function renderStats() {
  const authors = new Set(state.articles.map(a => a.author)).size;
  const comments = state.articles.reduce((s, a) => s + a.comments.length, 0);
  const views = state.articles.reduce((s, a) => s + a.views, 0);
  $('#statArticles').textContent = state.articles.length;
  $('#statAuthors').textContent = authors;
  $('#statComments').textContent = comments;
  $('#statViews').textContent = views >= 1000 ? (views / 1000).toFixed(1) + 'k' : views;
}

function renderFeatured() {
  const top = [...state.articles].sort((a, b) => b.likes - a.likes).slice(0, 5);
  $('#featuredList').innerHTML = top.map(a => `
    <div class="featured-item" data-id="${a.id}">
      <div class="featured-title">${escapeHtml(a.title)}</div>
      <div class="featured-meta">${escapeHtml(a.author)} · ❤ ${a.likes} · 👁 ${a.views}</div>
    </div>
  `).join('') || '<div style="color:var(--text-muted);font-size:13px;">暂无推荐</div>';
  $$('#featuredList .featured-item').forEach(el => {
    el.addEventListener('click', () => openArticleDetail(el.dataset.id));
  });
}

function renderArchive() {
  const map = new Map();
  state.articles.forEach(a => {
    const key = formatDate(a.time);
    map.set(key, (map.get(key) || 0) + 1);
  });
  const list = [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  $('#archiveList').innerHTML = list.map(([date, count]) =>
    `<div class="archive-item">
      <span>📅 ${escapeHtml(date)}</span>
      <span class="archive-count">${count} 篇</span>
    </div>`
  ).join('') || '<div style="color:var(--text-muted);font-size:13px;">暂无归档</div>';
}

// ============ 操作 ============
function toggleLike(id) {
  const a = state.articles.find(x => x.id === id);
  if (!a) return;
  a.liked = !a.liked;
  a.likes += a.liked ? 1 : -1;
  saveArticles();
  renderArticleList();
  renderAuthors();
  renderFeatured();
  renderStats();
  showToast(a.liked ? '已点赞 ❤' : '已取消点赞', 'success');
}

function confirmDelete(id) {
  showConfirm('删除文章', '删除后无法恢复,确定要删除这篇文章吗?', () => {
    state.articles = state.articles.filter(a => a.id !== id);
    saveArticles();
    renderAll();
    showToast('文章已删除', 'success');
  });
}

function openWriteModal(articleId = null) {
  state.editingArticle = articleId;
  const isEdit = !!articleId;
  const modal = $('#writeModal');
  const titleEl = modal.querySelector('.modal-header h2');
  titleEl.textContent = isEdit ? '✏️ 编辑文章' : '✍️ 撰写新文章';

  const article = isEdit ? state.articles.find(a => a.id === articleId) : null;
  if (article) {
    $('#articleTitle').value = article.title;
    $('#articleTopic').value = article.topic;
    $('#articleCover').value = article.cover || '';
    $('#articleContent').value = article.content;
    $('#saveAsDraft').checked = false;
  } else {
    $('#articleTitle').value = '';
    $('#articleTopic').value = '随笔';
    $('#articleCover').value = '';
    $('#articleContent').value = '';
    $('#saveAsDraft').checked = false;
  }
  updateWordCount();
  modal.hidden = false;
  setTimeout(() => $('#articleTitle').focus(), 100);
}

function closeWriteModal() {
  $('#writeModal').hidden = true;
  state.editingArticle = null;
}

function publishArticle() {
  const title = $('#articleTitle').value.trim();
  const topic = $('#articleTopic').value;
  const cover = $('#articleCover').value.trim();
  const content = $('#articleContent').value.trim();
  if (!title) return showToast('标题不能为空', 'warning');
  if (!content) return showToast('内容不能为空', 'warning');

  const profile = getProfile();
  const author = profile.name || '我';

  if (state.editingArticle) {
    const a = state.articles.find(x => x.id === state.editingArticle);
    if (a) {
      a.title = title;
      a.topic = topic;
      a.cover = cover;
      a.content = content;
    }
  } else {
    state.articles.unshift({
      id: uid(),
      title, topic, cover, content,
      author,
      authorColor: profile.colorIdx ?? Math.floor(Math.random() * AVATAR_COLORS.length),
      time: Date.now(),
      likes: 0, liked: false, views: 0,
      comments: [],
    });
  }
  saveArticles();
  closeWriteModal();
  renderAll();
  showToast(state.editingArticle ? '文章已更新' : '文章发布成功 🎉', 'success');
}

function previewArticle() {
  const title = $('#articleTitle').value.trim();
  const topic = $('#articleTopic').value;
  const cover = $('#articleCover').value.trim();
  const content = $('#articleContent').value.trim();
  const profile = getProfile();
  $('#previewContent').innerHTML = `
    ${cover ? `<img class="detail-banner" src="${escapeHtml(cover)}" onerror="this.style.display='none'">` : ''}
    <div class="detail-meta">
      <div class="article-author-avatar" style="background:${AVATAR_COLORS[(profile.colorIdx || 0) % AVATAR_COLORS.length]}">${escapeHtml(profile.name || '我').slice(0, 1)}</div>
      <span>${escapeHtml(profile.name || '我')}</span>
      <span>·</span>
      <span class="article-tag">${escapeHtml(topic)}</span>
      <span>·</span>
      <span>预览</span>
    </div>
    <h1 class="detail-title">${escapeHtml(title || '无标题')}</h1>
    <div class="detail-content">${renderMarkdown(content || '*暂无内容*')}</div>
  `;
  $('#previewModal').hidden = false;
}

function updateWordCount() {
  const content = $('#articleContent').value;
  const len = content.length;
  const readMin = Math.max(1, Math.ceil(len / 300));
  $('#wordCount').textContent = len;
  $('#readTime').textContent = readMin;
}

function openArticleDetail(id) {
  const a = state.articles.find(x => x.id === id);
  if (!a) return;
  a.views = (a.views || 0) + 1;
  saveArticles();
  renderStats();

  const profile = getProfile();
  const isAuthor = a.author === (profile.name || '我');
  $('#detailTitle').textContent = a.title;
  $('#articleDetail').innerHTML = `
    ${a.cover ? `<img class="detail-banner" src="${escapeHtml(a.cover)}" onerror="this.style.display='none'">` : ''}
    <div class="detail-meta">
      <div class="article-author-avatar" style="background:${AVATAR_COLORS[a.authorColor % AVATAR_COLORS.length]}">${escapeHtml(a.author).slice(0, 1)}</div>
      <span><strong>${escapeHtml(a.author)}</strong></span>
      <span>·</span>
      <span class="article-tag">${escapeHtml(a.topic)}</span>
      <span>·</span>
      <span>${formatTime(a.time)}</span>
      <span>·</span>
      <span>👁 ${a.views}</span>
    </div>
    <h1 class="detail-title">${escapeHtml(a.title)}</h1>
    <div class="detail-content">${renderMarkdown(a.content)}</div>
    <div class="detail-actions">
      <div class="detail-action ${a.liked ? 'liked' : ''}" id="detailLikeBtn" data-id="${a.id}">
        ❤ ${a.liked ? '已点赞' : '点赞'} (${a.likes})
      </div>
      <div class="detail-action">💬 评论 (${a.comments.length})</div>
      ${isAuthor ? `<div class="detail-action" id="detailEditBtn" data-id="${a.id}">✏️ 编辑</div>` : ''}
    </div>
    <div class="comments-section">
      <h3 class="comments-title">💬 评论 (${a.comments.length})</h3>
      <div class="comment-input-row">
        <textarea id="newCommentText" placeholder="写下你的想法..."></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-bottom:20px;">
        <button class="btn-primary" id="submitCommentBtn" data-id="${a.id}">发布评论</button>
      </div>
      <div class="comment-list">
        ${a.comments.length === 0 ? '<p style="color:var(--text-muted);text-align:center;padding:30px;">还没有人评论,来抢沙发吧</p>' : a.comments.map(c => `
          <div class="comment-item" data-cid="${c.id}">
            <div class="comment-meta">
              <span class="comment-author">${escapeHtml(c.author)}</span>
              <span class="comment-time">${formatTime(c.time)}</span>
            </div>
            <div class="comment-content">${escapeHtml(c.content)}</div>
            <div class="comment-actions">
              <span class="comment-action" data-action="delete-comment" data-aid="${a.id}" data-cid="${c.id}">🗑️ 删除</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  $('#articleModal').hidden = false;

  $('#detailLikeBtn').addEventListener('click', () => {
    toggleLike(a.id);
    openArticleDetail(a.id);
  });
  const editBtn = $('#detailEditBtn');
  if (editBtn) editBtn.addEventListener('click', () => {
    $('#articleModal').hidden = true;
    openWriteModal(a.id);
  });
  $('#submitCommentBtn').addEventListener('click', () => {
    const text = $('#newCommentText').value.trim();
    if (!text) return showToast('评论内容不能为空', 'warning');
    const profile = getProfile();
    a.comments.push({
      id: uid(),
      author: profile.name || '我',
      content: text,
      time: Date.now(),
    });
    saveArticles();
    showToast('评论已发布', 'success');
    openArticleDetail(a.id);
    renderStats();
    renderAll();
  });
  $$('[data-action="delete-comment"]').forEach(btn => {
    btn.addEventListener('click', () => {
      a.comments = a.comments.filter(c => c.id !== btn.dataset.cid);
      saveArticles();
      openArticleDetail(a.id);
      renderStats();
      showToast('评论已删除', 'success');
    });
  });
}

// ============ 确认对话框 ============
let confirmCallback = null;
function showConfirm(title, message, cb) {
  $('#confirmTitle').textContent = title;
  $('#confirmMessage').textContent = message;
  confirmCallback = cb;
  $('#confirmModal').hidden = false;
}

// ============ 个人资料 ============
function openProfileModal() {
  const profile = getProfile();
  $('#profileName').value = profile.name || '';
  $('#profileBio').value = profile.bio || '';
  $('#avatarColorPicker').innerHTML = AVATAR_COLORS.map((c, i) =>
    `<div class="color-swatch ${(profile.colorIdx === i) ? 'active' : ''}" data-color="${i}" style="background:${c}"></div>`
  ).join('');
  $$('#avatarColorPicker .color-swatch').forEach(el => {
    el.addEventListener('click', () => {
      $$('#avatarColorPicker .color-swatch').forEach(e => e.classList.remove('active'));
      el.classList.add('active');
    });
  });
  $('#profileModal').hidden = false;
}

function saveProfile() {
  const name = $('#profileName').value.trim() || '访客用户';
  const bio = $('#profileBio').value.trim();
  const colorIdx = parseInt($('.color-swatch.active')?.dataset.color || 0, 10);
  setProfile({ name, bio, colorIdx });
  $('#profileModal').hidden = true;
  renderProfile();
  renderAll();
  showToast('资料已保存', 'success');
}

// ============ 数据导入导出 ============
function exportData() {
  const data = {
    version: 1,
    articles: state.articles,
    profile: getProfile(),
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hongye-community-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('数据已导出', 'success');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data.articles)) {
        showConfirm('导入数据', `将导入 ${data.articles.length} 篇文章,覆盖现有数据,继续?`, () => {
          state.articles = data.articles;
          saveArticles();
          if (data.profile) setProfile(data.profile);
          renderAll();
          showToast('数据导入成功', 'success');
        });
      }
    } catch {
      showToast('文件格式错误', 'error');
    }
  };
  reader.readAsText(file);
}

function clearAll() {
  showConfirm('清空数据', '此操作将删除所有文章、评论和个人资料,无法恢复!', () => {
    state.articles = [];
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PROFILE_KEY);
    renderAll();
    showToast('所有数据已清空', 'success');
  });
}

// ============ 事件绑定 ============
function bindEvents() {
  // 导航
  $$('[data-nav]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const nav = el.dataset.nav;
      $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.nav === nav));
      if (nav === 'about') showAbout();
      if (nav === 'topics') $('#searchInput').focus();
    });
  });

  // 写文章
  ['writeBtn', 'writeBtn2', 'writeBtn3'].forEach(id => {
    $('#' + id).addEventListener('click', () => openWriteModal());
  });

  // 模态框关闭
  $$('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => {
      $('#writeModal').hidden = true;
      $('#articleModal').hidden = true;
      $('#previewModal').hidden = true;
      $('#profileModal').hidden = true;
      $('#confirmModal').hidden = true;
    });
  });

  // 确认按钮
  $('#confirmOkBtn').addEventListener('click', () => {
    $('#confirmModal').hidden = true;
    if (confirmCallback) confirmCallback();
    confirmCallback = null;
  });

  // 标签切换
  $$('#tabs .tab').forEach(t => {
    t.addEventListener('click', () => {
      state.currentTab = t.dataset.tab;
      renderTabs();
      renderArticleList();
    });
  });

  // 主题切换
  $('#themeBtn').addEventListener('click', () => {
    const next = getTheme() === 'light' ? 'dark' : 'light';
    setTheme(next);
    showToast(next === 'dark' ? '🌙 已切换到深色模式' : '☀️ 已切换到浅色模式');
  });

  // 搜索
  $('#searchBtn').addEventListener('click', () => {
    const bar = $('#searchBar');
    bar.classList.toggle('show');
    if (bar.classList.contains('show')) setTimeout(() => $('#searchInput').focus(), 100);
  });
  $('#closeSearch').addEventListener('click', () => {
    $('#searchBar').classList.remove('show');
    state.searchQuery = '';
    $('#searchInput').value = '';
    renderArticleList();
  });
  $('#searchInput').addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderArticleList();
  });

  // 文章表单
  $('#articleContent').addEventListener('input', updateWordCount);
  $('#publishBtn').addEventListener('click', publishArticle);
  $('#previewBtn').addEventListener('click', previewArticle);
  $('#randomCoverBtn').addEventListener('click', () => {
    const url = COVER_IMAGES[Math.floor(Math.random() * COVER_IMAGES.length)];
    $('#articleCover').value = url;
  });

  // 个人资料
  $('#myAvatar').addEventListener('click', openProfileModal);
  $('#myName').addEventListener('click', openProfileModal);
  $('#saveProfileBtn').addEventListener('click', saveProfile);

  // 数据管理
  $('#exportBtn').addEventListener('click', exportData);
  $('#importBtn').addEventListener('click', () => $('#importFileInput').click());
  $('#importFileInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (file) importData(file);
    e.target.value = '';
  });
  $('#clearBtn').addEventListener('click', clearAll);

  // 赞赏
  $('#sponsorBtn').addEventListener('click', () => {
    showToast('🌟 感谢您的心意!', 'success');
  });

  // 键盘快捷键
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $$('.modal').forEach(m => m.hidden = true);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const bar = $('#searchBar');
      bar.classList.add('show');
      setTimeout(() => $('#searchInput').focus(), 100);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !$('#writeModal').hidden) {
      publishArticle();
    }
  });
}

function showAbout() {
  $('#previewContent').innerHTML = `
    <div style="text-align:center;padding:20px 0;">
      <div style="font-size:64px;margin-bottom:16px;">弘叶题石</div>
      <h2 style="font-family:var(--font-serif);font-size:28px;margin-bottom:16px;">关于弘叶题石</h2>
      <p style="color:var(--text-secondary);line-height:1.8;max-width:480px;margin:0 auto 20px;">
        一个安静的写作与阅读社区。<br>无干扰、无广告,只为热爱文字的人打造。<br>
        所有数据存储在浏览器本地,你的内容完全由你掌控。
      </p>
      <div style="background:var(--bg-soft);padding:18px;border-radius:var(--radius);text-align:left;max-width:480px;margin:0 auto;">
        <p style="margin-bottom:8px;">⌨️ <strong>快捷键</strong></p>
        <p style="font-size:13px;color:var(--text-secondary);">· <kbd>Ctrl/⌘ + K</kbd> &nbsp;快速搜索</p>
        <p style="font-size:13px;color:var(--text-secondary);">· <kbd>Ctrl/⌘ + Enter</kbd> &nbsp;发布文章</p>
        <p style="font-size:13px;color:var(--text-secondary);">· <kbd>Esc</kbd> &nbsp;关闭弹窗</p>
      </div>
      <p style="margin-top:24px;color:var(--text-muted);font-size:13px;">
        用心写字 · 用心阅读 · v1.0
      </p>
    </div>
  `;
  $('#previewModal').hidden = false;
}

// ============ 启动 ============
function init() {
  setTheme(getTheme());
  loadArticles();
  bindEvents();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
