# **어벤져스: 둠스데이 입문자용 MCU 세계관 연표 HTML 제작을 위한 원본 데이터 조사 보고서**

2026년 12월 16일\~18일 전 세계 극장 개봉이 예정된 《어벤져스: 둠스데이》 관람을 앞둔 MCU 입문자에게 세계관을 설명하는 단일 HTML 웹 페이지(안티그래비티 작업) 제작용 원본 데이터와 5개 CSV 스키마 명세를 조사·정리했다1. 조사 결과, 제시된 멀티버스 지구 목록 13개 가운데 《둠스데이》 본편에 직접 합류하는 핵심 축은 **지구-199999(616)**, **지구-828**, **지구-10005**, 그리고 시간선 밖의 **TVA**로 압축되며, 나머지 10개 지구는 주로 《왓 이프...?》와 《닥터 스트레인지: 대혼돈의 멀티버스》에서 파생된 독립 세계관으로 구분된다1.  
입문자용 원본 데이터를 설계할 때는 *공식 설정·예고편·기공개작(《엔드게임 앙코르》, 《썬더볼츠》, 《판타스틱 4: 새로운 출발》 등)으로 확인된 사실*\*과 **온라인 커뮤니티의 미확인 유출 루머 및 팬 추측**을 엄격히 분리해야 한다9. 본 보고서는 공식 확인 정보를 토대로 멀티버스 지구 분류 기준, 6개 영웅 세력(및 메인 빌런 닥터 둠)의 구도, 지정 30인(+ 닥터 둠)의 프로필, 주요 작품 연대기, 메인 타임라인·분기 노드 구조, 그리고 5개 CSV 파일의 정합성 검증 결과를 제공한다.

## **1\. 멀티버스 지구 목록 공식 설정 및 분류 기준**

### **1.1. 표 구조 오해 방지 및 13개 지구 공식 현황**

기존 위키 문서의 지구 목록 표가 3열(메인 유니버스 / 판타스틱 4 유니버스 / 엑스맨 유니버스)로 배치되어 있으나, 이는 첫 번째 행의 대표 세계관 3개(지구-199999, 지구-828, 지구-10005)를 나란히 놓은 시각적 배열일 뿐, 하단 행의 지구들이 판타스틱 4나 엑스맨에 속한다는 의미는 아니다12. 실제로 **지구-828만 판타스틱 4 유니버스**이고 **지구-10005만 엑스맨 유니버스**이며, 나머지 10개 지구는 《닥터 스트레인지: 대혼돈의 멀티버스》 또는 애니메이션 《왓 이프...?》에 등장한 별개의 평행우주들이다5.

| 지구 번호 / 명칭 | 실제 소속 계열 | 공식 등장 작품 | 핵심 설정 및 MCU 메인 서사와의 접점 | HTML 배치 등급 |
| :---- | :---- | :---- | :---- | :---- |
| **지구-199999 (지구-616)** | MCU 메인 유니버스 (신성한 시간선) | 《아이언맨》\~《어벤져스: 둠스데이》 주력 작품 전체6 | 어벤져스, 뉴 어벤져스, 와칸다·탈로칸의 근거지. 《둠스데이》 인커전의 중심 축1. | **메인 축 (MAIN)** |
| **지구-828** | 판타스틱 4 유니버스 | 《판타스틱 4: 새로운 출발》, 《어벤져스: 둠스데이》1 | 1960년대풍 레트로 퓨처리즘 우주(원작자 잭 커비의 생일 8월 28일에서 번호 유래). 라트베리아의 군주 닥터 둠과 판타스틱 4의 출신지1. | **핵심 분기 (BRANCH)** |
| **지구-10005** | 엑스맨 유니버스 (구 폭스 계열) | 《엑스맨》 시리즈, 《데드풀과 울버린》, 《더 마블스》(유력 추정), 《어벤져스: 둠스데이》1 | 뮤턴트들이 공존하는 우주. 앵커 존재(울버린) 사망으로 붕괴 위기를 겪었으나 임시 수습되었고, 이후 인커전으로 메인 우주와 충돌21. | **핵심 분기 (BRANCH)** |
| **지구-838** | 평행우주 (일루미나티) | 《닥터 스트레인지: 대혼돈의 멀티버스》7 | 자연 친화적이고 평화로운 세계로 일루미나티(838 리드 리처즈, 838 프로페서 X 등)가 존재. 멸망한 차원과 대비되는 평행우주 사례8. | **보조 분기 (참고 노드)** |
| **시니스터 스트레인지의 차원** | 붕괴된 평행우주 | 《닥터 스트레인지: 대혼돈의 멀티버스》8 | 시니스터 스트레인지를 제외한 모든 생명체가 사망·멸종하고 건물이 기하학적으로 꼬인 채 서서히 붕괴되어 가는 폐허8. | **보조 분기 (참고 노드)** |
| **지구-82111** | 《왓 이프...?》 1화 (캡틴 카터) | 《왓 이프...?》, 《어벤져스: 엔드게임 앙코르》5 | 스티브 로저스 대신 페기 카터가 슈퍼솔저가 된 세계7. 《엔드게임 앙코르》 TVA 장면에서 인커전으로 소멸하는 세계 중 하나로 확인됨27. | **사전 / 인커전 예시** |
| **지구-21818** | 《왓 이프...?》 2화 (트찰라 스타로드) | 《왓 이프...?》5 | 욘두가 피터 퀼 대신 트찰라를 데려가 '트찰라 스타로드(래비저)'가 된 세계5. | **사전 격리 (지엽적)** |
| **지구-51825** | 《왓 이프...?》 3화 (어벤져스 암살) | 《왓 이프...?》5 | 행크 핌(옐로재킷)이 어벤져스 후보들을 암살하고 로키가 왕으로 군림하는 세계5. | **사전 격리 (지엽적)** |
| **지구-91233** | 《왓 이프...?》 4화 (스트레인지 슈프림) | 《왓 이프...?》6 | 타락한 '닥터 스트레인지 슈프림'이 등장하는 세계6. | **사전 격리 (지엽적)** |
| **지구-89521** | 《왓 이프...?》 5화 / 《마블 좀비스》 | 《왓 이프...?》, 《마블 좀비스》6 | 《왓 이프...?》 및 《마블 좀비스》의 좀비 사태가 발생한 세계6. | **사전 격리 (지엽적)** |
| **지구-32938** | 《왓 이프...?》 6화 (왕 킬몽거) | 《왓 이프...?》5 | 킬몽거가 텐 링즈와 얽히며 왕이 되어 전쟁을 벌이는 세계5. | **사전 격리 (지엽적)** |
| **지구-72124** | 《왓 이프...?》 7화 (파티 토르) | 《왓 이프...?》6 | '파티 왕자 토르'와 로키가 등장하는 평행세계6. | **사전 격리 (지엽적)** |
| **지구-29929** | 《왓 이프...?》 8화 (인피니티 울트론) | 《왓 이프...?》6 | 울트론이 비전의 몸을 차지해 '인피니티 울트론'이 된 세계6. | **사전 격리 (지엽적)** |

《더 마블스》(2023) 쿠키 영상에서 모니카 램보가 넘어가 켈시 그래머의 비스트와 마리아 램보(바이너리)를 만난 우주는 대체로 지구-10005로 여겨지나29, 공식적으로 변종 우주인지 여부는 아직 확정되지 않아 일부 매체와 팬덤 간 이견이 남아 있다26. 또한 메인 지구 표기인 지구-199999와 지구-616은 영화 내부 호칭(616)과 기존 마블 코믹스 및 위키 분류(199999)가 병용되므로1, CSV 데이터에서는 Earth-199999 (616) 형태로 병기하는 편이 입문자의 혼란을 줄인다.

### **1.2. 메인 연표 연결 노드와 참고 사전 분리 기준**

입문자가 연대기 흐름을 잃지 않게 하려면 지구별 노출 범위를 세 단계로 통제해야 한다. 첫째, Earth-199999 (616)만 단일 수직·수평 타임라인 축(MAIN)에 시간순으로 배치한다. 둘째, 《둠스데이》의 주역 세력이 직접 넘어오는 Earth-828, Earth-10005, TVA와 멀티버스 충돌(인커전)의 파괴력을 시각적으로 설명해 주는 Earth-838, 시니스터 스트레인지의 차원, Earth-82111만 메인 사건 카드 옆에 분기 노드(MULTIVERSE\_BRANCH)로 연결한다1. 셋째, 《왓 이프...?》 중심의 나머지 7개 지구(21818, 51825, 91233, 89521, 32938, 72124, 29929)는 연표 라인에서 완전히 배제하고 별도의 \[멀티버스 참고 사전\] 탭이나 하단 아코디언에만 격리해 둔다6.

## **2\. 핵심 6개 세력 및 어벤져스: 둠스데이 서사 배경**

### **2.1. 6개 영웅 세력 및 빌런 진영 구조**

《어벤져스: 둠스데이》는 《썬더볼츠\*》 사건 14개월 뒤 멀티버스가 붕괴하는 상황에서 세 개 우주의 히어로 집단과 TVA가 집결해 닥터 둠에 맞서는 구도를 취한다1. 다만 첨부된 6개 영웅 세력만으로 데이터를 구성하면 메인 빌런인 닥터 둠의 소속 외래키가 누락되므로, 세력 테이블(factions.csv)에는 닥터 둠 전용 세력 행(FAC\_DOOM)을 함께 포함해야 데이터 정합성이 유지된다.

