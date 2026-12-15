# MCU 세계관 연표 웹 앱 작업 명세서 (Avengers: Doomsday 입문자용)

## 1. 프로젝트 개요
- **목적:** 《어벤져스: 둠스데이》 관람 전 MCU 미경험자에게 핵심 사건 연대기, 등장인물 생애, 멀티버스 구도를 모바일 환경에서 직관적으로 전달하는 정적 웹 페이지 구축
- **배포 환경:** GitHub Pages (별도 백엔드 없이 정적 파일 서빙)
- **핵심 구조:** 메인 지구(지구-199999)를 단일 핵심 타임라인으로 고정하고, 타 지구(판타스틱 4, 엑스맨, 지구-838 등)는 메인 사건에 연결되는 분기 배지(토글/모달)로 처리

---

## 2. 기술 스택 및 제약 사항
- **Frontend:** Vanilla HTML5, CSS3 (Flexbox/Grid, CSS Variables), Vanilla JavaScript (ES6+ Modules)
- **CSV 파싱:** 외부 CDN 의존성을 최소화하거나 경량 라이브러리(예: PapaParse CDN 또는 RFC 4180 준수 자체 파서) 사용. 셀 내 다중 값은 파이프(`|`) 구분자 사용
- **경로 규칙:** GitHub Pages 서브패스 배포(`https://<user>.github.io/<repo>/`)를 고려해 모든 리소스(`data/*.csv`, `assets/images/*`)는 **상대 경로(`./data/...`, `./assets/...`)**로 참조
- **이미지 Fallback:** 지정된 로컬 이미지가 존재하지 않을 경우 깨진 이미지 아이콘 대신 CSS 기반 기본 플레이스홀더(인물 이니셜 또는 영화 제목 텍스트 카드) 표시

---

## 3. 디렉터리 구조
```text
project-root/
├── index.html
├── css/
│   └── style.css          # 모바일 우선 반응형 스타일 (다크모드 기본)
├── js/
│   ├── app.js             # 진입점, 탭 라우팅, 전역 상태 관리
│   ├── csvLoader.js       # CSV fetch 및 파싱, 데이터 인덱싱
│   └── renderers/
│       ├── timeline.js    # 연표 탭 (메인 라인, 멀티버스 토글, 인물 필터)
│       ├── characters.js  # 인물 탭 (세력별 그룹화, 프로필 카드)
│       ├── movies.js      # 영화/드라마 탭 (포스터, 필수도 필터)
│       └── factions.js    # 세력 탭 (6개 핵심 세력 + 과거/빌런 그룹)
├── data/
│   ├── factions.csv
│   ├── characters.csv
│   ├── movies.csv
│   ├── events.csv
│   └── character_arcs.csv
└── assets/
    └── images/
        ├── characters/    # 파일명 규칙: {char_id}.webp (또는 .jpg/.png)
        ├── posters/       # 파일명 규칙: {movie_id}.webp (또는 .jpg/.png)
        └── factions/      # 파일명 규칙: {faction_id}.png (선택)
```

---

## 4. CSV 데이터 스키마 명세

모든 CSV는 UTF-8(BOM 없음), 쉼표(`,`) 구분, 텍스트 내 쉼표 포함 시 큰따옴표(`"`) 감싸기 원칙을 따릅니다.

### 4.1 `factions.csv` (세력 정의)
- **포함 범위:** 어벤져스, 뉴 어벤져스, 와칸다 & 탈로칸, 판타스틱 4, 엑스맨, TVA (핵심 6개 세력) + 과거 핵심/빌런 그룹(`FAC_LEGACY`, `FAC_VILLAIN`)
- **컬럼:**
  - `faction_id` (PK, 예: `FAC_AVG`, `FAC_NEW_AVG`, `FAC_WAKANDA`, `FAC_F4`, `FAC_XMEN`, `FAC_TVA`, `FAC_LEGACY`, `FAC_VILLAIN`)
  - `name` (표시명)
  - `universe_id` (소속 지구 코드, 예: `Earth-199999`, `Earth-828`, `Earth-10005`, `TVA`)
  - `universe_label` (표시용 세계관명, 예: `메인 지구`, `판타스틱 4 유니버스`)
  - `theme_color` (HEX 컬러코드, 배지 및 카드 포인트용)
  - `logo_path` (상대 경로, 예: `./assets/images/factions/FAC_AVG.png`)
  - `summary` (세력 설명)
  - `doomsday_role` (둠스데이에서의 역할/위치)

