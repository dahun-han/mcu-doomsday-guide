import {
  escapeHtml,
  getInitials,
  formatUniverseShort,
  getUniverseColor,
  bindImageFallbacks,
} from '../csvLoader.js';

function eventMatchesChar(event, charId, charArcMap) {
  if (!charId) return true;
  if (event.char_ids.includes(charId)) return true;
  if (charArcMap && charArcMap.has(event.event_id)) return true;
  return false;
}

function formatBranchBadgeLabel(branches) {
  const uniqueLabels = [];
  branches.forEach((b) => {
    const label = formatUniverseShort(b.universe_id);
    if (!uniqueLabels.includes(label)) {
      uniqueLabels.push(label);
    }
  });
  const firstLabel = uniqueLabels[0] || '타 우주';
  if (branches.length === 1) {
    return `멀티버스 접점: ${firstLabel}`;
  }
  return `멀티버스 접점: ${firstLabel} 외 ${branches.length - 1}건`;
}

function renderImpactBox(arc, factionColor, charName, isSpoiler = false) {
  if (!arc) return '';
  const spoilerAttr = isSpoiler
    ? ' class="impact-text spoiler-target" tabindex="0" role="button" title="클릭하여 스포일러 확인"'
    : ' class="impact-text"';
  return `
    <div class="impact-box" style="--impact-color: ${escapeHtml(factionColor)}">
      <div class="impact-header">
        <span class="phase-pill">${escapeHtml(arc.phase_label)}</span>
        <span class="impact-label">${escapeHtml(charName)}의 개인 변화</span>
      </div>
      <p${spoilerAttr}>${escapeHtml(arc.personal_impact)}</p>
    </div>
  `;
}

