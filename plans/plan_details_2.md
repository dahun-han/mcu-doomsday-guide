# MCU 세계관 연표 웹 앱 2차 고도화 작업 명세서 (`plan_v2.md`)

## 1. 작업 개요
1차 구축이 완료된 정적 웹 앱(GitHub Pages)에 다음 4가지 편의 기능을 추가한다.
1. 상단 링크 공유 버튼 (현재 탭·필터 상태가 포함된 상세 URL 공유)
2. 공유 시 표시될 Open Graph(OG) 이미지 및 설명 메타 태그
3. 스포일러 블러 체크박스 (기본값: 켜짐)
4. 다크/라이트 테마 변경 토글

---

## 2. 기능별 상세 명세

### 2.1 상단 헤더 유틸리티 바
- **위치:** 상단 헤더 우측 (375px 모바일 뷰포트에서 줄바꿈이나 가로 스크롤이 발생하지 않도록 아이콘 및 간결한 라벨로 배치)
- **구성 요소:**
  1. 스포일러 가리기 체크박스 (`[v] 스포일러 가림`)
  2. 테마 변경 토글 버튼 (다크/라이트 아이콘)
  3. 링크 공유 버튼 (공유 아이콘)

### 2.2 링크 공유 및 상세 URL 상태 동기화
- **URL 쿼리 파라미터 동기화 (`app.js`):**
  - 사용자가 탭을 전환하거나 연표 필터를 변경할 때마다 `window.history.replaceState()`로 URL을 갱신한다.
  - 지원 파라미터:
    - `tab`: `timeline` | `characters` | `movies` | `factions`
    - `char`: 선택된 `char_id` (예: `CHAR_STEVE`)
    - `mode`: `CORE` | `ALL`
  - 예시: `https://<user>.github.io/<repo>/?tab=timeline&char=CHAR_STEVE&mode=ALL`
- **초기 상태 복원:** 페이지 최초 로드 시 `URLSearchParams`를 파싱해 해당 탭과 필터 상태를 즉시 복원한다. (유효하지 않은 파라미터 값은 무시하고 기본값 적용)
- **공유 버튼 동작:**
  1. `navigator.share` 지원 환경(모바일 HTTPS 등): OS 기본 공유 시트 호출 (`title`, `text`, `url: window.location.href`)
  2. 미지원 환경(PC 브라우저 등): `navigator.clipboard.writeText(window.location.href)` 실행 후 화면 하단에 토스트 메시지(`현재 화면 링크가 복사되었습니다.`) 2초간 노출

### 2.3 OG (Open Graph) 이미지 및 메타 태그 (`index.html`)
- `<head>` 내에 Open Graph 및 Twitter Card 메타 태그를 추가한다.
- **경로 주의사항:** 외부 메신저 크롤러(카카오톡, 디스코드 등) 인식을 위해 `og:url`과 `og:image`는 반드시 GitHub Pages **절대 경로**로 작성한다. (배포 저장소 정보에 맞게 `<user>`, `<repo>` 치환 필요)
- **이미지 파일:** `./assets/images/og-image.png` 경로에 배치 (권장 규격: `1200 × 630 px`, PNG 또는 JPG 포맷)
- **추가 태그 목록:**
  - `og:type`: `website`
  - `og:title`: `MCU 세계관 연표 — 어벤져스: 둠스데이 입문 가이드`
  - `og:description`: `어벤져스: 둠스데이 관람 전 필수 사건 연표, 주요 인물 생애, 멀티버스 세력 구도를 한눈에 정리한 가이드`
  - `og:url`: `https://<user>.github.io/<repo>/`
  - `og:image`: `https://<user>.github.io/<repo>/assets/images/og-image.png`
  - `twitter:card`: `summary_large_image`

### 2.4 스포일러 블러 (기본값: 켜짐)
- **CSV 데이터 확장 (`data/events.csv`):**
  - `is_spoiler` 컬럼 추가 (`true` / `false`). 주요 사망·반전·엔딩 관련 사건에 `true` 지정.
  - (선택) `characters.csv`의 `status` 중 사망·은퇴 등 스포일러성 상태값도 블러 대상 클래스(`.spoiler-target`)로 지정 가능.
- **기본값 및 상태 저장:**
  - `localStorage` 키(`mcu_spoiler_blur`)가 존재하지 않을 경우 기본값은 **`true` (블러 켜짐)**으로 설정.
  - 체크박스 상태 변경 시 `localStorage`에 즉시 저장하고 루트 요소(`document.documentElement` 또는 `body`)에 `.spoiler-blur-active` 클래스를 토글한다.