### 4.2 `characters.csv` (인물 정보)
- **포함 범위:** 둠스데이 주요 6개 세력 30명 + 닥터 둠 + 서사 이해에 필수적인 과거 핵심 인물(토니 스타크, 타노스, 나타샤 로마노프 등)
- **컬럼:**
  - `char_id` (PK, 예: `CHAR_STEVE`, `CHAR_SAM`, `CHAR_DOOM`)
  - `name` (본명, 예: `샘 윌슨`)
  - `hero_name` (히어로/이명, 예: `캡틴 아메리카`)
  - `faction_id` (FK -> `factions.csv`)
  - `is_legacy` (`true` / `false`, 과거 핵심 인물 구분용)
  - `origin_universe` (출신 지구)
  - `status` (현재 상태, 예: `활동 중`, `사망`, `은퇴`, `신격화`)
  - `first_movie_id` (FK -> `movies.csv`, 최초 등장 작품)
  - `image_path` (상대 경로, 예: `./assets/images/characters/CHAR_SAM.webp`)
  - `one_liner` (입문자용 한 줄 요약)
  - `doomsday_hook` (둠스데이 관람 시 주목 포인트)

### 4.3 `movies.csv` (영화 및 드라마 목록)
- **포함 범위:** 둠스데이 직결 핵심 작품 + 메인 시리즈(어벤져스 1~4 등) + 포함 인물들의 최초 등장 작품
- **컬럼:**
  - `movie_id` (PK, 예: `MOV_IRONMAN1`, `MOV_ENDGAME`, `DRM_LOKI`)
  - `title` (작품명)
  - `media_type` (`영화` / `드라마`)
  - `release_year` (개봉/방영 연도)
  - `in_universe_year` (작중 시점 표시 문자열)
  - `universe_id` (주 배경 지구)
  - `saga` (`인피니티 사가` / `멀티버스 사가` / `타 유니버스`)
  - `priority` (`필수` / `권장` / `최초등장`)
  - `poster_path` (상대 경로, 예: `./assets/images/posters/MOV_ENDGAME.webp`)
  - `summary` (핵심 줄거리 요약)
  - `key_char_ids` (`|` 구분자, 주요 등장인물 ID 목록)

### 4.4 `events.csv` (연표 사건 데이터)
- **컬럼:**
  - `event_id` (PK, 예: `EVT_010_WW2`)
  - `sort_order` (정렬용 정수, 예: `10`, `20`, `30`)
  - `display_year` (화면 표시 연도 문자열, 예: `1940년대`, `2023년`, `시점 미상`)
  - `era` (`태동기` / `인피니티 사가` / `멀티버스 사가`)
  - `title` (사건명)
  - `universe_id` (발생 지구)
  - `branch_type` (`MAIN` / `MULTIVERSE_BRANCH`)
  - `linked_main_event_id` (`MULTIVERSE_BRANCH`인 경우 연결될 메인 사건의 `event_id`, 아니면 빈 값)
  - `movie_id` (FK -> `movies.csv`)
  - `importance` (`CORE` / `DETAIL`)
  - `summary` (사건 요약 — 스포일러 블러 없이 평문 노출)
  - `char_ids` (`|` 구분자, 관련 인물 ID 목록)

### 4.5 `character_arcs.csv` (인물별 생애 매핑)
- **컬럼:**
  - `char_id` (FK -> `characters.csv`)
  - `event_id` (FK -> `events.csv`)
  - `phase_label` (해당 시점 인물의 단계, 예: `각성`, `전성기`, `은퇴`, `타락`)
  - `personal_impact` (해당 사건이 이 인물에게 미친 개인적 변화 요약)

---

## 5. UI/UX 및 기능 명세

### 5.1 레이아웃 및 내비게이션 (모바일 우선)
- **뷰포트 기준:** 360px ~ 430px 모바일 화면을 1차 기준으로 설계, 태블릿/PC에서는 최대 폭(`max-width: 768px` 또는 `960px`) 중앙 정렬
- **탭 구성 (4개):** 화면 하단 고정 탭 바(또는 상단 스티키 탭 바)
  1. `연표` (기본 활성 탭)
  2. `인물`
  3. `영화`
  4. `세력`
- **스포일러 블러:** 미적용 (모든 텍스트 기본 노출)