function renderCharTags(charIds, selectedCharId, data) {
  if (!charIds || charIds.length === 0) return '';
  const visibleIds = charIds.filter((id) => data.characterMap.has(id));
  if (visibleIds.length === 0) return '';

  return `
    <div class="char-tag-list" aria-label="관련 인물">
      ${visibleIds
        .map((id) => {
          const ch = data.characterMap.get(id);
          const faction = data.factionMap.get(ch.faction_id);
          const color = faction ? faction.theme_color : '#3b82f6';
          const isSelected = id === selectedCharId;
          return `
            <button
              type="button"
              class="char-tag ${isSelected ? 'is-selected' : ''}"
              style="--tag-color: ${escapeHtml(color)}"
              data-filter-char="${escapeHtml(id)}"
              title="${escapeHtml(ch.name)} 연표로 필터링"
            >
              <span class="char-tag-dot" aria-hidden="true"></span>
              <span>${escapeHtml(ch.name)}</span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderTimeline(container, context) {
  const { data, state, actions } = context;
  const { difficulty, selectedCharId, expandedBranches } = state.timeline;

  const selectedChar = selectedCharId ? data.characterMap.get(selectedCharId) : null;
  const selectedFaction = selectedChar ? data.factionMap.get(selectedChar.faction_id) : null;
  const selectedColor = selectedFaction ? selectedFaction.theme_color : '#10b981';
  const charArcMap = selectedCharId ? data.arcsByChar.get(selectedCharId) : null;

  // Compute matching MAIN events
  const allMatchingMain = data.mainEvents.filter((evt) => {
    if (!selectedCharId) return true;
    const directMatch = eventMatchesChar(evt, selectedCharId, charArcMap);
    const linkedBranches = data.branchesByMainEvent.get(evt.event_id) || [];
    const branchMatch = linkedBranches.some((b) => eventMatchesChar(b, selectedCharId, charArcMap));
    return directMatch || branchMatch;
  });

  const visibleMain = allMatchingMain.filter((evt) => {
    if (difficulty === 'ALL') return true;
    return evt.importance === 'CORE';
  });

  const hiddenDetailCount = allMatchingMain.length - visibleMain.length;

  // Build faction-grouped options for character dropdown
  const selectOptionsHtml = data.factions
    .map((faction) => {
      const members = data.charactersByFaction.get(faction.faction_id) || [];
      if (members.length === 0) return '';
      return `
        <optgroup label="${escapeHtml(faction.name)}">
          ${members
            .map(
              (c) => `
                <option value="${escapeHtml(c.char_id)}" ${c.char_id === selectedCharId ? 'selected' : ''}>
                  ${escapeHtml(c.name)} (${escapeHtml(c.hero_name)})
                </option>
              `
            )
            .join('')}
        </optgroup>
      `;
    })
    .join('');

  // Group visible main events by era while keeping sort_order
  const eraGroups = [];
  visibleMain.forEach((evt) => {
    const lastGroup = eraGroups[eraGroups.length - 1];
    if (!lastGroup || lastGroup.era !== evt.era) {
      eraGroups.push({ era: evt.era, events: [evt] });
    } else {
      lastGroup.events.push(evt);
    }
  });

  const activeCharBannerHtml = selectedChar
    ? `
      <section class="active-char-banner" style="--faction-color: ${escapeHtml(selectedColor)}">
        <div class="active-char-top">
          <div class="active-char-identity">
            <div class="media-frame avatar-frame is-small" style="--frame-color: ${escapeHtml(selectedColor)}">
              <img src="${escapeHtml(selectedChar.image_path)}" alt="${escapeHtml(selectedChar.name)}" data-fallback loading="lazy" />
              <div class="media-placeholder avatar-placeholder" aria-hidden="true">${escapeHtml(getInitials(selectedChar.name))}</div>
            </div>
            <div>
              <div class="active-char-name">${escapeHtml(selectedChar.hero_name)} · ${escapeHtml(selectedChar.name)}</div>
              <div class="active-char-sub">${escapeHtml(selectedFaction ? selectedFaction.name : '')} · ${escapeHtml(selectedChar.origin_universe)} · ${escapeHtml(selectedChar.status)}</div>
            </div>
          </div>
          <button type="button" class="inline-link-btn" data-go-char="${escapeHtml(selectedChar.char_id)}">인물 프로필</button>
        </div>
        <p class="active-char-hook"><strong>둠스데이 포인트:</strong> ${escapeHtml(selectedChar.doomsday_hook)}</p>
      </section>
    `
    : '';

  const timelineBodyHtml =
    eraGroups.length === 0
      ? `
        <div class="empty-state">
          <p>현재 조건에 해당하는 사건이 없습니다.</p>
          ${
            hiddenDetailCount > 0
              ? `<button type="button" class="btn-reset" data-switch-all>전체 보기(ALL)로 ${hiddenDetailCount}건 확인하기</button>`
              : `<button type="button" class="btn-reset" data-clear-char>인물 필터 해제</button>`
          }
        </div>
      `
      : eraGroups
          .map(
            (group) => `
              <section class="era-section">
                <div class="era-header">
                  <span class="era-badge">${escapeHtml(group.era)}</span>
                  <span class="era-line" aria-hidden="true"></span>
                </div>
                <div class="timeline-list">
                  ${group.events
                    .map((evt) => {
                      const movie = data.movieMap.get(evt.movie_id);
                      const isCore = evt.importance === 'CORE';
                      const mainArc = charArcMap ? charArcMap.get(evt.event_id) : null;

                      const allBranches = data.branchesByMainEvent.get(evt.event_id) || [];
                      const relevantBranches = selectedCharId
                        ? allBranches.filter((b) => eventMatchesChar(b, selectedCharId, charArcMap))
                        : allBranches;
                      const branchesToShow = relevantBranches.length > 0 ? relevantBranches : allBranches;

                      const autoExpandForChar = Boolean(selectedCharId && relevantBranches.length > 0);
                      const isExpanded = autoExpandForChar || expandedBranches.has(evt.event_id);

                      const branchSectionHtml =
                        branchesToShow.length > 0
                          ? `
                            <div class="branch-section">
                              <button
                                type="button"
                                class="branch-toggle-btn"
                                data-toggle-branch="${escapeHtml(evt.event_id)}"
                                aria-expanded="${String(isExpanded)}"
                              >
                                <span class="branch-toggle-left">
                                  <span class="branch-pulse-dot" aria-hidden="true"></span>
                                  <span>${escapeHtml(formatBranchBadgeLabel(branchesToShow))}</span>
                                </span>
                                <svg class="branch-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                                  <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                              </button>
                              ${
                                isExpanded
                                  ? `
                                    <div class="branch-list">
                                      ${branchesToShow
                                        .map((br) => {
                                          const brMovie = data.movieMap.get(br.movie_id);
                                          const brColor = getUniverseColor(br.universe_id);
                                          const brArc = charArcMap ? charArcMap.get(br.event_id) : null;
                                          const brSpoiler = Boolean(br.is_spoiler);
                                          return `
                                            <article class="branch-card" style="--branch-color: ${escapeHtml(brColor)}">
                                              <div class="branch-meta">
                                                <span class="branch-universe-badge">${escapeHtml(br.universe_id)}</span>
                                                <span class="branch-year">${escapeHtml(br.display_year)}</span>
                                                ${brSpoiler ? '<span class="spoiler-badge">스포일러</span>' : ''}
                                              </div>
                                              <h4 class="branch-title">${escapeHtml(br.title)}</h4>
                                              <p class="branch-summary${brSpoiler ? ' spoiler-target' : ''}"${brSpoiler ? ' tabindex="0" role="button" title="클릭하여 스포일러 확인"' : ''}>${escapeHtml(br.summary)}</p>
                                              ${selectedChar ? renderImpactBox(brArc, selectedColor, selectedChar.name, brSpoiler) : ''}
                                              <div class="event-footer">
                                                ${
                                                  brMovie
                                                    ? `<button type="button" class="movie-ref-btn" data-go-movie="${escapeHtml(brMovie.movie_id)}">🎬 ${escapeHtml(brMovie.title)} (${escapeHtml(brMovie.release_year)})</button>`
                                                    : ''
                                                }
                                                ${renderCharTags(br.char_ids, selectedCharId, data)}
                                              </div>
                                            </article>
                                          `;
                                        })
                                        .join('')}
                                    </div>
                                  `
                                  : ''
                              }
                            </div>
                          `
                          : '';

                      const isSpoiler = Boolean(evt.is_spoiler);
                      return `
                        <div class="timeline-item ${isCore ? 'is-core' : 'is-detail'}">
                          <span class="timeline-node" aria-hidden="true"></span>
                          <article class="event-card">
                            <div class="event-meta">
                              <div class="event-meta-left">
                                <span class="year-badge">${escapeHtml(evt.display_year)}</span>
                                <span class="importance-badge ${isCore ? 'core' : 'detail'}">${isCore ? '핵심' : '상세'}</span>
                                ${isSpoiler ? '<span class="spoiler-badge">스포일러</span>' : ''}
                              </div>
                              <span class="branch-year">${escapeHtml(formatUniverseShort(evt.universe_id))}</span>
                            </div>
                            <h3 class="event-title">${escapeHtml(evt.title)}</h3>
                            <p class="event-summary${isSpoiler ? ' spoiler-target' : ''}"${isSpoiler ? ' tabindex="0" role="button" title="클릭하여 스포일러 확인"' : ''}>${escapeHtml(evt.summary)}</p>
                            ${selectedChar ? renderImpactBox(mainArc, selectedColor, selectedChar.name, isSpoiler) : ''}
                            <div class="event-footer">
                              ${
                                movie
                                  ? `<button type="button" class="movie-ref-btn" data-go-movie="${escapeHtml(movie.movie_id)}">🎬 ${escapeHtml(movie.title)} (${escapeHtml(movie.release_year)})</button>`
                                  : ''
                              }
                              ${renderCharTags(evt.char_ids, selectedCharId, data)}
                            </div>
                            ${branchSectionHtml}
                          </article>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </section>
            `
          )
          .join('');

  container.innerHTML = `
    <section class="filter-panel" aria-label="연표 필터">
      <div class="segmented-control" role="group" aria-label="연표 난이도 선택">
        <button type="button" class="seg-btn ${difficulty === 'CORE' ? 'is-active' : ''}" data-difficulty="CORE">
          핵심 요약 (CORE)
        </button>
        <button type="button" class="seg-btn ${difficulty === 'ALL' ? 'is-active' : ''}" data-difficulty="ALL">
          전체 보기 (ALL)
        </button>
      </div>
      <div class="select-group">
        <select id="timeline-char-select" class="select-input" aria-label="인물별 연표 필터">
          <option value="">전체 인물 보기 (메인 지구 연대기)</option>
          ${selectOptionsHtml}
        </select>
        ${
          selectedCharId
            ? `<button type="button" class="btn-reset" data-clear-char>해제</button>`
            : ''
        }
      </div>
      <div class="result-meta">
        <span>메인 지구 사건 <strong>${visibleMain.length}건</strong> 표시 중</span>
        ${
          hiddenDetailCount > 0
            ? `<button type="button" class="inline-link-btn" data-switch-all>상세 사건 ${hiddenDetailCount}건 더 보기</button>`
            : '<span>타 우주 사건은 각 메인 사건의 멀티버스 접점에서 확인</span>'
        }
      </div>
    </section>

    ${activeCharBannerHtml}
    ${timelineBodyHtml}
  `;

  // Bind controls
  container.querySelectorAll('[data-difficulty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.timeline.difficulty = btn.dataset.difficulty;
      actions.render();
    });
  });

  const charSelect = container.querySelector('#timeline-char-select');
  if (charSelect) {
    charSelect.addEventListener('change', (e) => {
      state.timeline.selectedCharId = e.target.value;
      if (state.timeline.selectedCharId) {
        state.timeline.difficulty = 'ALL';
      }
      actions.render();
    });
  }

  container.querySelectorAll('[data-clear-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.timeline.selectedCharId = '';
      actions.render();
    });
  });

  container.querySelectorAll('[data-switch-all]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.timeline.difficulty = 'ALL';
      actions.render();
    });
  });

  container.querySelectorAll('[data-toggle-branch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const eventId = btn.dataset.toggleBranch;
      if (state.timeline.expandedBranches.has(eventId)) {
        state.timeline.expandedBranches.delete(eventId);
      } else {
        state.timeline.expandedBranches.add(eventId);
      }
      actions.render();
    });
  });

  container.querySelectorAll('[data-filter-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const clickedId = btn.dataset.filterChar;
      state.timeline.selectedCharId = state.timeline.selectedCharId === clickedId ? '' : clickedId;
      if (state.timeline.selectedCharId) {
        state.timeline.difficulty = 'ALL';
      }
      actions.render();
    });
  });

  container.querySelectorAll('[data-go-movie]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.goToMovie(btn.dataset.goMovie);
    });
  });

  container.querySelectorAll('[data-go-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.goToCharacter(btn.dataset.goChar);
    });
  });

  container.querySelectorAll('.spoiler-target').forEach((el) => {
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

  bindImageFallbacks(container);
}
