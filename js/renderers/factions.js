import { escapeHtml, getInitials, bindImageFallbacks } from '../csvLoader.js';

const MULTIVERSE_DICTIONARY = [
  {
    id: '지구-199999 (지구-616)',
    tier: '메인 축 (MAIN)',
    desc: 'MCU 주력 작품 전체의 배경. 어벤져스·뉴 어벤져스·와칸다·탈로칸의 근거지이자 《둠스데이》 인커전의 중심 축입니다.',
  },
  {
    id: '지구-828',
    tier: '핵심 분기 (BRANCH)',
    desc: '1960년대풍 레트로 퓨처리즘 우주(원작자 잭 커비의 생일 8월 28일 유래). 판타스틱 4와 라트베리아 군주 닥터 둠의 출신 우주입니다.',
  },
  {
    id: '지구-10005',
    tier: '핵심 분기 (BRANCH)',
    desc: '구 폭스 엑스맨 실사 영화 시리즈의 우주. 앵커 존재(울버린) 상실 위기를 임시 수습한 뒤 인커전으로 메인 우주와 충돌합니다.',
  },
  {
    id: '시간선 밖 (TVA)',
    tier: '핵심 분기 (BRANCH)',
    desc: '시공간 분기점을 관리하는 조직. 《로키》 시즌 2 이후 신 로키가 멀티버스 나무를 붙잡고 있으며 3,000건의 인커전 폭주를 관측합니다.',
  },
  {
    id: '지구-838',
    tier: '보조 참고 노드',
    desc: '《닥터 스트레인지 2》의 일루미나티(838 변종 리드 리처즈·프로페서 X 등)가 존재한 평행우주로, 《둠스데이》의 지구-828·10005와는 별개입니다.',
  },
  {
    id: '시니스터 스트레인지의 차원',
    tier: '보조 참고 노드',
    desc: '인커전으로 모든 생명체가 멸종하고 건물이 뒤틀린 채 붕괴되어 가는 폐허 우주로, 인커전의 파괴력을 보여줍니다.',
  },
  {
    id: '지구-82111 (캡틴 카터)',
    tier: '인커전 소멸 예시',
    desc: '페기 카터가 슈퍼솔저가 된 《왓 이프...?》 우주. 《엔드게임 앙코르》 TVA 장면에서 인커전으로 소멸하는 세계 중 하나로 확인됩니다.',
  },
  {
    id: '《왓 이프...?》 독립 우주 7곳',
    tier: '사전 격리 (참고용)',
    desc: '지구-21818(트찰라 스타로드), 지구-51825(어벤져스 암살), 지구-91233(스트레인지 슈프림), 지구-89521(마블 좀비스), 지구-32938(왕 킬몽거), 지구-72124(파티 토르), 지구-29929(인피니티 울트론) — 메인 연표 혼선을 막기 위해 연표에서 분리해 정리했습니다.',
  },
];

export function renderFactions(container, context) {
  const { data, actions } = context;

  const factionsHtml = data.factions
    .map((faction) => {
      const members = data.charactersByFaction.get(faction.faction_id) || [];
      return `
        <article
          class="faction-card"
          data-faction-card="${escapeHtml(faction.faction_id)}"
          style="--faction-color: ${escapeHtml(faction.theme_color)}"
        >
          <div class="faction-head">
            <div class="media-frame faction-logo-frame" style="--frame-color: ${escapeHtml(faction.theme_color)}">
              <img
                src="${escapeHtml(faction.logo_path)}"
                alt="${escapeHtml(faction.name)} 엠블럼"
                data-fallback
                loading="lazy"
              />
              <div class="media-placeholder faction-logo-placeholder" aria-hidden="true">
                ${escapeHtml(getInitials(faction.name))}
              </div>
            </div>
            <div class="faction-head-text">
              <h2 class="faction-name">${escapeHtml(faction.name)}</h2>
              <div class="faction-universe">${escapeHtml(faction.universe_label)} · ${escapeHtml(faction.universe_id)}</div>
            </div>
          </div>

          <p class="faction-summary">${escapeHtml(faction.summary)}</p>
          <p class="faction-role"><strong>둠스데이 역할:</strong> ${escapeHtml(faction.doomsday_role)}</p>

          <div>
            <div class="member-section-label">소속 인물 (${members.length}명) — 클릭 시 프로필 이동</div>
            <div class="char-tag-list">
              ${members
                .map(
                  (ch) => `
                    <button
                      type="button"
                      class="char-tag"
                      style="--tag-color: ${escapeHtml(faction.theme_color)}"
                      data-go-char="${escapeHtml(ch.char_id)}"
                    >
                      <span class="char-tag-dot" aria-hidden="true"></span>
                      <span>${escapeHtml(ch.name)} (${escapeHtml(ch.hero_name)})</span>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const dictionaryHtml = `
    <details class="ref-accordion">
      <summary>멀티버스 지구 참고 사전 (13개 지구 공식 분류)</summary>
      <div class="ref-accordion-body">
        <p class="ref-note">
          《둠스데이》 본편에 직접 합류하는 핵심 축은 <strong>지구-199999(616)</strong>, <strong>지구-828</strong>, <strong>지구-10005</strong>, 그리고 <strong>TVA</strong>입니다.
          입문자의 혼란을 막기 위해 《왓 이프...?》 파생 우주들은 메인 연표에서 분리해 아래에 정리했습니다.
        </p>
        ${MULTIVERSE_DICTIONARY.map(
          (item) => `
            <div class="universe-ref-card">
              <div class="universe-ref-top">
                <span class="universe-ref-name">${escapeHtml(item.id)}</span>
                <span class="universe-ref-tier">${escapeHtml(item.tier)}</span>
              </div>
              <p class="universe-ref-desc">${escapeHtml(item.desc)}</p>
            </div>
          `
        ).join('')}
      </div>
    </details>
  `;

  container.innerHTML = `
    <div class="faction-list">
      ${factionsHtml}
    </div>
    ${dictionaryHtml}
  `;

  container.querySelectorAll('[data-go-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.goToCharacter(btn.dataset.goChar);
    });
  });

  bindImageFallbacks(container);
}