### 5.2 탭별 상세 기능
1. **연표 탭 (`timeline.js`)**
   - **상단 필터 바:**
     - 난이도 토글: `[핵심 요약 (CORE)]` / `[전체 보기 (ALL)]`
     - 인물 필터 드롭다운(또는 가로 스크롤 칩): 특정 인물 선택 시 해당 인물이 포함된 사건(`events.char_ids` 또는 `character_arcs`)만 필터링하여 표시. 필터 활성 시 각 사건 카드 하단에 `character_arcs.personal_impact` 박스를 추가로 강조 노출
   - **메인 타임라인 렌더링:** `branch_type === 'MAIN'` 사건을 `sort_order` 순으로 세로 타임라인 배치
   - **멀티버스 분기 UI:** 특정 메인 사건에 연결된 `MULTIVERSE_BRANCH` 사건이 존재할 경우, 해당 메인 사건 카드 하단에 **`[멀티버스 접점: 지구-XXX 외 N건]`** 배지 표시
   - **배지 인터랙션:** 배지 클릭 시 **인라인 토글 펼침** 또는 **바텀 시트(모달)**로 해당 멀티버스 분기 사건의 상세 내용(지구명, 사건 요약, 관련 작품) 표시
2. **인물 탭 (`characters.js`)**
   - 세력별 아코디언 또는 상단 세력 필터 칩 제공
   - 프로필 카드: 로컬 프로필 이미지, 히어로명/본명, 소속 세력 배지, 한 줄 요약
   - 카드 내 **`[이 인물의 연표 보기]`** 버튼 클릭 시 `연표` 탭으로 즉시 전환되며 해당 인물 필터가 자동 적용됨
3. **영화 탭 (`movies.js`)**
   - 필터: `[전체]` / `[필수]` / `[권장]` / `[최초등장]` 및 미디어 타입(`영화`/`드라마`)
   - 포스터 카드: 로컬 포스터 이미지, 작품명, 개봉/작중 연도, 필수도 배지, 요약, 주요 등장인물 태그(클릭 시 인물 정보 이동 또는 필터링)
4. **세력 탭 (`factions.js`)**
   - 6개 핵심 세력(+ 과거/빌런 그룹) 카드 리스트
   - 세력 테마 컬러 포인트, 소속 세계관, 둠스데이에서의 역할, 소속 멤버 칩 목록(클릭 시 인물 탭의 해당 캐릭터로 이동)

---

## 6. 구현 단계 (Execution Plan)

1. **Phase 1 — 프로젝트 스캐폴딩 및 초기 CSV 생성**
   - 디렉터리 구조 생성 및 `assets/images/` 하위 폴더 세팅
   - 5개 CSV 파일의 헤더 및 최소 동작 검증용 샘플 데이터 작성
2. **Phase 2 — 데이터 로더 및 상태 관리 구현**
   - `csvLoader.js`: 5개 CSV 비동기 병렬 로드(`Promise.all`), 파이프(`|`) 배열 파싱, ID 기반 Map 인덱싱
   - `app.js`: 탭 전환, 선택된 인물 필터 상태, 난이도 토글 상태 관리
3. **Phase 3 — 4개 탭 UI 및 인터랙션 구현**
   - 모바일 우선 `style.css` 작성 (다크모드 기본, 세력별 테마 컬러 적용)
   - `timeline.js`: 메인 타임라인 + 멀티버스 분기 배지 토글/바텀시트 + 인물 필터링
   - `characters.js`, `movies.js`, `factions.js` 렌더링 및 탭 간 크로스 링크 연결
4. **Phase 4 — 이미지 Fallback 및 로컬 서버 검증**
   - 로컬 테스트 서버(`python -m http.server` 등)로 CORS 없이 CSV 로드 확인
   - 이미지 누락 시 Fallback UI 정상 동작 여부 확인
   - 모바일 뷰포트(375px) 기준 가로 스크롤 이탈 및 터치 영역 점검
5. **Phase 5 — GitHub Pages 배포 확인**
   - 상대 경로 리소스 로딩 검증 및 최종 데이터(`data/*.csv`) 채우기

---

## 7. 검수 기준 (Acceptance Criteria)
- [ ] GitHub Pages 서브패스 환경에서 5개 CSV 파일이 오류 없이 로드된다.
- [ ] 메인 타임라인에 타 지구 사건이 섞이지 않고, 연결된 멀티버스 배지 클릭 시 상세 정보가 정상 노출된다.
- [ ] 연표 탭에서 인물 필터 적용 시 해당 인물의 사건과 `personal_impact`가 정확히 표시된다.
- [ ] 인물 탭에서 `[이 인물의 연표 보기]` 클릭 시 연표 탭으로 이동하며 필터가 연동된다.
- [ ] 로컬 이미지 파일이 없는 상태에서도 레이아웃이 깨지지 않고 Fallback UI가 표시된다.
- [ ] 375px 모바일 화면에서 텍스트 잘림이나 불필요한 가로 스크롤이 발생하지 않는다.