| 세력 ID | 세력명 | 주 활동 우주 | 결성 경위 및 팀 정체성 | 《어벤져스: 둠스데이》 합류 역할 |
| :---- | :---- | :---- | :---- | :---- |
| FAC\_AVG | **어벤져스** | Earth-199999 (616) | 《브레이브 뉴 월드》 이후 샘 윌슨(캡틴 아메리카)이 재건 중인 정통 히어로 팀1. '뉴 어벤져스'와 팀명·상표권을 두고 법적·내부적 갈등 중35. | 스티브 로저스·토르 등 원년 멤버와 신진 영웅이 합류해 지구 방위의 구심점 역할 수행1. |
| FAC\_NAVG | **뉴 어벤져스** | Earth-199999 (616) | CIA 국장 발렌티나에게 이용당하던 안티히어로들이 밥(센트리)을 구하고 뉴욕을 지킨 뒤 공식 발표한 팀33. 구 어벤져스 타워를 거점으로 사용41. | 독자 활동 중 우주 궤도에 진입한 판타스틱 4 우주선을 최초 목격하며 멀티버스 위기 인지16. |
| FAC\_WAK | **와칸다 & 탈로칸** | Earth-199999 (616) | 《와칸다 포에버》의 무력 충돌 끝에 평화 동맹을 맺은 비브라늄 보유 양대 왕국43. 음바쿠가 와칸다 국왕, 슈리가 블랙 팬서 역할을 분담2. | 지구-828에서 넘어온 판타스틱 4(벤 그림 등)와 조우하며, 막강한 국가적·군사적 전력으로 전선 방어2. |
| FAC\_F4 | **판타스틱 4** | Earth-828 | 1960년대풍 타 우주에서 활약하는 가족 영웅 팀7. 닥터 둠과 같은 우주 출신으로, 리더 리드 리처즈와 둠은 대학 시절 친구이자 숙적 관계1. | 《썬더볼츠\*》 쿠키에서 우주선을 타고 메인 지구로 진입33. 닥터 둠이 아들 프랭클린 리처즈를 노리면서 싸움에 휘말림16. |
| FAC\_XMEN | **엑스맨** | Earth-10005 | 구 폭스 실사 시리즈 기반의 돌연변이(뮤턴트) 영웅 집단16. 프로페서 X와 매그니토를 중심으로 인류와의 공존과 생존을 두고 활동해 온 베테랑 팀37. | 인커전과 다중우주 충돌 위기 속에서 메인 어벤져스 등 타 우주 영웅들과 조우·합류1. |
| FAC\_TVA | **TVA** | 시간선 밖 (TVA) | 시공간 분기점을 관리·감시하는 조직. 《로키》 시즌 2 이후 '이야기의 신(신 로키)'이 멀티버스 나무를 지탱하는 체제에서 타임라인 감시16. | 《엔드게임 앙코르》에서 3,000건의 인커전과 멀티버스 나무 고사를 관측27. 로키가 직접 스티브·페기에게 접촉하며 개입 시작27. |
| FAC\_DOOM | **닥터 둠 (빌런)** | Earth-828 | 동유럽 라트베리아의 절대 군주 빅터 본 둠 1인 중심의 적대 세력1. 천재 과학자이자 흑마법사1. | 멀티버스가 붕괴하는 가운데 각 우주의 영웅·능력을 수집하고 모든 세력을 절체절명의 위기로 몰아넣는 핵심 위협1. |

### **2.2. 닥터 둠 및 멀티버스 인커전 핵심 서사 (확정 사실 vs. 루머 구분)**

로버트 다우니 주니어가 연기하는 빅터 본 둠은 **토니 스타크의 변종(Variant)이 아닌 별개의 인물**임을 케빈 파이기 마블 스튜디오 사장이 공식 확인했다1. 다만 조 루소 감독은 《엔드게임 앙코르》 쿠키에서 2008년 《아이언맨》의 망치질 소리에 맞춰 둠이 가면을 제련하는 장면을 배치함으로써 선과 악의 이중성을 대비시켰다고 밝혔다11. 둠은 아이를 잃은 트라우마로 흑마법을 익히고 현재 우주 질서에 깊은 경멸을 품은 고딕적이고 자아 중심적인 인물로 묘사된다1.  
공식 작품과 추가 영상을 통해 확인된 《둠스데이》 직전의 인과관계는 다음 네 단계로 이어진다.

> 1. 《캡틴 아메리카: 브레이브 뉴 월드》 쿠키에서 새뮤얼 스턴스(리더)가 샘 윌슨에게 외부 세계(멀티버스)의 위협이 다가오고 있음을 경고했다54.  
> 2. 《판타스틱 4: 새로운 출발》 본편 4년 뒤 시점의 미드 크레딧에서 녹색 망토와 금속 가면을 든 닥터 둠이 어린 프랭클린 리처즈 앞에 나타났다17.  
> 3. 《썬더볼츠\*》 본편 14개월 뒤 쿠키에서 4 로고가 그려진 차원 간 우주선(판타스틱 4)이 지구-616 궤도에 진입했다33.  
> 4. 《어벤져스: 엔드게임 앙코르》(2026년 9월 재개봉 추가 영상)에서 ① 신 로키가 1940년대의 스티브 로저스·페기 카터 부부를 찾아와 도우러 왔다고 말하고, ② 《스파이더맨: 브랜드 뉴 데이》 이후 지하 시설에 격리 중이던 브루스 배너를 닥터 둠이 녹색 마법 룬과 함께 수집(collect)해 가며, ③ TVA의 모비우스와 O.B.가 3,000건에 달하는 인커전 폭주와 멀티버스 나무의 고사를 목격한다11.

반면 온라인 커뮤니티와 비공식 스포일러 창구에는 "둠이 스티브 로저스 앞에서 아들 제임스를 죽인다", "둠이 중세풍 배틀월드를 건설한다", "완다가 진 그레이를 죽인다", "비스트가 스파이더맨 우주를 파괴할 폭탄을 설계한다" 등의 내용이 퍼져 있으나9, 이는 **비공식 유출 루머 또는 팬 추측**이므로9 입문자용 원본 데이터(events.csv)에는 기정사실로 포함하지 않아야 한다.

## **3\. 지정 30인 및 핵심 빌런 상세 프로필**

입문자용 HTML의 characters.csv에 즉시 반영할 수 있도록 지정된 30명(6개 세력)과 메인 빌런 닥터 둠까지 총 31명의 데이터를 정규화했다.

