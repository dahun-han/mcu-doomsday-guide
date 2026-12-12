import { escapeHtml, bindImageFallbacks } from '../csvLoader.js';

function getPriorityClass(priority) {
  if (priority === '필수') return 'p-must';
  if (priority === '권장') return 'p-rec';
  return 'p-first';
}

function getPosterAccent(saga) {
  if (saga === '인피니티 사가') return '#1e3a5f';
  if (saga === '멀티버스 사가') return '#0f4c3a';
  return '#4c3a14';
}

export function renderMovies(container, context) {
  const { data, state, actions } = context;
  const { priorityFilter, mediaTypeFilter } = state.movies;

  const priorities = ['ALL', '필수', '권장', '최초등장'];
  const mediaTypes = ['ALL', '영화', '드라마'];

  const filteredMovies = data.movies.filter((m) => {
    const matchPriority = priorityFilter === 'ALL' || m.priority === priorityFilter;
    const matchType = mediaTypeFilter === 'ALL' || m.media_type === mediaTypeFilter;
    return matchPriority && matchType;
  });

  const priorityChipsHtml = priorities
    .map((p) => {
      const label = p === 'ALL' ? '전체' : p;
      const count =
        p === 'ALL'
          ? data.movies.length
          : data.movies.filter((m) => m.priority === p).length;
      return `
        <button
          type="button"
          class="filter-chip ${priorityFilter === p ? 'is-active' : ''}"
          data-priority-filter="${escapeHtml(p)}"
        >
          ${escapeHtml(label)} (${count})
        </button>
      `;
    })
    .join('');

  const mediaChipsHtml = mediaTypes
    .map((t) => {
      const label = t === 'ALL' ? '전체 유형' : t;
      return `
        <button
          type="button"
          class="filter-chip ${mediaTypeFilter === t ? 'is-active' : ''}"
          style="--chip-color: #3b82f6"
          data-media-filter="${escapeHtml(t)}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join('');

  const moviesListHtml =
    filteredMovies.length === 0
      ? `
        <div class="empty-state">
          <p>선택한 조건에 해당하는 작품이 없습니다.</p>
          <button type="button" class="btn-reset" data-reset-movie-filter>필터 초기화</button>
        </div>
      `
      : `
        <div class="movie-list">
          ${filteredMovies
            .map((m) => {
              const priorityCls = getPriorityClass(m.priority);
              const posterAccent = getPosterAccent(m.saga);
              const keyChars = m.key_char_ids
                .map((id) => data.characterMap.get(id))
                .filter(Boolean);

              return `
                <article class="movie-card" data-movie-card="${escapeHtml(m.movie_id)}">
                  <div class="movie-top">
                    <div class="media-frame poster-frame" style="--poster-accent: ${posterAccent}">
                      <img
                        src="${escapeHtml(m.poster_path)}"
                        alt="${escapeHtml(m.title)} 포스터"
                        data-fallback
                        loading="lazy"
                      />
                      <div class="media-placeholder poster-placeholder" aria-hidden="true">
                        <span class="poster-ph-year">${escapeHtml(m.release_year)}</span>
                        <span class="poster-ph-title">${escapeHtml(m.title)}</span>
                        <span class="poster-ph-type">${escapeHtml(m.media_type)}</span>
                      </div>
                    </div>

                    <div class="movie-info">
                      <div class="badge-row">
                        <span class="priority-badge ${priorityCls}">${escapeHtml(m.priority)}</span>
                        <span class="mini-badge">${escapeHtml(m.media_type)}</span>
                        <span class="mini-badge">${escapeHtml(m.saga)}</span>
                      </div>
                      <h3 class="movie-title">${escapeHtml(m.title)}</h3>
                      <div class="movie-meta-line">개봉/방영: ${escapeHtml(m.release_year)} · 작중 시점: ${escapeHtml(m.in_universe_year)}</div>
                      <div class="movie-meta-line">주 배경 우주: ${escapeHtml(m.universe_id)}</div>
                    </div>
                  </div>

                  <p class="movie-summary">${escapeHtml(m.summary)}</p>

                  ${
                    keyChars.length > 0
                      ? `
                        <div class="char-tag-list" aria-label="주요 등장인물">
                          ${keyChars
                            .map((ch) => {
                              const fac = data.factionMap.get(ch.faction_id);
                              const color = fac ? fac.theme_color : '#3b82f6';
                              return `
                                <button
                                  type="button"
                                  class="char-tag"
                                  style="--tag-color: ${escapeHtml(color)}"
                                  data-go-char="${escapeHtml(ch.char_id)}"
                                >
                                  <span class="char-tag-dot" aria-hidden="true"></span>
                                  <span>${escapeHtml(ch.name)}</span>
                                </button>
                              `;
                            })
                            .join('')}
                        </div>
                      `
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>
      `;

  container.innerHTML = `
    <section class="filter-panel" aria-label="작품 필터">
      <div class="chip-scroll" role="group" aria-label="필수 시청도 필터">
        ${priorityChipsHtml}
      </div>
      <div class="chip-scroll" role="group" aria-label="미디어 유형 필터">
        ${mediaChipsHtml}
      </div>
      <div class="result-meta">
        <span>작품 <strong>${filteredMovies.length}편</strong> 표시 중</span>
        <span>인물 태그 클릭 시 해당 인물 프로필로 이동</span>
      </div>
    </section>

    ${moviesListHtml}
  `;

  container.querySelectorAll('[data-priority-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.movies.priorityFilter = btn.dataset.priorityFilter;
      actions.render();
    });
  });

  container.querySelectorAll('[data-media-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.movies.mediaTypeFilter = btn.dataset.mediaFilter;
      actions.render();
    });
  });

  container.querySelectorAll('[data-reset-movie-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.movies.priorityFilter = 'ALL';
      state.movies.mediaTypeFilter = 'ALL';
      actions.render();
    });
  });

  container.querySelectorAll('[data-go-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.goToCharacter(btn.dataset.goChar);
    });
  });

  bindImageFallbacks(container);
}
