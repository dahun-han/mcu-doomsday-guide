import { loadAllData, escapeHtml } from './csvLoader.js';
import { renderTimeline } from './renderers/timeline.js';
import { renderCharacters } from './renderers/characters.js';
import { renderMovies } from './renderers/movies.js';
import { renderFactions } from './renderers/factions.js';

const VALID_TABS = ['timeline', 'characters', 'movies', 'factions'];
const VALID_MODES = ['CORE', 'ALL'];
const STORAGE_KEY_THEME = 'mcu_theme';
const STORAGE_KEY_SPOILER = 'mcu_spoiler_blur';

const state = {
  activeTab: 'timeline',
  timeline: {
    difficulty: 'CORE', // 'CORE' | 'ALL'
    selectedCharId: '',
    expandedBranches: new Set(),
  },
  characters: {
    selectedFactionId: 'ALL',
    searchQuery: '',
    highlightedCharId: '',
  },
  movies: {
    priorityFilter: 'ALL',
    mediaTypeFilter: 'ALL',
    highlightedMovieId: '',
  },
  factions: {
    highlightedFactionId: '',
  },
};

let appData = null;
let toastTimerId = null;

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

function getTabFromHash() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return VALID_TABS.includes(raw) ? raw : '';
}

function restoreStateFromUrl(data) {
  const params = new URLSearchParams(window.location.search);

  const tabParam = (params.get('tab') || '').trim();
  if (VALID_TABS.includes(tabParam)) {
    state.activeTab = tabParam;
  } else {
    const hashTab = getTabFromHash();
    state.activeTab = hashTab || 'timeline';
  }

  const charParam = (params.get('char') || '').trim();
  if (charParam && data && data.characterMap.has(charParam)) {
    state.timeline.selectedCharId = charParam;
  } else {
    state.timeline.selectedCharId = '';
  }

  const modeParam = (params.get('mode') || '').trim().toUpperCase();
  if (VALID_MODES.includes(modeParam)) {
    state.timeline.difficulty = modeParam;
  } else if (state.timeline.selectedCharId) {
    state.timeline.difficulty = 'ALL';
  } else {
    state.timeline.difficulty = 'CORE';
  }
}

function syncUrlWithState() {
  const params = new URLSearchParams();
  params.set('tab', state.activeTab);

  if (state.activeTab === 'timeline') {
    if (state.timeline.selectedCharId) {
      params.set('char', state.timeline.selectedCharId);
    }
    params.set('mode', state.timeline.difficulty);
  }

  const nextSearch = `?${params.toString()}`;
  const nextUrl = `${window.location.pathname}${nextSearch}`;
  if (window.location.search !== nextSearch || window.location.hash) {
    window.history.replaceState(null, '', nextUrl);
  }
}

function showToast(message, durationMs = 2000) {
  const toastEl = document.getElementById('app-toast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add('is-visible');

  if (toastTimerId) {
    clearTimeout(toastTimerId);
  }
  toastTimerId = setTimeout(() => {
    toastEl.classList.remove('is-visible');
    toastTimerId = null;
  }, durationMs);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(text);
    return;
  }

  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'fixed';
  tempInput.style.left = '-9999px';
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
}

async function handleShareLink() {
  syncUrlWithState();
  const shareUrl = window.location.href;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: document.title,
        text: '어벤져스: 둠스데이 관람 전 MCU 세계관 연표 가이드',
        url: shareUrl,
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return;
      }
      // Fall back to clipboard copy when Web Share fails
    }
  }

  try {
    await copyTextToClipboard(shareUrl);
    showToast('현재 화면 링크가 복사되었습니다.', 2000);
  } catch {
    showToast('링크 복사에 실패했습니다. 주소창에서 복사해 주세요.', 2400);
  }
}

function applyTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = normalized;
  writeStorage(STORAGE_KEY_THEME, normalized);

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', normalized === 'light' ? '#f8fafc' : '#0a0e14');
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    const label = normalized === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환';
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);
  }
}

function applySpoilerBlur(enabled) {
  const isEnabled = Boolean(enabled);
  document.documentElement.classList.toggle('spoiler-blur-active', isEnabled);
  writeStorage(STORAGE_KEY_SPOILER, String(isEnabled));

  const checkbox = document.getElementById('spoiler-blur-toggle');
  if (checkbox) {
    checkbox.checked = isEnabled;
  }

  if (isEnabled) {
    document.querySelectorAll('.spoiler-target.revealed').forEach((el) => {
      el.classList.remove('revealed');
    });
  }
}