- **블러 스타일 및 개별 해제:**
  - `.spoiler-blur-active .spoiler-target`: `filter: blur(5px); user-select: none; cursor: pointer; transition: filter 0.2s ease;`
  - 사용자가 블러 처리된 특정 텍스트/영역을 클릭(터치)하면 해당 요소에 `.revealed` 클래스를 토글(`filter: none; user-select: auto;`)해 개별 확인을 허용한다.

### 2.5 테마 변경 토글 (다크 / 라이트 모드)
- **CSS 변수 구조 (`css/style.css`):**
  - `:root`에 다크 모드 기본 색상 변수 정의 (`--bg-primary`, `--bg-card`, `--text-primary`, `--text-secondary`, `--border-color` 등).
  - `[data-theme="light"]` 선택자에 라이트 모드 색상 변수 세트 정의.
- **초기 로드 깜빡임(FOUC) 방지:**
  - `index.html`의 `<head>` 상단에 짧은 인라인 스크립트를 배치해 `localStorage`의 `mcu_theme` 값(`dark` | `light`)을 DOM 렌더링 전에 `document.documentElement.dataset.theme`에 즉시 적용한다.
- **가독성 보정:**
  - `factions.csv`의 `theme_color` 중 명도가 높은 색상(예: 노란색 계열)은 라이트 모드에서 흰 배경 위 텍스트 색상으로 직접 사용하지 않고, 카드 좌측 포인트 보더(`border-left`)나 어두운 텍스트가 조합된 배지 배경으로만 적용해 명암비를 유지한다.

---

## 3. 수정 및 추가 대상 파일
- `index.html`: OG 메타 태그 추가, 테마 FOUC 방지 인라인 스크립트 추가, 헤더 유틸리티 바 마크업 추가
- `css/style.css`: `[data-theme="light"]` 변수 세트, `.spoiler-blur-active` / `.revealed` 스타일, 토스트 메시지 스타일 추가
- `js/app.js`: URL 쿼리 파라미터 동기화 및 복원, 공유 버튼 및 토스트 로직, 스포일러 블러 및 테마 상태 관리(`localStorage`)
- `js/renderers/timeline.js`: `is_spoiler === 'true'` 항목에 `.spoiler-target` 클래스 부여 및 개별 클릭 해제 이벤트 바인딩
- `data/events.csv`: `is_spoiler` 컬럼 추가
- `assets/images/og-image.png`: OG 공유용 대표 이미지 파일 추가

---

## 4. 구현 단계 (Execution Plan)
1. **Phase 1 — 메타 태그 및 테마 기반 작업**
   - `index.html`에 OG 메타 태그 및 테마 초기화 인라인 스크립트 추가
   - `css/style.css`에 라이트 모드 변수 세트 및 헤더 유틸리티 바·토스트 스타일 정의
2. **Phase 2 — 스포일러 블러 데이터 및 UI 연동**
   - `data/events.csv`에 `is_spoiler` 컬럼 추가
   - 기본값 `true` 기반 체크박스 상태 관리 및 개별 터치 해제 로직 구현
3. **Phase 3 — 상세 URL 동기화 및 공유 기능 구현**
   - 탭·인물 필터·난이도 변경 시 `history.replaceState` 연동 및 초기 로드 파싱 구현
   - `navigator.share` / 클립보드 복사 폴백 및 토스트 알림 구현
4. **Phase 4 — 크로스 체크 및 배포 검증**
   - 시크릿 창 최초 접속 시 스포일러 블러 기본 켜짐 여부 확인
   - 상세 URL 복사 후 새 탭 접속 시 동일한 탭/인물 필터 상태 복원 확인

---

## 5. 검수 기준 (Acceptance Criteria)
- [ ] 최초 접속 시(`localStorage` 초기화 상태) 스포일러 블러가 기본 켜짐 상태이며, 블러 영역 클릭 시 해당 항목만 개별 해제된다.
- [ ] 특정 인물 필터를 적용한 상태에서 공유 버튼으로 복사한 URL로 접속하면, 해당 탭과 인물 필터가 그대로 복원된다.
- [ ] `navigator.share` 미지원 환경에서 공유 버튼 클릭 시 클립보드 복사와 토스트 메시지가 정상 동작한다.
- [ ] 다크/라이트 모드 전환 시 새로고침해도 테마가 유지되며, 라이트 모드에서 세력 컬러로 인한 텍스트 가독성 저하가 없다.
- [ ] `index.html`의 `og:image`, `og:url`이 절대 경로로 작성되어 있다.
- [ ] 375px 모바일 화면에서 헤더 유틸리티 바가 깨지거나 가로 스크롤을 유발하지 않는다.