| char\_id | 이름 / 히어로명 | 세력 ID | 출신 우주 | 첫 등장 작품 | 최신 상태 (2026년 12월 기준) | 입문자용 한 줄 요약 |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| CHAR\_STEVE | 스티브 로저스 / 노마드 (구 캡틴 아메리카) | FAC\_AVG | Earth-199999 | 《퍼스트 어벤져》 (2011)58 | 1940년대로 돌아가 페기 카터와 가정을 꾸렸으나 《둠스데이》에서 복귀1. | 2차 대전의 참전 용사이자 초대 캡틴 아메리카. 샘에게 방패를 물려주고 은퇴했으나 멀티버스 위기로 다시 나선다1. |
| CHAR\_THOR | 토르 오딘슨 / 토르 | FAC\_AVG | Earth-199999 | 《토르》 (2011)49 | 제인 포스터를 잃고 양녀 '러브'를 키우다 다시 전사의 면모로 복귀1. | 아스가르드의 천둥의 신이자 원년 어벤져스. 소중한 이를 잃은 뒤에도 전사로서 전투를 통해 의미를 찾는다1. |
| CHAR\_SAM | 샘 윌슨 / 캡틴 아메리카 (구 팔콘) | FAC\_AVG | Earth-199999 | 《윈터 솔져》 (2014)58 | 레드 헐크 사태 해결 후 정식 어벤져스 재건 중1. | 초인 혈청 없는 인간 히어로. 스티브의 방패를 물려받은 현 캡틴 아메리카로, 뉴 어벤져스와 팀명 갈등 중1. |
| CHAR\_SCOTT | 스콧 랭 / 앤트맨 | FAC\_AVG | Earth-199999 | 《앤트맨》 (2015)58 | 딸 캐시와 함께하며 어벤져스 본대에 합류1. | 슈트로 신체 크기를 자유롭게 조절하며 딸 캐시와 함께 어벤져스에 합류한 히어로1. |
| CHAR\_SHANG | 쉬 샹치 / 샹치 | FAC\_AVG | Earth-199999 | 《샹치와 텐 링즈의 전설》 (2021)15 | 텐 링즈를 보유한 채 어벤져스 팀에 합류37. | 고대 무기 '텐 링즈'를 다루며 2021년 데뷔 이후 어벤져스 전력으로 합류37. |
| CHAR\_JOAQUIN | 호아킨 토레스 / 팔콘 | FAC\_AVG | Earth-199999 | 《팔콘과 윈터 솔져》 (2021)34 | 《브레이브 뉴 월드》 중상 후 회복해 어벤져스 합류34. | 샘 윌슨에게 윙 슈트를 물려받은 2대 팔콘. 스티브와 샘을 동경하는 열정적인 신입 비행 히어로34. |
| CHAR\_BUCKY | 버키 반즈 / 윈터 솔져 | FAC\_NAVG | Earth-199999 | 《퍼스트 어벤져》 (2011)58 | 브루클린 지역구 연방 하원의원(정계 활동) 중 뉴 어벤져스 결성에 참여33. | 스티브의 오랜 절친이자 과거 세뇌당했던 암살자. 정계 진출 이후 안티히어로 팀의 중심축이 되었다33. |
| CHAR\_YELENA | 옐레나 벨로바 / 블랙 위도우 | FAC\_NAVG | Earth-199999 | 《블랙 위도우》 (2021)15 | 발렌티나 휘하 암살자에서 뉴 어벤져스 핵심 주축으로 전환1. | 원조 블랙 위도우(나타샤)와 같은 레드 룸 출신 암살자. 냉소적이지만 인간적이며 《둠스데이》 서사의 핵심 축1. |
| CHAR\_ALEXEI | 알렉세이 쇼스타코프 / 레드 가디언 | FAC\_NAVG | Earth-199999 | 《블랙 위도우》 (2021)15 | 리무진 사업가에서 뉴 어벤져스 멤버로 복귀33. | 구소련 시절 영웅이자 옐레나의 양아버지. 딸과 함께 다시 영웅의 길로 복귀한다33. |
| CHAR\_WALKER | 존 워커 / U.S. 에이전트 | FAC\_NAVG | Earth-199999 | 《팔콘과 윈터 솔져》 (2021)15 | 과거 논란 이후 발렌티나에게 발탁되어 뉴 어벤져스로 활동40. | 전직 군인 출신으로 발렌티나가 모은 안티히어로 팀 '뉴 어벤져스'의 전력 담당40. |
| CHAR\_AVA | 에이바 스타 / 고스트 | FAC\_NAVG | Earth-199999 | 《앤트맨과 와스프》 (2018)15 | 물체 투과 능력을 지닌 뉴 어벤져스 요원으로 활동37. | 고체 물질을 투과하는 능력을 지닌 특수 요원. 발렌티나의 임무를 수행하다 팀에 합류했다33. |
| CHAR\_BOB | 로버트 '밥' 레이놀즈 / 센트리 | FAC\_NAVG | Earth-199999 | 《썬더볼츠\*》 (2025)33 | 뉴욕 사태 이후 뉴 어벤져스 소속으로 합류16. | 실험으로 막강한 힘을 얻은 인물. 내면의 어두운 인격 '보이드'가 폭주할 위험을 안고 있는 양날의 검16. |
| CHAR\_SHURI | 슈리 / 블랙 팬서 | FAC\_WAK | Earth-199999 | 《블랙 팬서》 (2018)15 | 왕위를 음바쿠에게 넘기고 수호자 블랙 팬서로 활약2. | 오빠 트찰라와 어머니 라몬다를 잃고 허브를 재합성해 2대 블랙 팬서가 된 와칸다의 수호자2. |
| CHAR\_MBAKU | 음바쿠 | FAC\_WAK | Earth-199999 | 《블랙 팬서》 (2018)46 | 자발리 부족장에서 와칸다의 정식 국왕으로 즉위2. | 와칸다 산악 부족의 지도자였으나, 《와칸다 포에버》 결말에서 왕위를 계승받아 국가를 이끄는 현 와칸다 국왕2. |
| CHAR\_NAMOR | 쿠쿨칸 / 네이머 | FAC\_WAK | Earth-199999 | 《와칸다 포에버》 (2022)66 | 와칸다와 조건부 평화 동맹 유지 중44. | 해저 왕국 탈로칸의 오랜 지배자이자 스스로를 뮤턴트라 칭한 날개 달린 강자. 와칸다와의 동맹 아래 참전37. |
| CHAR\_NAMORA | 나모라 | FAC\_WAK | Earth-199999 | 《와칸다 포에버》 (2022)44 | 네이머의 사촌이자 탈로칸의 정예 전사37. | 탈로칸의 고위 전사. 와칸다와의 항복·동맹에 불만을 품었으나 네이머의 뜻을 따른다37. |
| CHAR\_ATTUMA | 아투마 | FAC\_WAK | Earth-199999 | 《와칸다 포에버》 (2022)66 | 탈로칸의 핵심 무력 전사로 참전37. | 네이머의 군대를 이끄는 탈로칸의 강력한 최정예 전사37. |
| CHAR\_REED | 리드 리처즈 / 미스터 판타스틱 | FAC\_F4 | Earth-828 | 《판타스틱 4: 새로운 출발》 (2025)17 | 지구-828에서 아들 프랭클린·가족과 함께 지구-616으로 이동1. | 행성 최고의 천재 과학자이자 신체가 자유롭게 늘어나는 능력자. 닥터 둠의 대학 시절 절친이자 최대 숙적1. |
| CHAR\_SUE | 수 스톰 / 인비저블 우먼 | FAC\_F4 | Earth-828 | 《판타스틱 4: 새로운 출발》 (2025)17 | 닥터 둠과 조우한 아들 프랭클린을 지키기 위해 싸움16. | 투명화와 역장 생성 능력의 소유자. 퓨처 파운데이션 설립자이자 판타스틱 4의 정신적·전략적 지주16. |
| CHAR\_JOHNNY | 조니 스톰 / 휴먼 토치 | FAC\_F4 | Earth-828 | 《판타스틱 4: 새로운 출발》 (2025)17 | 가족과 함께 멀티버스 위기에 투입16. | 수 스톰의 남동생. 온몸을 화염으로 감싸고 하늘을 나는 화력 담당16. |
| CHAR\_BEN | 벤 그림 / 씽 | FAC\_F4 | Earth-828 | 《판타스틱 4: 새로운 출발》 (2025)17 | 메인 지구에서 와칸다 국왕 음바쿠와 조우2. | 주황색 바위 피부를 지닌 파일럿 출신 히어로. 거친 외모와 달리 가족에 대한 충성심이 깊은 괴력가37. |
| CHAR\_XAVIER | 찰스 자비에 / 프로페서 X | FAC\_XMEN | Earth-10005 | 《엑스맨》 (2000) | 엑스맨을 이끌고 인커전 위기에 맞섬1. | 인간과 뮤턴트의 평화 공존을 희망하며 엑스맨을 이끄는 정신적 지도자32. |
| CHAR\_MAGNETO | 에릭 랜셔 / 매그니토 | FAC\_XMEN | Earth-10005 | 《엑스맨》 (2000)49 | 찰스와 협력하여 엑스맨 진영의 핵심 전력으로 참전32. | 뮤턴트 생존을 위해서라면 무력 투쟁도 불사하는 강경파이자 찰스의 오랜 동지·라이벌32. |
| CHAR\_CYCLOPS | 스콧 서머스 / 사이클롭스 | FAC\_XMEN | Earth-10005 | 《엑스맨》 (2000) | 엑스맨의 야전 지휘관으로 《둠스데이》 전투 투입32. | 엑스맨의 현장 지휘관으로 《둠스데이》 주요 전투에 참전하는 핵심 멤버32. |
| CHAR\_BEAST | 행크 맥코이 / 비스트 | FAC\_XMEN | Earth-10005 | 《엑스맨: 최후의 전쟁》 (2006) | 《더 마블스》 쿠키에서 모니카 램보를 진찰한 데 이어 본편 합류30. | 엑스맨의 지적인 핵심 멤버이자, 《더 마블스》 쿠키에서 차원을 넘어온 모니카 램보를 진찰한 인물30. |
| CHAR\_MYSTIQUE | 레이븐 다크홀름 / 미스틱 | FAC\_XMEN | Earth-10005 | 《엑스맨》 (2000) | 예고편에서 옐레나로 변신하는 모습으로 등장 확인50. | 다른 인물의 외모로 완벽히 변신할 수 있는 푸른 피부의 뮤턴트 잠입 전문가19. |
| CHAR\_NIGHTCRAWLER | 커트 바그너 / 나이트크롤러 | FAC\_XMEN | Earth-10005 | 《엑스맨 2》 (2003)32 | 엑스맨 본대와 함께 참전32. | 《엑스맨 2》 출신의 베테랑 뮤턴트 영웅으로 《둠스데이》 엑스맨 진영에 합류32. |
| CHAR\_GAMBIT | 레미 르보 / 갬빗 | FAC\_XMEN | Earth-10005 (보이드 경유) | 《데드풀과 울버린》 (2024)26 | 보이드 이후 지구-10005 엑스맨 정예로 합류26. | 《데드풀과 울버린》에 등장했던 뮤턴트로, 《둠스데이》에서 엑스맨 정예로 합류해 깊은 통찰을 보여줌26. |
| CHAR\_LOKI | 로키 라우페이슨 / 신 로키 (이야기의 신) | FAC\_TVA | TVA (2012년 616 분기) | 《토르》 (2011) / 《로키》 (2021)32 | 멀티버스 나무를 지탱하다 《엔드게임 앙코르》에서 스티브·페기 방문11. | 본래 토르의 의붓동생이자 악당이었으나, 모든 멀티버스 시간선을 붙잡고 수호하는 신으로 각성27. |
| CHAR\_MOBIUS | 모비우스 M. 모비우스 | FAC\_TVA | TVA | 《로키》 (2021)27 | TVA에서 3,000개의 인커전 발생과 우주 붕괴를 목격16. | 로키의 조력자이자 TVA 요원. 시간선과 멀티버스 위기를 알리는 핵심 연결고리16. |
| CHAR\_DOOM | 빅터 본 둠 / 닥터 둠 | FAC\_DOOM | Earth-828 | 《판타스틱 4: 새로운 출발》 (2025)68 | 배너(헐크) 수집 및 프랭클린 접근 등 전면 개입 개시17. | 아이언맨 배우(로다주)가 연기하지만 토니 스타크와는 완전히 다른 인물. 과학과 흑마법으로 무장한 절대 빌런1. |

### **3.1. 입문자 혼동 방지용 필수 주석**

입문자가 인물 탭에서 가장 헷갈리기 쉬운 네 가지 지점은 characters.csv의 보조 설명(doomsday\_hook)에 명시적으로 풀어주어야 한다. 첫째, 세대교체로 인한 동명이인 문제로 스티브 로저스(원조 캡틴)와 샘 윌슨(현 캡틴 아메리카)1, 사망한 나타샤 로마노프와 옐레나 벨로바(2대 블랙 위도우)1, 트찰라 사후의 슈리(2대 블랙 팬서)·음바쿠(현 국왕)2, 그리고 호아킨 토레스(2대 팔콘)의 직함 승계 관계를 분명히 구분해야 한다34. 둘째, 로버트 다우니 주니어의 이중 배역과 관련해 토니 스타크는 《엔드게임》에서 사망했고, 닥터 둠은 배우만 같을 뿐 지구-828의 전혀 다른 인물임을 짚어주어야 한다1. 셋째, 《닥터 스트레인지 2》에 나왔던 일루미나티의 미스터 판타스틱(존 크래신스키)과 프로페서 X(패트릭 스튜어트)는 지구-838의 변종이었고24, 《둠스데이》의 판타스틱 4는 지구-828(페드로 파스칼)1, 엑스맨은 지구-10005 소속이라는 점을 분리해야 한다1. 넷째, '신 로키'는 본편에서 사망한 로키가 아니라 2012년 뉴욕 사태 당시 분기해 나온 변종 로키가 개심해 각성한 존재임을 명확히 안내할 필요가 있다11.

## **4\. 주요 영화 및 드라마 작품 목록 데이터**

《둠스데이》 이해를 위해 입문자가 참고해야 할 핵심 작품 22편(인피니티 사가 9편, 멀티버스 사가 12편, 폭스 엑스맨 연계작 묶음 1건)의 메타데이터다.

