import { loadAllData, escapeHtml } from './csvLoader.js';
import { renderTimeline } from './renderers/timeline.js';
import { renderCharacters } from './renderers/characters.js';
import { renderMovies } from './renderers/movies.js';
import { renderFactions } from './renderers/factions.js';

const VALID_TABS = ['timeline', 'characters', 'movies', 'factions'];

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

function getTabFromHash() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return VALID_TABS.includes(raw) ? raw : 'timeline';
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
    if (window.location.hash !== `#${tabName}`) {
      history.replaceState(null, '', `#${tabName}`);
    }
    renderApp();
    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  goToTimelineWithChar(charId) {
    state.timeline.selectedCharId = charId || '';
    state.timeline.difficulty = 'ALL';
    state.activeTab = 'timeline';
    if (window.location.hash !== '#timeline') {
      history.replaceState(null, '', '#timeline');
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goToCharacter(charId) {
    state.characters.selectedFactionId = 'ALL';
    state.characters.searchQuery = '';
    state.characters.highlightedCharId = charId;
    state.activeTab = 'characters';
    if (window.location.hash !== '#characters') {
      history.replaceState(null, '', '#characters');
    }
    renderApp();
    pulseHighlight(`[data-char-card="${CSS.escape(charId)}"]`);
  },

  goToMovie(movieId) {
    state.movies.priorityFilter = 'ALL';
    state.movies.mediaTypeFilter = 'ALL';
    state.movies.highlightedMovieId = movieId;
    state.activeTab = 'movies';
    if (window.location.hash !== '#movies') {
      history.replaceState(null, '', '#movies');
    }
    renderApp();
    pulseHighlight(`[data-movie-card="${CSS.escape(movieId)}"]`);
  },

  goToFaction(factionId) {
    state.factions.highlightedFactionId = factionId;
    state.activeTab = 'factions';
    if (window.location.hash !== '#factions') {
      history.replaceState(null, '', '#factions');
    }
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

  window.addEventListener('hashchange', () => {
    const hashTab = getTabFromHash();
    if (hashTab !== state.activeTab) {
      state.activeTab = hashTab;
      renderApp();
    }
  });
}

async function init() {
  const mainContainer = document.getElementById('app-main');
  bindNavigation();
  state.activeTab = getTabFromHash();
  updateNavUI();

  try {
    appData = await loadAllData();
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