function initHeaderUtilities() {
  const savedTheme = readStorage(STORAGE_KEY_THEME);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  const savedSpoiler = readStorage(STORAGE_KEY_SPOILER);
  const initialSpoiler = savedSpoiler === null ? true : savedSpoiler === 'true';
  applySpoilerBlur(initialSpoiler);

  const spoilerToggle = document.getElementById('spoiler-blur-toggle');
  if (spoilerToggle) {
    spoilerToggle.addEventListener('change', (e) => {
      applySpoilerBlur(e.target.checked);
    });
  }

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  const shareBtn = document.getElementById('share-link-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      handleShareLink();
    });
  }
}

function updateNavUI() {
  const buttons = document.querySelectorAll('[data-tab-btn]');
  buttons.forEach((btn) => {
    const isActive = btn.dataset.tabBtn === state.activeTab;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function pulseHighlight(selector) {
  requestAnimationFrame(() => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.remove('is-highlighted');
    // Force reflow so pulse restarts cleanly
    void target.offsetWidth;
    target.classList.add('is-highlighted');
    setTimeout(() => {
      target.classList.remove('is-highlighted');
    }, 2400);
  });
}

const actions = {
  setTab(tabName, options = {}) {
    if (!VALID_TABS.includes(tabName)) return;
    state.activeTab = tabName;
    renderApp();
    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  goToTimelineWithChar(charId) {
    state.timeline.selectedCharId = charId || '';
    state.timeline.difficulty = 'ALL';
    state.activeTab = 'timeline';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goToCharacter(charId) {
    state.characters.selectedFactionId = 'ALL';
    state.characters.searchQuery = '';
    state.characters.highlightedCharId = charId;
    state.activeTab = 'characters';
    renderApp();
    pulseHighlight(`[data-char-card="${CSS.escape(charId)}"]`);
  },

  goToMovie(movieId) {
    state.movies.priorityFilter = 'ALL';
    state.movies.mediaTypeFilter = 'ALL';
    state.movies.highlightedMovieId = movieId;
    state.activeTab = 'movies';
    renderApp();
    pulseHighlight(`[data-movie-card="${CSS.escape(movieId)}"]`);
  },

  goToFaction(factionId) {
    state.factions.highlightedFactionId = factionId;
    state.activeTab = 'factions';
    renderApp();
    pulseHighlight(`[data-faction-card="${CSS.escape(factionId)}"]`);
  },

  render() {
    renderApp();
  },
};

function renderHeaderStats(data) {
  const statsEl = document.getElementById('header-stats');
  if (!statsEl) return;
  const activeHeroes = data.characters.filter((c) => !c.is_legacy).length;
  const coreEvents = data.mainEvents.filter((e) => e.importance === 'CORE').length;
  statsEl.innerHTML = `
    <span class="stat-pill">핵심 사건 <strong>${coreEvents}</strong></span>
    <span class="stat-pill">둠스데이 주요 인물 <strong>${activeHeroes}</strong></span>
    <span class="stat-pill">멀티버스 분기 <strong>${data.branchEvents.length}</strong></span>
  `;
}

function renderApp() {
  const mainContainer = document.getElementById('app-main');
  if (!mainContainer || !appData) return;

  updateNavUI();
  syncUrlWithState();

  const context = {
    data: appData,
    state,
    actions,
  };

  switch (state.activeTab) {
    case 'timeline':
      renderTimeline(mainContainer, context);
      break;
    case 'characters':
      renderCharacters(mainContainer, context);
      break;
    case 'movies':
      renderMovies(mainContainer, context);
      break;
    case 'factions':
      renderFactions(mainContainer, context);
      break;
    default:
      renderTimeline(mainContainer, context);
  }
}

function bindNavigation() {
  document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.setTab(btn.dataset.tabBtn);
    });
  });

  window.addEventListener('popstate', () => {
    if (!appData) return;
    restoreStateFromUrl(appData);
    renderApp();
  });

  window.addEventListener('hashchange', () => {
    const hashTab = getTabFromHash();
    if (hashTab && hashTab !== state.activeTab) {
      state.activeTab = hashTab;
      renderApp();
    }
  });
}

async function init() {
  const mainContainer = document.getElementById('app-main');
  initHeaderUtilities();
  bindNavigation();

  try {
    appData = await loadAllData();
    restoreStateFromUrl(appData);
    renderHeaderStats(appData);
    renderApp();
  } catch (err) {
    console.error(err);
    if (mainContainer) {
      mainContainer.innerHTML = `
        <section class="error-panel" role="alert">
          <h2>데이터를 불러오지 못했습니다</h2>
          <p>${escapeHtml(err.message)}</p>
          <p class="error-hint">로컬 파일(<code>file://</code>)로 직접 열었을 경우 브라우저 보안(CORS) 정책으로 CSV 로딩이 차단될 수 있습니다. 로컬 웹 서버(예: <code>python -m http.server</code>) 또는 GitHub Pages에서 실행해 주세요.</p>
        </section>
      `;
    }
  }
}

document.addEventListener('DOMContentLoaded', init);