| movie\_id | 작품명 | 개봉 연도 | 작중 연대 (In-Universe) | 소속 우주 | 사가 구분 | 필수도 | 핵심 줄거리 및 《둠스데이》 연계성 | 주요 등장인물 (char\_id) |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| MOV\_CA1 | 퍼스트 어벤져 | 2011 | 1943\~194515 | Earth-199999 | 인피니티 사가 | **필수** | 2차 세계대전 시기 스티브 로저스가 슈퍼솔저로 활약하며 페기 카터·버키 반즈와 인연을 맺은 기원작1. | CHAR\_STEVE\|CHAR\_BUCKY |
| MOV\_THOR1 | 토르: 천둥의 신 | 2011 | 2010 (공식) / 201115 | Earth-199999 | 인피니티 사가 | 권장 | 아스가르드의 토르가 MCU에 첫 등장하고, 로키와의 형제 서사가 시작되는 작품11. | CHAR\_THOR\|CHAR\_LOKI |
| MOV\_AVG1 | 어벤져스 | 2012 | 2012 (봄)15 | Earth-199999 | 인피니티 사가 | **필수** | 2012년 원년 어벤져스가 최초 결집한 사건. 향후 《엔드게임》 시간여행 및 변종 로키 분기의 기점11. | CHAR\_STEVE\|CHAR\_THOR\|CHAR\_LOKI |
| MOV\_CA2 | 캡틴 아메리카: 윈터 솔져 | 2014 | 2014 (봄)15 | Earth-199999 | 인피니티 사가 | **필수** | 샘 윌슨이 처음 합류하며 스티브 로저스의 현대 적응과 2014년 주요 사건을 다룬 작품1. | CHAR\_STEVE\|CHAR\_SAM\|CHAR\_BUCKY |
| MOV\_AM1 | 앤트맨 | 2015 | 2015 (여름)15 | Earth-199999 | 인피니티 사가 | 권장 | 스콧 랭이 슈트를 입고 앤트맨으로 데뷔한 작품1. | CHAR\_SCOTT |
| MOV\_CA3 | 캡틴 아메리카: 시빌 워 | 2016 | 2016 (봄)15 | Earth-199999 | 인피니티 사가 | **필수** | 2016년 어벤져스 내부 갈등과 스콧 랭 등 주요 영웅들의 대립을 그린 작품15. | CHAR\_STEVE\|CHAR\_SAM\|CHAR\_BUCKY\|CHAR\_SCOTT |
| MOV\_BP1 | 블랙 팬서 | 2018 | 2016 (여름)15 | Earth-199999 | 인피니티 사가 | 권장 | 와칸다 왕국과 슈리, 음바쿠가 본격 등장하며 왕위 도전 서사를 다룬 작품15. | CHAR\_SHURI\|CHAR\_MBAKU\|CHAR\_BUCKY |
| MOV\_AVG3 | 어벤져스: 인피니티 워 | 2018 | 2018 (봄)15 | Earth-199999 | 인피니티 사가 | **필수** | 2018년 와칸다 전투와 우주적 위기 속에서 토르가 전사의 면모를 보인 대규모 크로스오버1. | CHAR\_STEVE\|CHAR\_THOR\|CHAR\_SAM\|CHAR\_BUCKY\|CHAR\_SHURI\|CHAR\_MBAKU |
| MOV\_AVG4 | 어벤져스: 엔드게임 (+2026 앙코르) | 2019 / 2026 | 2018 / 2023 (가을)11 | Earth-199999 | 인피니티 사가 | **필수** | 2023년 블립 역전과 아이언맨 희생, 스티브의 과거 회귀. 2026 앙코르 추가 영상에서 로키·둠·TVA 위기가 직결됨1. | CHAR\_STEVE\|CHAR\_THOR\|CHAR\_SAM\|CHAR\_SCOTT\|CHAR\_BUCKY\|CHAR\_SHURI\|CHAR\_MBAKU\|CHAR\_LOKI\|CHAR\_MOBIUS\|CHAR\_DOOM |
| MOV\_LOKI | 로키 (시즌 1\~2) | 2021 / 2023 | 시간선 밖 (TVA)27 | TVA | 멀티버스 사가 | **필수** | 2012년 탈출 로키가 TVA를 거쳐 멀티버스 나무를 지탱하는 '이야기의 신(신 로키)'으로 등극16. | CHAR\_LOKI\|CHAR\_MOBIUS |
| MOV\_BW | 블랙 위도우 | 2021 | 2016 (봄\~여름)15 | Earth-199999 | 멀티버스 사가 | 권장 | 2016년 시점을 배경으로 옐레나 벨로바와 레드 가디언의 서사를 다룬 작품1. | CHAR\_YELENA\|CHAR\_ALEXEI |
| MOV\_TFWS | 팔콘과 윈터 솔져 | 2021 | 2024 (봄\~여름)15 | Earth-199999 | 멀티버스 사가 | 권장 | 샘 윌슨과 버키 반즈의 서사 및 호아킨 토레스(팔콘)가 첫 등장한 작품15. | CHAR\_SAM\|CHAR\_BUCKY\|CHAR\_JOAQUIN\|CHAR\_WALKER |
| MOV\_SHANG | 샹치와 텐 링즈의 전설 | 2021 | 2024 (봄)15 | Earth-199999 | 멀티버스 사가 | 배경참고 | 2024년 봄 샹치가 텐 링즈를 다루는 영웅으로 데뷔한 작품15. | CHAR\_SHANG |
| MOV\_DS2 | 닥터 스트레인지: 대혼돈의 멀티버스 | 2022 | 2024 (가을)15 | Earth-199999 / 838 | 멀티버스 사가 | **필수** | 평행우주 이동과 지구-838 일루미나티, 붕괴된 시니스터 스트레인지 차원을 소개8. | CHAR\_DOOM (간접) |
| MOV\_BP2 | 블랙 팬서: 와칸다 포에버 | 2022 | \~202558 | Earth-199999 | 멀티버스 사가 | **필수** | 트찰라 사후 슈리가 2대 블랙 팬서가 되고, 네이머의 탈로칸과 격돌 끝에 동맹을 맺으며, 음바쿠가 왕위에 오름2. | CHAR\_SHURI\|CHAR\_MBAKU\|CHAR\_NAMOR\|CHAR\_NAMORA\|CHAR\_ATTUMA |
| MOV\_MARVELS | 더 마블스 | 2023 | 202658 | Earth-199999 / 10005 | 멀티버스 사가 | 배경참고 | 시공간 균열을 닫던 모니카 램보가 타 우주에 갇히며 쿠키 영상에서 엑스맨의 비스트가 등장26. | CHAR\_BEAST |
| MOV\_DP3 | 데드풀과 울버린 | 2024 | 시간선 밖 / Earth-1000521 | Earth-10005 / TVA | 멀티버스 사가 | **필수** | 엑스맨 영화 세계관이 공식적으로 '지구-10005'로 명명됨19. TVA·보이드 설정과 갬빗의 실사 데뷔26. | CHAR\_GAMBIT |
| MOV\_CA4 | 캡틴 아메리카: 브레이브 뉴 월드 | 2025 | 2027 (4월)73 | Earth-199999 | 멀티버스 사가 | **필수** | 셀레스티얼 아일랜드 조약과 레드 헐크 사건 해결. 호아킨이 팔콘으로 활약하고 샘이 어벤져스 재건을 결심, 쿠키에서 멀티버스 위협 경고34. | CHAR\_SAM\|CHAR\_JOAQUIN\|CHAR\_BUCKY |
| MOV\_TB | 썬더볼츠\* | 2025 | 2027 (가을) / 쿠키 2028말\~2029초33 | Earth-199999 | 멀티버스 사가 | **필수** | 안티히어로들이 보이드(센트리) 사태를 수습하고 '뉴 어벤져스'로 출범. 14개월 뒤 쿠키에서 판타스틱 4 우주선 궤도 진입 목격33. | CHAR\_YELENA\|CHAR\_BUCKY\|CHAR\_ALEXEI\|CHAR\_WALKER\|CHAR\_AVA\|CHAR\_BOB |
| MOV\_F4 | 판타스틱 4: 새로운 출발 | 2025 | \~1964\~1965 (쿠키 \+4년)15 | Earth-828 | 멀티버스 사가 | **필수** | 지구-828에서 갤럭투스로부터 지구와 아들 프랭클린을 지켜낸 가족 영웅. 4년 뒤 쿠키에서 닥터 둠이 프랭클린 앞에 출현17. | CHAR\_REED\|CHAR\_SUE\|CHAR\_JOHNNY\|CHAR\_BEN\|CHAR\_DOOM |
| MOV\_SM4 | 스파이더맨: 브랜드 뉴 데이 | 2026 | 202815 | Earth-199999 | 멀티버스 사가 | 배경참고 | MCU의 2028년 현재 시점. 브루스 배너가 폭주 후 지하 격리되며 《엔드게임 앙코르》에서 닥터 둠에게 수집되는 전조 제공15. | CHAR\_DOOM (연계) |
| MOV\_XMEN | 엑스맨 구작 핵심선 (엑스맨 1\~2, 데이즈 오브 퓨처 패스트 등) | 2000\~2014 | 복수 연대 (타임라인 분기)19 | Earth-10005 | 폭스 레거시 | 배경참고 | 프로페서 X, 매그니토, 사이클롭스, 미스틱, 나이트크롤러 등 지구-10005 원년 엑스맨 멤버들의 배경 서사32. | CHAR\_XAVIER\|CHAR\_MAGNETO\|CHAR\_CYCLOPS\|CHAR\_BEAST\|CHAR\_MYSTIQUE\|CHAR\_NIGHTCRAWLER |

### **4.1. 공식 타임라인 연대 충돌 주의사항**

작중 연도(in\_universe\_year)를 입력할 때는 두 가지 연대 편차를 주석으로 관리해야 한다. 첫째, 페이즈 1 시점에서 2023년 발간된 마블 공식 타임라인 북은 《아이언맨》을 2008년, 《인크레더블 헐크》·《토르》를 2010년으로 고정했으나15, 《캡틴 아메리카: 브레이브 뉴 월드》(2027년 4월 배경)에서 《인크레더블 헐크》 사건이 '16년 전'으로 언급되면서 최신 연표 논의에서는 2011년(아이언맨은 2010년)으로 보정해 계산하기도 한다58. 둘째, 《둠스데이》 시작 시점에 대해 위키백과 MCU 타임라인 문서는 《스파이더맨: 브랜드 뉴 데이》와 《둠스데이》(《썬더볼츠\*》 14개월 뒤)를 **2028년**으로 기술하는 반면15, 《브레이브 뉴 월드》(2027년 4월) 이후 2027년 가을을 《썬더볼츠\*》 시점으로 산정하는 팬·타임라인 위키 분석에서는 14개월 뒤인 **2028년 말\~2029년 초**로 계산한다33. 따라서 events.csv에서는 display\_year에 2028\~2029년 초로 유연하게 표기하고 sort\_order 숫자로만 선후관계를 고정하는 편이 정확하다.

