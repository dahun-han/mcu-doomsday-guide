import { escapeHtml, getInitials, bindImageFallbacks } from '../csvLoader.js';

function isSpoilerStatus(status) {
  if (!status) return false;
  return status.includes('사망') || status.includes('은퇴') || status.includes('신격화');
}

function getStatusClass(status) {
  if (!status) return '';
  if (status.includes('사망')) return 'status-dead';
  if (status.includes('신격화')) return 'status-god';
  return '';
}

function buildCharacterGroupsHtml(data, selectedFactionId, searchQuery) {
  const q = searchQuery.trim().toLowerCase();

  const targetFactions =
    selectedFactionId === 'ALL'
      ? data.factions
      : data.factions.filter((f) => f.faction_id === selectedFactionId);

  let totalMatched = 0;

  const groupsHtml = targetFactions
    .map((faction) => {
      const members = (data.charactersByFaction.get(faction.faction_id) || []).filter((ch) => {
        if (!q) return true;
        return (
          ch.name.toLowerCase().includes(q) ||
          ch.hero_name.toLowerCase().includes(q) ||
          ch.one_liner.toLowerCase().includes(q) ||
          ch.origin_universe.toLowerCase().includes(q)
        );
      });

      if (members.length === 0) return '';
      totalMatched += members.length;

      return `
        <section class="faction-group">
          <div class="faction-group-header">
            <h2 class="faction-group-title">
              <span class="faction-bar" style="background: ${escapeHtml(faction.theme_color)}" aria-hidden="true"></span>
              <span>${escapeHtml(faction.name)}</span>
            </h2>
            <span class="faction-group-count">${members.length}명 · ${escapeHtml(faction.universe_label)}</span>
          </div>
          <div class="char-grid">
            ${members
              .map((ch) => {
                const firstMovie = data.movieMap.get(ch.first_movie_id);
                const statusCls = getStatusClass(ch.status);
                const statusSpoiler = isSpoilerStatus(ch.status);
                return `
                  <article
                    class="char-card"
                    data-char-card="${escapeHtml(ch.char_id)}"
                    style="--faction-color: ${escapeHtml(faction.theme_color)}"
                  >
                    <div class="char-card-head">
                      <div class="media-frame avatar-frame" style="--frame-color: ${escapeHtml(faction.theme_color)}">
                        <img
                          src="${escapeHtml(ch.image_path)}"
                          alt="${escapeHtml(ch.name)} 프로필"
                          data-fallback
                          loading="lazy"
                        />
                        <div class="media-placeholder avatar-placeholder" aria-hidden="true">
                          ${escapeHtml(getInitials(ch.name))}
                        </div>
                      </div>
                      <div class="char-card-info">
                        <h3 class="char-hero-name">${escapeHtml(ch.hero_name)}</h3>
                        <div class="char-real-name">${escapeHtml(ch.name)}</div>
                        <div class="badge-row">
                          <span class="mini-badge faction">${escapeHtml(faction.name)}</span>
                          ${ch.is_legacy ? '<span class="mini-badge legacy">과거 핵심</span>' : ''}
                          <span class="mini-badge ${statusCls}${statusSpoiler ? ' spoiler-target' : ''}"${statusSpoiler ? ' tabindex="0" role="button" title="클릭하여 스포일러 확인"' : ''}>${escapeHtml(ch.status)}</span>
                          <span class="mini-badge">${escapeHtml(ch.origin_universe)}</span>
                        </div>
                      </div>
                    </div>

                    <p class="char-one-liner">${escapeHtml(ch.one_liner)}</p>
                    <p class="char-hook"><strong>둠스데이 포인트:</strong> ${escapeHtml(ch.doomsday_hook)}</p>

                    <div class="char-card-actions">
                      ${
                        firstMovie
                          ? `<button type="button" class="movie-ref-btn" data-go-movie="${escapeHtml(firstMovie.movie_id)}">🎬 첫 등장: ${escapeHtml(firstMovie.title)}</button>`
                          : ''
                      }
                      <button
                        type="button"
                        class="btn-primary-action"
                        data-view-char-timeline="${escapeHtml(ch.char_id)}"
                      >
                        이 인물의 연표 보기 →
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    })
    .join('');

  if (totalMatched === 0) {
    return {
      totalMatched: 0,
      html: `
        <div class="empty-state">
          <p>검색 조건에 맞는 인물이 없습니다.</p>
          <button type="button" class="btn-reset" data-reset-char-filter>필터 초기화</button>
        </div>
      `,
    };
  }

  return { totalMatched, html: groupsHtml };
}