## **5\. 메인 지구 중심 사건 연표 및 멀티버스 분기 노드 설계**

HTML 연표 탭은 sort\_order 오름차순으로 정렬하되, branch\_type이 MULTIVERSE\_BRANCH인 항목은 linked\_main\_event\_id에 해당하는 메인 사건 옆이나 하단에 분기 카드로 렌더링하도록 설계했다.

| event\_id | sort\_order | display\_year | era | title | universe\_id | branch\_type | linked\_main\_event\_id | movie\_id | importance | spoiler | 요약 (입문자용) |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| EVT\_1943 | 10 | 1943\~1945 | 태동기 | 슈퍼솔저 탄생과 캡틴 아메리카의 활약15 | Earth-199999 | MAIN | \- | MOV\_CA1 | CORE | N | 2차 대전 중 스티브 로저스가 초대 캡틴 아메리카로 활약하며 버키·페기와 인연을 맺음1. |
| EVT\_1964\_F4 | 15 | 1960년대 (타 우주) | 태동기 / 타 우주 | 판타스틱 4의 활약과 갤럭투스 저지17 | Earth-828 | MULTIVERSE\_BRANCH | EVT\_2028\_SHIP | MOV\_F4 | CORE | N | 1960년대풍 지구-828에서 판타스틱 4가 행성 포식자 갤럭투스로부터 세계를 지켜냄15. |
| EVT\_1969\_DOOM | 18 | 1960년대 후반 (타 우주) | 태동기 / 타 우주 | 닥터 둠, 프랭클린 리처즈와 접촉17 | Earth-828 | MULTIVERSE\_BRANCH | EVT\_2028\_SHIP | MOV\_F4 | CORE | Y | 본편 4년 뒤, 라트베리아의 지배자 닥터 둠이 리드·수의 아들 프랭클린 앞에 나타남1. |
| EVT\_2010 | 20 | 2010\~2011 | 인피니티 사가 | 천둥의 신 토르 지구 등장 및 로키와의 갈등15 | Earth-199999 | MAIN | \- | MOV\_THOR1 | DETAIL | N | 아스가르드 왕자 토르가 지구와 인연을 맺고, 로키와의 형제 대립이 시작됨11. |
| EVT\_2012 | 30 | 2012년 | 인피니티 사가 | 초대 어벤져스 결성과 뉴욕 사건15 | Earth-199999 | MAIN | \- | MOV\_AVG1 | CORE | N | 스티브·토르·아이언맨 등이 모여 첫 어벤져스를 결성함. 훗날 변종 로키 탈출의 기점이 됨11. |
| EVT\_2014 | 40 | 2014년 | 인피니티 사가 | 윈터 솔져 복귀 및 샘 윌슨 합류15 | Earth-199999 | MAIN | \- | MOV\_CA2 | DETAIL | N | 세뇌된 버키가 윈터 솔져로 모습을 드러내고, 샘 윌슨이 스티브의 조력자로 합류함1. |
| EVT\_2016\_CW | 50 | 2016년 (봄) | 인피니티 사가 | 시빌 워: 어벤져스의 분열15 | Earth-199999 | MAIN | \- | MOV\_CA3 | CORE | N | 2016년 봄 어벤져스가 내부분열을 겪으며 스콧 랭 등 신예들이 전면전으로 얽힘15. |
| EVT\_2016\_WAK | 55 | 2016년 (여름) | 인피니티 사가 | 와칸다와 슈리·음바쿠, 옐레나의 과거15 | Earth-199999 | MAIN | \- | MOV\_BP1 | DETAIL | N | 2016년 여름 와칸다의 슈리·음바쿠가 전면에 나서고, 같은 시기 옐레나·알렉세이의 과거 서사가 전개됨15. |
| EVT\_2018 | 60 | 2018년 | 인피니티 사가 | 인피니티 워: 와칸다 전투와 우주적 위기15 | Earth-199999 | MAIN | \- | MOV\_AVG3 | CORE | Y | 어벤져스와 와칸다 연합군이 외계 침공에 맞섰으나 타노스를 막지 못하고 절반의 생명이 소멸함15. |
| EVT\_2023 | 70 | 2023년 | 인피니티 사가 | 엔드게임: 승리와 원년 세대의 퇴장15 | Earth-199999 | MAIN | \- | MOV\_AVG4 | CORE | Y | 시간여행으로 소멸을 되돌리나 아이언맨이 희생함. 스티브는 과거 페기에게 돌아가 은퇴하고 샘에게 방패를 넘김1. |
| EVT\_LOKI\_TVA | 75 | 시간선 밖 (TVA) | 멀티버스 사가 | 멀티버스 나무 형성과 '신 로키' 등극27 | TVA | MULTIVERSE\_BRANCH | EVT\_2023 | MOV\_LOKI | CORE | Y | 2012년 탈출한 변종 로키가 TVA를 거쳐 멀티버스 나무를 스스로 지탱하는 '이야기의 신'이 됨16. |
| EVT\_2024\_TFWS | 80 | 2024년 | 멀티버스 사가 | 2대 캡틴 아메리카(샘)와 2대 팔콘(호아킨)15 | Earth-199999 | MAIN | \- | MOV\_TFWS | DETAIL | N | 샘 윌슨이 정식 캡틴 아메리카로 서고, 호아킨 토레스가 팔콘을 계승하며, 존 워커가 등장함34. |
| EVT\_2024\_SHANG | 85 | 2024년 | 멀티버스 사가 | 샹치의 텐 링즈 계승15 | Earth-199999 | MAIN | \- | MOV\_SHANG | DETAIL | N | 2024년 봄 샹치가 텐 링즈를 물려받고 새 영웅으로 자리잡음15. |
| EVT\_2024\_INC | 90 | 2024년 (가을) | 멀티버스 사가 | 평행우주 지구-838 및 붕괴된 차원 조우8 | Earth-838 | MULTIVERSE\_BRANCH | EVT\_2024\_SHANG | MOV\_DS2 | CORE | Y | 평화로운 지구-838(일루미나티)과 모든 생명이 멸종해 무너져가는 시니스터 스트레인지의 차원이 대비됨8. |
| EVT\_2025\_WAK | 100 | \~2025년 | 멀티버스 사가 | 슈리의 블랙 팬서 계승 및 와칸다-탈로칸 동맹44 | Earth-199999 | MAIN | \- | MOV\_BP2 | CORE | Y | 트찰라 사망 후 슈리가 블랙 팬서가 되어 네이머와 싸운 뒤 동맹을 맺고, 음바쿠가 와칸다 국왕이 됨2. |
| EVT\_2026\_MARV | 110 | 2026년 | 멀티버스 사가 | 모니카 램보 표류 및 엑스맨 우주 접점30 | Earth-10005 | MULTIVERSE\_BRANCH | EVT\_2025\_WAK | MOV\_MARVELS | DETAIL | Y | 시공간 틈을 막던 모니카가 타 우주에 떨어져 엑스맨의 비스트와 마주침30. |
| EVT\_XMEN\_10005 | 115 | 2024 (시간선 밖) | 멀티버스 사가 | 지구-10005(엑스맨 우주)의 위기와 복구21 | Earth-10005 | MULTIVERSE\_BRANCH | EVT\_2026\_MARV | MOV\_DP3 | CORE | Y | 앵커 존재(울버린) 사망으로 소멸하던 엑스맨 우주가 데드풀·울버린·갬빗 등의 활약으로 임시 존속함21. |
| EVT\_2027\_BNW | 120 | 2027년 (봄) | 멀티버스 사가 | 셀레스티얼 아일랜드 조약과 어벤져스 재건 결의34 | Earth-199999 | MAIN | \- | MOV\_CA4 | CORE | Y | 샘과 호아킨이 레드 헐크 사태를 수습하고 어벤져스 재건을 선포. 감옥의 리더가 멀티버스 위협을 경고34. |
| EVT\_2027\_TB | 130 | 2027년 (가을) | 멀티버스 사가 | 센트리 폭주 저지와 '뉴 어벤져스' 출범33 | Earth-199999 | MAIN | \- | MOV\_TB | CORE | Y | 옐레나, 버키 등 썬더볼츠가 보이드(밥)를 구한 뒤 '뉴 어벤져스'로 공식화되며 샘 윌슨과 상표권 갈등 발생35. |
| EVT\_2028\_SHIP | 140 | 2028\~2029년 초 | 페이즈 6 | 판타스틱 4 우주선, 지구-616 궤도 진입15 | Earth-199999 | MAIN | \- | MOV\_TB | CORE | Y | 《썬더볼츠\*》 14개월 뒤, 지구-828에서 날아온 판타스틱 4 우주선이 메인 지구 우주 궤도에 출현33. |
| EVT\_2028\_ENC | 150 | 2028년 / 시간선 밖 | 페이즈 6 | 3,000건의 인커전 폭주 및 둠의 개입 개시11 | TVA | MULTIVERSE\_BRANCH | EVT\_2028\_SHIP | MOV\_AVG4 | CORE | Y | 《엔드게임 앙코르》 추가 장면: 로키의 스티브·페기 방문, 둠의 배너 수집, TVA의 멀티버스 나무 고사 관측(지구-82111 등 소멸)11. |
| EVT\_2028\_DOOM | 160 | 2028\~2029년 초 | 페이즈 6 | 어벤져스: 둠스데이 (3대 우주 총집결)1 | Earth-199999 / 828 / 10005 | MAIN | \- | (목표 개봉작) | CORE | N | 메인 지구·판타스틱 4·엑스맨·TVA가 닥터 둠과 멀티버스 대붕괴에 맞서 사상 최대의 결전을 벌임1. |

## **6\. 5개 CSV 데이터 스키마 및 정합성 검증 명세**

안티그래비티 웹 구현 단계에서 파싱 오류나 참조 무결성 훼손 없이 단일 HTML에 연동하기 위한 5개 CSV 파일의 최종 스키마와 교차 검증 기준이다.

### **6.1. 테이블별 컬럼 및 데이터 규칙**

| 파일명 | 주키 (PK) | 전체 컬럼 목록 (Header) | 다중 값 / 외래키 (FK) 규칙 |
| :---- | :---- | :---- | :---- |
| **factions.csv** | faction\_id | faction\_id,name,universe\_id,universe\_label,theme\_color,summary,doomsday\_role | 6개 영웅 세력(FAC\_AVG, FAC\_NAVG, FAC\_WAK, FAC\_F4, FAC\_XMEN, FAC\_TVA) \+ FAC\_DOOM 포함 총 7행 구성 권장. |
| **characters.csv** | char\_id | char\_id,name,hero\_name,faction\_id,origin\_universe,status,first\_appearance\_movie\_id,one\_liner,doomsday\_hook | faction\_id는 factions.csv 참조, first\_appearance\_movie\_id는 movies.csv 참조. 세대교체·변종 주의 문구는 doomsday\_hook에 수록. |
| **movies.csv** | movie\_id | movie\_id,title,release\_year,in\_universe\_year,universe\_id,saga,priority,summary,key\_characters | priority는 필수 \| 권장 \| 배경참고 3단계 고정. key\_characters는 쉼표 대신 파이프(\|)로 char\_id 연결. |
| **events.csv** | event\_id | event\_id,sort\_order,display\_year,era,title,universe\_id,branch\_type,linked\_main\_event\_id,movie\_id,importance,summary,spoiler\_flag | 정렬은 숫자 sort\_order만 사용. branch\_type은 MAIN \| MULTIVERSE\_BRANCH. MULTIVERSE\_BRANCH일 때만 linked\_main\_event\_id 기입(나머지는 빈값). |
| **character\_arcs.csv** | 복합키 (char\_id \+ event\_id) | char\_id,event\_id,age\_or\_phase,personal\_impact | 특정 인물 선택 시 연표에서 하이라이트하고 개인적 변화 서사를 노출하기 위한 N:M 매핑 테이블. |

### **6.2. 교차 정합성 검증 및 누락 방지 기준**

데이터셋 구축 시 가장 먼저 확인해야 할 사항은 세력·인물 외래키의 완결성이다. 지정된 30명의 영웅만 입력하면 EVT\_1969\_DOOM이나 EVT\_2028\_ENC의 핵심 축인 닥터 둠의 프로필 연동이 끊기므로, 반드시 factions.csv에 FAC\_DOOM을, characters.csv에 CHAR\_DOOM을 포함해 고아 키가 발생하지 않게 해야 한다. 또한 CSV 셀 내부에 쉼표(,)가 포함된 줄거리 문장은 큰따옴표("...")로 감싸고, key\_characters처럼 복수 ID를 담는 열은 파이프(\|)로 구분해야 JavaScript 파싱 시 열 밀림 오류가 생기지 않는다.  
인물별 생애 트래커(character\_arcs.csv)는 31명 전원이 최소 2개 이상의 사건(event\_id)과 개인적 서사 변화(personal\_impact)를 갖도록 매핑해야 필터 선택 시 빈 화면이 출력되지 않는다. 어벤져스 6명 중 CHAR\_STEVE, CHAR\_THOR, CHAR\_SAM, CHAR\_SCOTT, CHAR\_JOAQUIN은 인피니티 사가부터 2027년 이후 사건까지 다수 연결되며 CHAR\_SHANG은 EVT\_2024\_SHANG과 EVT\_2028\_DOOM을 잇는다. 뉴 어벤져스 6명의 경우 CHAR\_BUCKY와 CHAR\_YELENA 외에 CHAR\_ALEXEI, CHAR\_WALKER, CHAR\_AVA, CHAR\_BOB도 《썬더볼츠\*》(EVT\_2027\_TB) 및 《둠스데이》(EVT\_2028\_DOOM)와 각자의 데뷔 시점(EVT\_2016\_WAK, EVT\_2024\_TFWS, 또는 2018년 앤트맨 사건)을 짝지어 주어야 생애 궤적이 끊기지 않는다. 와칸다·탈로칸 5명은 EVT\_2016\_WAK·EVT\_2025\_WAK·EVT\_2028\_DOOM을 축으로 연결하고, 판타스틱 4 전원은 EVT\_1964\_F4·EVT\_1969\_DOOM·EVT\_2028\_SHIP·EVT\_2028\_DOOM에, 엑스맨 7명은 EVT\_XMEN\_10005·EVT\_2028\_DOOM(비스트는 EVT\_2026\_MARV 추가)에, TVA 2명은 EVT\_LOKI\_TVA·EVT\_2028\_ENC·EVT\_2028\_DOOM에 각각 매핑하면 전체 5개 테이블의 참조 무결성이 완결된다.

#### **참고 자료**