export function renderCharacters(container, context) {
  const { data, state, actions } = context;
  const { selectedFactionId, searchQuery } = state.characters;

  const chipsHtml = [
    `
      <button
        type="button"
        class="filter-chip ${selectedFactionId === 'ALL' ? 'is-active' : ''}"
        data-faction-filter="ALL"
      >
        전체 (${data.characters.length})
      </button>
    `,
    ...data.factions.map((f) => {
      const count = (data.charactersByFaction.get(f.faction_id) || []).length;
      return `
        <button
          type="button"
          class="filter-chip ${selectedFactionId === f.faction_id ? 'is-active' : ''}"
          style="--chip-color: ${escapeHtml(f.theme_color)}"
          data-faction-filter="${escapeHtml(f.faction_id)}"
        >
          <span class="dot" style="background: ${escapeHtml(f.theme_color)}" aria-hidden="true"></span>
          <span>${escapeHtml(f.name)} (${count})</span>
        </button>
      `;
    }),
  ].join('');

  const { totalMatched, html: listHtml } = buildCharacterGroupsHtml(
    data,
    selectedFactionId,
    searchQuery
  );

  container.innerHTML = `
    <section class="filter-panel" aria-label="인물 필터">
      <div class="chip-scroll" role="group" aria-label="세력별 필터">
        ${chipsHtml}
      </div>
      <div class="select-group">
        <input
          id="char-search-input"
          type="search"
          class="search-input"
          placeholder="인물 이름, 히어로명, 우주 검색 (예: 둠, 캡틴, 828)"
          value="${escapeHtml(searchQuery)}"
          aria-label="인물 검색"
        />
        ${
          searchQuery || selectedFactionId !== 'ALL'
            ? `<button type="button" class="btn-reset" data-reset-char-filter>초기화</button>`
            : ''
        }
      </div>
      <div class="result-meta">
        <span>표시 중인 인물 <strong id="char-count-num">${totalMatched}명</strong></span>
        <span>카드 하단 버튼으로 인물별 생애 연표 바로 이동</span>
      </div>
    </section>

    <div id="char-groups-container">${listHtml}</div>
  `;

  function bindListActions(scopeEl) {
    scopeEl.querySelectorAll('[data-view-char-timeline]').forEach((btn) => {
      btn.addEventListener('click', () => {
        actions.goToTimelineWithChar(btn.dataset.viewCharTimeline);
      });
    });

    scopeEl.querySelectorAll('[data-go-movie]').forEach((btn) => {
      btn.addEventListener('click', () => {
        actions.goToMovie(btn.dataset.goMovie);
      });
    });

    scopeEl.querySelectorAll('[data-reset-char-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.characters.selectedFactionId = 'ALL';
        state.characters.searchQuery = '';
        actions.render();
      });
    });

    scopeEl.querySelectorAll('.spoiler-target').forEach((el) => {
      const toggleReveal = () => {
        if (!document.documentElement.classList.contains('spoiler-blur-active')) return;
        el.classList.toggle('revealed');
      };
      el.addEventListener('click', toggleReveal);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleReveal();
        }
      });
    });

    bindImageFallbacks(scopeEl);
  }

  container.querySelectorAll('[data-faction-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.characters.selectedFactionId = btn.dataset.factionFilter;
      actions.render();
    });
  });

  const searchInput = container.querySelector('#char-search-input');
  const groupsContainer = container.querySelector('#char-groups-container');
  const countEl = container.querySelector('#char-count-num');

  if (searchInput && groupsContainer) {
    searchInput.addEventListener('input', (e) => {
      state.characters.searchQuery = e.target.value;
      const updated = buildCharacterGroupsHtml(
        data,
        state.characters.selectedFactionId,
        state.characters.searchQuery
      );
      groupsContainer.innerHTML = updated.html;
      if (countEl) countEl.textContent = `${updated.totalMatched}명`;
      bindListActions(groupsContainer);
    });
  }

  bindListActions(container);
}