> 1. Avengers: Doomsday \- Wikipedia, [https\://en.wikipedia.org/wiki/Avengers:\_Doomsday](https://en.wikipedia.org/wiki/Avengers:_Doomsday)  
> 2. Is M'Baku the New King of Wakanda? Avengers: Doomsday Teaser, [https\://www\.cupofsoulshow.com/entertainmentnews/mbaku-is-king-of-wakanda-in-new-avengers](https://www.cupofsoulshow.com/entertainmentnews/mbaku-is-king-of-wakanda-in-new-avengers)  
> 3. Sutradara Avengers: Doomsday Minta Penggemar yang Sudah Menonton untuk Tak Beri Spoiler, [http\://www\.kompas.com/hype/read/2026/12/10/124300166/sutradara-avengers--doomsday-minta-penggemar-yang-sudah-menonton-untuk-tak](http://www.kompas.com/hype/read/2026/12/10/124300166/sutradara-avengers--doomsday-minta-penggemar-yang-sudah-menonton-untuk-tak)  
> 4. Russos Tease "Avengers: Doomsday" Post-Credits \- Dark Horizons, [https\://www\.darkhorizons.com/russos-tease-avengers-doomsday-post-credits/](https://www.darkhorizons.com/russos-tease-avengers-doomsday-post-credits/)  
> 5. 마블 유니버스 \- 나무위키, [https\://namu.wiki/w/%EB%A7%88%EB%B8%94%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4](https://namu.wiki/w/%EB%A7%88%EB%B8%94%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)  
> 6. 시간선(마블 시네마틱 유니버스), [https\://namu.moe/w/%EC%8B%9C%EA%B0%84%EC%84%A0(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)](https://namu.moe/w/%EC%8B%9C%EA%B0%84%EC%84%A0\(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4\))  
> 7. 멀티버스(마블 시네마틱 유니버스)/목록 \- 나무위키, [https\://namu.wiki/w/%EB%A9%80%ED%8B%B0%EB%B2%84%EC%8A%A4(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)/%EB%AA%A9%EB%A1%9D](https://namu.wiki/w/%EB%A9%80%ED%8B%B0%EB%B2%84%EC%8A%A4\(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4\)/%EB%AA%A9%EB%A1%9D)  
> 8. 시니스터 스트레인지의 차원 \- 나무위키, [https\://namu.wiki/w/%EC%8B%9C%EB%8B%88%EC%8A%A4%ED%84%B0%20%EC%8A%A4%ED%8A%B8%EB%A0%88%EC%9D%B8%EC%A7%80%EC%9D%98%20%EC%B0%A8%EC%9B%90](https://namu.wiki/w/%EC%8B%9C%EB%8B%88%EC%8A%A4%ED%84%B0%20%EC%8A%A4%ED%8A%B8%EB%A0%88%EC%9D%B8%EC%A7%80%EC%9D%98%20%EC%B0%A8%EC%9B%90)  
> 9. \[어벤져스: 둠스데이\]오늘자 예고편 및 루머들 퍼즐 맞춰본 내용(... \- 무코, [https\://muko.kr/movietalk/19468729](https://muko.kr/movietalk/19468729)  
> 10. \[Movie\] Avengers: Doomsday \| Steve Rogers is... : r/FanTheories, [https\://www\.reddit.com/r/FanTheories/comments/1veo4gc/movie\_avengers\_doomsday\_steve\_rogers\_is/](https://www.reddit.com/r/FanTheories/comments/1veo4gc/movie_avengers_doomsday_steve_rogers_is/)  
> 11. Avengers Endgame: Encore \- Wikipedia, [https\://en.wikipedia.org/wiki/Avengers\_Endgame:\_Encore](https://en.wikipedia.org/wiki/Avengers_Endgame:_Encore)  
> 12. 지구-828 \- 나무위키, [https\://namu.wiki/w/%EC%A7%80%EA%B5%AC-828](https://namu.wiki/w/%EC%A7%80%EA%B5%AC-828)  
> 13. 지구-72124 \- 나무위키, [https\://namu.wiki/w/%EC%A7%80%EA%B5%AC-72124](https://namu.wiki/w/%EC%A7%80%EA%B5%AC-72124)  
> 14. 지구(마블 시네마틱 유니버스) \- 나무위키, [https\://namu.wiki/w/%EC%A7%80%EA%B5%AC(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)](https://namu.wiki/w/%EC%A7%80%EA%B5%AC\(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4\))  
> 15. Marvel Cinematic Universe timeline \- Wikipedia, [https\://en.wikipedia.org/wiki/Marvel\_Cinematic\_Universe\_timeline](https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline)  
> 16. 7 teams, 3 universes, one Doctor Doom: Your no-homework guide to Avengers: Doomsday, [https\://www\.indiatoday.in/movies/hollywood/story/7-teams-3-universes-one-doctor-doom-your-no-homework-guide-to-avengers-doomsday-3057559-2026-12-11](https://www.indiatoday.in/movies/hollywood/story/7-teams-3-universes-one-doctor-doom-your-no-homework-guide-to-avengers-doomsday-3057559-2026-12-11)  
> 17. The Fantastic Four: First Steps \- Wikipedia, [https\://en.wikipedia.org/wiki/The\_Fantastic\_Four:\_First\_Steps](https://en.wikipedia.org/wiki/The_Fantastic_Four:_First_Steps)  
> 18. The Fantastic Four: First Steps post-credits – Does Doctor Doom, [https\://www\.radiotimes.com/movies/scifi/fantastic-four-first-steps-post-credits-explained/](https://www.radiotimes.com/movies/scifi/fantastic-four-first-steps-post-credits-explained/)  
> 19. X-Men Universe officially confirmed as Earth 10005 in Doomsday., [https\://www\.reddit.com/r/marvelstudios/comments/1ycwy6o/xmen\_universe\_officially\_confirmed\_as\_earth\_10005/](https://www.reddit.com/r/marvelstudios/comments/1ycwy6o/xmen_universe_officially_confirmed_as_earth_10005/)  
> 20. X-Men (film series) \- Wikipedia, [https\://en.wikipedia.org/wiki/X-Men\_(film\_series)](https://en.wikipedia.org/wiki/X-Men_\(film_series\))  
> 21. Avengers: Endgame to Doomsday Recap \- IGN, [https\://www\.ign.com/articles/avengers-endgame-to-doomsday-recap-the-most-important-things-that-happened-between-the-movies](https://www.ign.com/articles/avengers-endgame-to-doomsday-recap-the-most-important-things-that-happened-between-the-movies)  
> 22. Avengers: Doomsday Reportedly Cut Major Storyline With Beloved, [https\://www\.superherohype.com/news/714190-avengers-doomsday-x-mansion-storyline-cut](https://www.superherohype.com/news/714190-avengers-doomsday-x-mansion-storyline-cut)  
> 23. Earth-10005 \- Marvel Cinematic Universe Wiki \- Fandom, [https\://marvelcinematicuniverse.fandom.com/f/t/Earth-10005](https://marvelcinematicuniverse.fandom.com/f/t/Earth-10005)  
> 24. 아직 한 달도 안 됐는데 이 영화에 대해 얘기하거나 게시물을 올리는, [https\://www\.reddit.com/r/MCUTheories/comments/1mye4ur/its\_not\_even\_a\_month\_and\_i\_barely\_see\_anyone/?tl=ko](https://www.reddit.com/r/MCUTheories/comments/1mye4ur/its_not_even_a_month_and_i_barely_see_anyone/?tl=ko)  
> 25. 변종(마블 시네마틱 유니버스) \- 나무위키, [https\://namu.wiki/w/%EB%B3%80%EC%A2%85(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)](https://namu.wiki/w/%EB%B3%80%EC%A2%85\(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4\))  
> 26. What to Expect from the MCU in 2027 Prior to the Rest, [https\://nerdist.com/article/what-to-expect-from-marvel-cinematic-universe-reset-2027/](https://nerdist.com/article/what-to-expect-from-marvel-cinematic-universe-reset-2027/)  
> 27. Every New Scene In Avengers: Endgame Encore, Explained, [https\://guides.justwatch.com/us/avengers-endgame-encore-new-scenes-explained](https://guides.justwatch.com/us/avengers-endgame-encore-new-scenes-explained)  
> 28. 마블 시네마틱 유니버스/등장인물 \- 나무위키:대문, [https\://dark.namu.moe/w/%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4/%EB%93%B1%EC%9E%A5%EC%9D%B8%EB%AC%BC](https://dark.namu.moe/w/%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4/%EB%93%B1%EC%9E%A5%EC%9D%B8%EB%AC%BC)  
> 29. The alternate universe that Monica Rambeau was trapped ... \- Reddit, [https\://www\.reddit.com/r/MarvelStudios\_Rumours/comments/1egq9l7/the\_alternate\_universe\_that\_monica\_rambeau\_was/](https://www.reddit.com/r/MarvelStudios_Rumours/comments/1egq9l7/the_alternate_universe_that_monica_rambeau_was/)  
> 30. The Marvels: Explaining the after-credits scenes \- Explosion Network, [https\://explosionnetwork.com/the-marvels-explaining-the-after-credits-scenes/](https://explosionnetwork.com/the-marvels-explaining-the-after-credits-scenes/)  
> 31. r/xmen \- Is the Beast in the credit scene of the Marvels the same, [https\://www\.reddit.com/r/xmen/comments/1qsdkcr/is\_the\_beast\_in\_the\_credit\_scene\_of\_the\_marvels/](https://www.reddit.com/r/xmen/comments/1qsdkcr/is_the_beast_in_the_credit_scene_of_the_marvels/)  
> 32. Avengers: Doomsday (2026): Release Date, Cast & Plot \- Marvelpedia, [https\://themarvelpedia.com/title/avengers-doomsday](https://themarvelpedia.com/title/avengers-doomsday)  
> 33. Thunderbolts\* (MCU) \| Timeline Universe Wiki \- Fandom, [https\://timeline-universe.fandom.com/wiki/Thunderbolts\*\_(MCU)](https://timeline-universe.fandom.com/wiki/Thunderbolts*_\(MCU\))  
> 34. Joaquin Torres (Marvel Cinematic Universe) / In-story actions, [https\://en.namu.wiki/w/%ED%98%B8%EC%95%84%ED%82%A8%20%ED%86%A0%EB%A0%88%EC%8A%A4(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4)/%EC%9E%91%EC%A4%91%20%ED%96%89%EC%A0%81](https://en.namu.wiki/w/%ED%98%B8%EC%95%84%ED%82%A8%20%ED%86%A0%EB%A0%88%EC%8A%A4\(%EB%A7%88%EB%B8%94%20%EC%8B%9C%EB%84%A4%EB%A7%88%ED%8B%B1%20%EC%9C%A0%EB%8B%88%EB%B2%84%EC%8A%A4\)/%EC%9E%91%EC%A4%91%20%ED%96%89%EC%A0%81)  
> 35. What does the final Thunderbolts\* post-credits scene mean?, [https\://www\.gadgetmatch.com/thunderbolts-post-credits-scene-explained/](https://www.gadgetmatch.com/thunderbolts-post-credits-scene-explained/)  
> 36. 썬더볼츠\* \- 위키백과, 우리 모두의 백과사전, [https\://ko.wikipedia.org/wiki/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0\*](https://ko.wikipedia.org/wiki/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0*)  
> 37. Doomsday' cast, from Doctor Doom to the X-Men \- Tatler Asia, [https\://www\.tatlerasia.com/lifestyle/entertainment/avengers-doomsday-cast](https://www.tatlerasia.com/lifestyle/entertainment/avengers-doomsday-cast)  
> 38. Avengers: Doomsday \- NamuWiki, [https\://en.namu.wiki/w/%EC%96%B4%EB%B2%A4%EC%A0%B8%EC%8A%A4:%20%EB%91%A0%EC%8A%A4%EB%8D%B0%EC%9D%B4](https://en.namu.wiki/w/%EC%96%B4%EB%B2%A4%EC%A0%B8%EC%8A%A4:%20%EB%91%A0%EC%8A%A4%EB%8D%B0%EC%9D%B4)  
> 39. 썬더볼츠 줄거리·결말｜센트리·보이드와 뉴 어벤져스의 탄생, [https\://dmcmm.com/entry/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0-%EC%A4%84%EA%B1%B0%EB%A6%AC%C2%B7%EA%B2%B0%EB%A7%90%EF%BD%9C%EC%84%BC%ED%8A%B8%EB%A6%AC%C2%B7%EB%B3%B4%EC%9D%B4%EB%93%9C%EC%99%80-%EB%89%B4-%EC%96%B4%EB%B2%A4%EC%A0%B8%EC%8A%A4%EC%9D%98-%ED%83%84%EC%83%9D](https://dmcmm.com/entry/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0-%EC%A4%84%EA%B1%B0%EB%A6%AC%C2%B7%EA%B2%B0%EB%A7%90%EF%BD%9C%EC%84%BC%ED%8A%B8%EB%A6%AC%C2%B7%EB%B3%B4%EC%9D%B4%EB%93%9C%EC%99%80-%EB%89%B4-%EC%96%B4%EB%B2%A4%EC%A0%B8%EC%8A%A4%EC%9D%98-%ED%83%84%EC%83%9D)  
> 40. 썬더볼츠\* \- 나무위키, [https\://namu.wiki/w/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0\*](https://namu.wiki/w/%EC%8D%AC%EB%8D%94%EB%B3%BC%EC%B8%A0*)  
> 41. The Thunderbolts end credit scene explained: what's the connection, [https\://startefacts.com/news/the-thunderbolts-end-credit-scene-explained-what-s-the-connection-to-avengers-doomsday](https://startefacts.com/news/the-thunderbolts-end-credit-scene-explained-what-s-the-connection-to-avengers-doomsday)  
> 42. It took five years, but Thunderbolts' post-credits surprise finally fixed, [https\://www\.gamesradar.com/entertainment/marvel-movies/it-took-five-years-but-thunderbolts-post-credits-surprise-finally-fixed-my-big-problem-with-the-mcu-before-avengers-doomsday/](https://www.gamesradar.com/entertainment/marvel-movies/it-took-five-years-but-thunderbolts-post-credits-surprise-finally-fixed-my-big-problem-with-the-mcu-before-avengers-doomsday/)  
> 43. Wakanda Forever Post-Credits Scene Check-In and Ending Explained, [https\://www\.ign.com/articles/black-panther-wakanda-forever-post-credits-scene-ending-explained](https://www.ign.com/articles/black-panther-wakanda-forever-post-credits-scene-ending-explained)  
> 44. Black Panther: Wakanda Forever \- Wikipedia, [https\://en.wikipedia.org/wiki/Black\_Panther:\_Wakanda\_Forever](https://en.wikipedia.org/wiki/Black_Panther:_Wakanda_Forever)  
> 45. Black panther Wakanda forever question. : r/Marvel \- Reddit, [https\://www\.reddit.com/r/Marvel/comments/10tn2xk/black\_panther\_wakanda\_forever\_question/](https://www.reddit.com/r/Marvel/comments/10tn2xk/black_panther_wakanda_forever_question/)  
> 46. Shuri and King M'Baku Get a Fresh Close-Up in 'Avengers, [https\://www\.comicbasics.com/shuri-and-king-mbaku-get-a-fresh-close-up-in-avengers-doomsday-as-wakanda-prepares-for-war/](https://www.comicbasics.com/shuri-and-king-mbaku-get-a-fresh-close-up-in-avengers-doomsday-as-wakanda-prepares-for-war/)  
> 47. 5 superhero teams appear in the Avengers: Doomsday final trailer, [https\://qz.com/avengers-doomsday-trailer-superhero-teams](https://qz.com/avengers-doomsday-trailer-superhero-teams)  
> 48. How The Fantastic Four: First Steps Sets Up Marvel's Avengers, [https\://www\.slashfilm.com/1919647/the-fantastic-four-first-steps-marvel-avengers-doomsday-setup-explained/](https://www.slashfilm.com/1919647/the-fantastic-four-first-steps-marvel-avengers-doomsday-setup-explained/)  
> 49. Avengers: Doomsday Cast & Characters \| Explore Disney+, [https\://www\.disneyplus.com/explore/articles/avengers-doomsday-cast-characters](https://www.disneyplus.com/explore/articles/avengers-doomsday-cast-characters)  
> 50. Avengers: Doomsday (Film) \- TV Tropes, [https\://tvtropes.org/pmwiki/pmwiki.php/Film/AvengersDoomsday](https://tvtropes.org/pmwiki/pmwiki.php/Film/AvengersDoomsday)  
> 51. earth-10005 \- NamuWiki, [https\://en.namu.wiki/w/%EC%A7%80%EA%B5%AC-10005](https://en.namu.wiki/w/%EC%A7%80%EA%B5%AC-10005)  
> 52. Marvel's 'Avengers: Doomsday' Cast — Every Actor Confirmed So Far, [https\://www\.mensjournal.com/entertainment/avengers-doomsday-cast-confirmed-marvel](https://www.mensjournal.com/entertainment/avengers-doomsday-cast-confirmed-marvel)  
> 53. Introducing the Film "Avengers: Endgame \- Encore"｜ネットプール, [https\://note.com/internet\_pool616/n/n6f5611b8fd57?hl=en](https://note.com/internet_pool616/n/n6f5611b8fd57?hl=en)  
> 54. Captain America: Brave New World ending explained and post, [https\://www\.radiotimes.com/movies/scifi/captain-america-brave-new-world-ending-post-credits-explained/](https://www.radiotimes.com/movies/scifi/captain-america-brave-new-world-ending-post-credits-explained/)  
> 55. Captain America: Brave New World ending explained – Who dies in, [https\://www\.gamesradar.com/entertainment/marvel-movies/captain-america-brave-new-world-ending-explained-marvel-movie-the-next-avengers/](https://www.gamesradar.com/entertainment/marvel-movies/captain-america-brave-new-world-ending-explained-marvel-movie-the-next-avengers/)  
> 56. Every Post-Credit Scene Leading to ‘Avengers: Doomsday’, [https\://nexuspointnews.com/every-post-credit-scene-leading-to-avengers-doomsday/](https://nexuspointnews.com/every-post-credit-scene-leading-to-avengers-doomsday/)  
> 57. Doctor Doom officially now has 5 pre-Avengers: Doomsday scenes, [https\://bamsmackpow.com/doctor-doom-avengers-doomsday-post-credits-scenes-explained](https://bamsmackpow.com/doctor-doom-avengers-doomsday-post-credits-scenes-explained)  
> 58. Here's How to Watch Every Marvel Movie in Order \| PCMag, [https\://www\.pcmag.com/how-to/earths-mightiest-heros-return-how-to-watch-marvel-movies-shows-in-order](https://www.pcmag.com/how-to/earths-mightiest-heros-return-how-to-watch-marvel-movies-shows-in-order)  
> 59. Film Review: Captain America: Brave New World \- Milam's Musings, [https\://brettmilam.com/2025/02/13/film-review-captain-america-brave-new-world/](https://brettmilam.com/2025/02/13/film-review-captain-america-brave-new-world/)  
> 60. Avengers: Doomsday \| Marvel Cinematic Universe Wiki \- Fandom, [https\://marvelcinematicuniverse.fandom.com/wiki/Avengers:\_Doomsday](https://marvelcinematicuniverse.fandom.com/wiki/Avengers:_Doomsday)  
> 61. Marvel Studios' Avengers: Doomsday: Release Date, Final Trailer, [https\://www\.disneyplus.com/explore/articles/avengers-doomsday](https://www.disneyplus.com/explore/articles/avengers-doomsday)  
> 62. 별난 히어로들 뭉쳤다…뉴 어벤져스의 시작 '썬더볼츠\*' \[시네마 프리뷰\], [https\://www\.fnnews.com/news/202504300947044522](https://www.fnnews.com/news/202504300947044522)  
> 63. BLACK PANTHER: Wakanda Forever \- The Movie Spoiler, [https\://themoviespoiler.com/movies/black-panther-wakanda-forever/](https://themoviespoiler.com/movies/black-panther-wakanda-forever/)  
> 64. Who Is Black Panther Now? Wakanda's Mantle Going Into "Avengers, [https\://thedjeuce.co.zw/articles/black-panther-mantle-avengers-doomsday/](https://thedjeuce.co.zw/articles/black-panther-mantle-avengers-doomsday/)  
> 65. M'Baku \| Marvel Cinematic Universe Wiki \| Fandom, [https\://marvelcinematicuniverse.fandom.com/wiki/M%27Baku](https://marvelcinematicuniverse.fandom.com/wiki/M%27Baku)  
> 66. Black Panther: Wakanda Forever \- Marvel Cinematic Universe Wiki, [https\://marvelcinematicuniverse.fandom.com/wiki/Black\_Panther:\_Wakanda\_Forever](https://marvelcinematicuniverse.fandom.com/wiki/Black_Panther:_Wakanda_Forever)  
> 67. Farewell to a King: Wakanda Forever \- Julian S. Newman, [https\://juliansnewman.medium.com/farewell-to-a-king-wakanda-forever-6d33ed85c62b](https://juliansnewman.medium.com/farewell-to-a-king-wakanda-forever-6d33ed85c62b)  
> 68. Marvel Cinematic Universe: Phase Six \- Wikipedia, [https\://en.wikipedia.org/wiki/Marvel\_Cinematic\_Universe:\_Phase\_Six](https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe:_Phase_Six)  
> 69. DOOMSDAY \- Teaser Trailer \| Wakandans and the Fantastic Four, [https\://www\.reddit.com/r/marvelstudios/comments/1qbs94o/avengers\_doomsday\_teaser\_trailer\_wakandans\_and/](https://www.reddit.com/r/marvelstudios/comments/1qbs94o/avengers_doomsday_teaser_trailer_wakandans_and/)  
> 70. 『어벤져스: 둠스데이』 등장 캐릭터 소개 (12/6 업데이트) \- note, [https\://note.com/dreamy\_quince278/n/n7e41bf66734c?hl=ko](https://note.com/dreamy_quince278/n/n7e41bf66734c?hl=ko)  
> 71. I Know The Dark Reason Why Beast Has Been Buried In The Avengers: Doomsday Marketing, [https\://thedirect.com/article/dark-reason-beast-hiding-avengers-doomsday-marketing](https://thedirect.com/article/dark-reason-beast-hiding-avengers-doomsday-marketing)  
> 72. Victor von Doom (Earth-828) \- Marvel Database \- Fandom, [https\://marvel.fandom.com/wiki/Victor\_von\_Doom\_(Earth-828)](https://marvel.fandom.com/wiki/Victor_von_Doom_\(Earth-828\))  
> 73. UPDATED\!\! The COMPLETE Marvel Media Release/Timeline Order, [https\://www\.reddit.com/r/MCU\_Timeline/comments/1wuh7f3/updated\_the\_complete\_marvel\_media\_releasetimeline/](https://www.reddit.com/r/MCU_Timeline/comments/1wuh7f3/updated_the_complete_marvel_media_releasetimeline/)  
> 74. Fantastic Four First Steps Timeline Placement : r/marvelstudios, [https\://www\.reddit.com/r/marvelstudios/comments/1mu4ejy/fantastic\_four\_first\_steps\_timeline\_placement/](https://www.reddit.com/r/marvelstudios/comments/1mu4ejy/fantastic_four_first_steps_timeline_placement/)  
> 75. Is there any deeper significance to the April 16, 2027 date shown in, [https\://movies.stackexchange.com/questions/124771/is-there-any-deeper-significance-to-the-april-16-2027-date-shown-in-captain-ame](https://movies.stackexchange.com/questions/124771/is-there-any-deeper-significance-to-the-april-16-2027-date-shown-in-captain-ame)  
> 76. When does thunderbolts take place? And when will doomsday take, [https\://www\.reddit.com/r/MCU\_Timeline/comments/1qqh7v4/when\_does\_thunderbolts\_take\_place\_and\_when\_will/](https://www.reddit.com/r/MCU_Timeline/comments/1qqh7v4/when_does_thunderbolts_take_place_and_when_will/)  
> 77. How will an 100 or so year old Fantastic Four team up with ... \- Reddit, [https\://www\.reddit.com/r/marvelstudios/comments/1mefh72/how\_will\_an\_100\_or\_so\_year\_old\_fantastic\_four/](https://www.reddit.com/r/marvelstudios/comments/1mefh72/how_will_an_100_or_so_year_old_fantastic_four/)  
> 78. 'Avengers: Endgame Encore's extra 'Doomsday' scenes, explained, [https\://mashable.com/entertainment/avengers-endgame-encore-extra-scenes-explained](https://mashable.com/entertainment/avengers-endgame-encore-extra-scenes-explained)  
> 79. The ultimate watch order and combined timeline ahead of Avengers, [https\://www\.reddit.com/r/marvelstudios/comments/1v2khwf/the\_ultimate\_watch\_order\_and\_combined\_timeline/](https://www.reddit.com/r/marvelstudios/comments/1v2khwf/the_ultimate_watch_order_and_combined_timeline/)  
> 80. Avengers: Doomsday Timeline To Remember: Every Post-Credit Scene, Easter Eggs, Missed Clues Explained, [https\://in.mashable.com/avengers-doomsday-1/117214/avengers-doomsday-timeline-to-remember-every-post-credit-scene-easter-eggs-missed-clues-explained](https://in.mashable.com/avengers-doomsday-1/117214/avengers-doomsday-timeline-to-remember-every-post-credit-scene-easter-eggs-missed-clues-explained)  
> 81. ‘Doom demands your silence’: Russo Brothers ask fans to keep ‘Avengers: Doomsday’ spoilers under wraps, [https\://www\.aninews.in/news/entertainment/hollywood/8216doom-demands-your-silence8217-russo-brothers-ask-fans-to-keep-8216avengers-doomsday8217-spoilers-under-wraps20261210214710](https://www.aninews.in/news/entertainment/hollywood/8216doom-demands-your-silence8217-russo-brothers-ask-fans-to-keep-8216avengers-doomsday8217-spoilers-under-wraps20261210214710)