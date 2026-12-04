### You-tility 프로젝트 인수인계서

#### 1. 프로젝트 개요
* **프로젝트명:** You-tility (웹 유틸리티 도구 모음)
* **배포 주소:** https://ddp-doryeonnim.github.io/you-tility/
* **저장소:** https://github.com/DDP-Doryeonnim/you-tility
* **로컬 작업 경로:** `E:\조재성\개발 테스트\you-tility`
* **로컬 실행 도구:** 바탕화면 `You-tility_agy.bat` (UTF-8 / `chcp 65001` / `agy` 자동 탐색 원클릭 실행)

#### 2. 기술 및 파일 구조
* 별도의 프레임워크나 빌드 도구 없는 **순수 HTML / CSS / JavaScript 단일 파일(Single-File)** 구조입니다.
* 루트 폴더 안에 총 14개의 `.html` 파일과 `reels-proxy-worker.js`, `memo.md`가 평면(Flat) 구조로 배치되어 있으며, 각 `.html` 파일 내부에 스타일과 스크립트가 통합되어 있습니다.
  * `index.html`, `clip-sync.html`, `image-converter.html`, `snapdrop-share.html`, `pdf-editor.html`, `ringtone-maker.html`, `doc-scanner.html`, `text-diff.html`, `image-diff.html`, `data-decoder.html`, `ocr-scanner.html`, `screen-laser.html`, `smart-memo.html`, `reels-downloader.html`, `reels-proxy-worker.js`, `memo.md`

#### 3. Gemini 작업 절대 규칙
1. **기존 코드 및 디자인 보존:** 요청받지 않은 기존 레이아웃, CSS 스타일, 정상 작동하는 기능을 임의로 삭제하거나 변경하지 않습니다.
2. **검증 완료 경로 코드 잠금 (변경 불가):** 아래 4번 항목에서 **정상 작동 검증 완료**로 표기된 `screen-laser.html`의 6개 송수신 경로 로직(`DIRECTION_ROUTES`, WebRTC 및 WSS 바이너리 캔버스 엔진)은 사용자의 별도 명시적 지시가 있을 때까지 절대 변경하지 않습니다.
3. **명확한 수정 안내:** 코드를 수정할 때는 대상 파일명과 수정할 위치(또는 전체 코드)를 명확히 구분해 바로 적용할 수 있도록 제공합니다.
4. **단계별 진행:** 한 번에 너무 많은 작업을 몰아서 제안하지 않고, 단계별로 확인하며 진행합니다.
5. **로컬 `agy` ↔ 웹 노트북 역할 분담:**
   * **로컬 `agy` (`Antigravity CLI`):** 집 PC에서 대화·기획·코드 생성·수정·디버깅·GitHub 커밋/푸시까지 원스톱 처리
   * **웹 제미나이 노트북:** 화면 캡처 기반 버그 분석, 외부/모바일 아이디어 정리, 인수인계서(`memo.md`) 관리 (노트북에는 구버전 `.txt` 소스를 두지 않고 `memo.md`와 `도련님 인텔리전스 컨텍스트`만 유지)

#### 4. 현재 진행 상태 및 다음 할 일
* **완료 (기본 구축):** VS Code ↔ GitHub ↔ Gemini 노트북 연동 및 배포 테스트 완료
* **완료 (2026-11-19 / `screen-laser.html` v4.3 전면 개편·실기기 검증·공유 버튼 단일화):**
  * **듀얼 엔진 & 방향별 독립 라우팅(`DIRECTION_ROUTES`) 구축:**
    * 송출·수신 OS 조합별로 독립 라우팅하는 듀얼 엔진(WebRTC / WSS 바이너리 캔버스) 구조 구축
    * **공통 제어·주석 채널:** PIN/QR 매칭, 시그널링, 레이저·펜·동그라미, 간편 메시지, 사진 칠판을 MQTT WSS(EMQX/HiveMQ 자동 예비 전환 + PIN 기반 SHA-256 토픽 + AES-GCM 종단간 암호화)로 통합
    * **WebRTC 채널:** PC·iOS·Android 전 기기 PeerJS 초기화(Google 다중 STUN 풀, `readyState >= 2` 빠른 판정, 6초 미수신 시 WSS 자동 폴백)
  * **실기기 테스트 검증 완료 6개 경로 (별도 지시 전까지 코드 변경 불가):**
    1. `PC → PC` : PeerJS WebRTC (60fps) — **✅ 정상 작동**
    2. `PC → 아이폰(iOS)` : WSS 바이너리 캔버스 (`hiddenVideo` 캡처, 64×36 변화 감지 Diff, 0.45초 정지 시 1280px HD 선명 키프레임, 수신 ACK 흐름 제어) — **✅ 정상 작동**
    3. `아이폰(iOS 27+) → PC` : PeerJS WebRTC (백그라운드 화면 미러링 및 카메라 중계 유지) — **✅ 정상 작동**
    4. `PC → 안드로이드` : PeerJS WebRTC — **✅ 정상 작동**
    5. `아이폰(iOS 27+) → 안드로이드` : PeerJS WebRTC — **✅ 정상 작동**
    6. `아이폰(iOS 27+) → 아이폰` : WSS 바이너리 캔버스 (`visibleVideo` 캡처, 구버전 iOS 수신 포함) — **✅ 정상 작동**
  * **OS·브라우저 제약 확정 사항 (코드 오류 아님 — 자체 화면 공유 포기 확정):**
    * `안드로이드 → PC / 아이폰`: 모든 안드로이드 모바일 브라우저의 `getDisplayMedia` 미지원으로 자체 화면 미러링 포기 → `[📷 내 카메라 중계]`, `[🖼️ 폰 캡처·사진 공유]`로 대체
    * `구버전 아이폰(iOS 26 이하) → 전체`: 구버전 Safari의 `getDisplayMedia` 미지원으로 자체 화면 송출 불가(수신은 정상) → 동일하게 카메라·사진 칠판으로 대체
    * `canSupportScreenShare()`로 미지원 기기를 자동 감지해 팝업 내 화면 공유 버튼 숨김 및 카메라·사진 안내 문구로 자동 분기
  * **1차 UI 정리:** 좌측 대기 화면(4개), 우측 QR 하단(3개), PIN 입력 탭 하단(1개)의 중복 공유 버튼을 모두 제거하고 연결 모달(`#inviteeModal`) 1곳으로 단일화, `<video id="senderHiddenVideo">` 닫는 태그 버그 수정, iOS Safari CSS 전체화면 폴백 적용
* **완료 (2026-11-23 / `screen-laser.html` v4.5 역할 분리 · 자동 스크롤 · 불필요/중복 버튼 최종 정리):**
  * **송출자 vs 수신·안내자 역할 UI 명확화 (검증 완료 6개 전송 엔진 100% 무변경 보존):**
    * **요청자·송출자 (`viewer`, QR 스캔·PIN 입력자):** 연결 즉시 `📤 송출자 (요청자)` 배지가 붙은 공유 선택 팝업(`#inviteeModal`) 자동 오픈 (내 화면·카메라·사진 선택 메인, `상대방 화면 먼저 보기`는 하단 보조 버튼으로 축소 / 공유 요청 수신 시 숨김)
    * **수신·안내자 (`host`, QR·PIN 표시자):** 연결 시 공유 선택 팝업을 띄우지 않고, 스테이지 중앙의 혼동 버튼(초록 `상대방에게 공유 요청`, 검정 `내 화면 대신 공유하기`)을 모두 숨겨 순수 수신 대기 화면만 깔끔하게 표시
  * **수신·안내자 화면 자동 스크롤 포커싱 (`focusStageArea`):**
    * QR 패널을 띄워둔 수신자 화면에서 연결 완료 시(1차) 및 첫 영상·사진 프레임 수신 시(2차, 최초 전환 1회) 공유 화면 스테이지(`#stageFullscreenTarget`)로 부드럽게 자동 이동
  * **2차 중복·불필요 버튼 완전 정리:**
    * `전체화면 보기` 통합 (3곳 → **스테이지 우측 상단 1곳** `#stageFullscreenBtn`)
    * `끝내기`/`종료` 통합 (2곳 → **상단 헤더 1곳** `[■ 끝내기]`, 하단 플로팅 독은 순수 주석 도구 `레이저·펜·동그라미·지우기`만 유지)
    * 불필요한 노란색 자동재생 잠금 해제 배너(`#iosForcePlayBanner`) 및 `forceUnlockVideoPlayback()` 관련 HTML·JS 코드 완전 삭제
  * **안정성 디버깅 반영:** `updateEmptyStageUI()` 단일화로 문구 충돌 방지, `updateFullscreenLabels()` null 참조 제거, `stopAllSharingAndDisconnect()` 종료 상태 초기화 순서 보정
* **완료 (2026-11-24 / 신기능 `clip-sync.html` v1.0 신규 제작, `index.html` 개편 및 파비콘 적용):**
  * **`clip-sync.html` v1.0 (실시간 클립보드 · 텍스트 슝) 신규 추가:**
    * **초간결 2단계 UX:** 1단계 QR·4자리 PIN 연결 화면(`#stepConnectView`)에서 스마트폰 QR 스캔(`?pin=XXXX`) 또는 4자리 번호 입력 시 양쪽 기기가 동시에 2단계 1:1 양방향 클립보드 채팅창(`#stepChatView`)으로 자동 전환
    * **통신·보안 엔진:** 3중 MQTT WSS(EMQX · HiveMQ · Eclipse) 동시 접속, PIN 기반 SHA-256 토픽 + AES-GCM 종단간 암호화(비HTTPS 안전 폴백), `msgId` 중복 제거 및 `CLIP_ACK` 미수신 시 자동 재전송(최대 2회)
    * **원클릭 클립보드·안정성:** 말풍선별 `[📋 복사]`(`execCommand` 폴백 포함), URL 자동 감지 시 `[🔗 열기]`(`http:`/`https:`만 허용), 하단 `[📋 클립보드 붙여넣기]`·`[🚀 슝 전송]`, 백그라운드 복귀(`visibilitychange`) 자동 채널 복구, 종료(`pagehide`) 시 사전 암호화 `BYE` 동기 전송, 서버·로컬 저장 없음(종료 시 즉시 삭제)
  * **`index.html` 메인 대시보드 4×3 카드 개편 및 파비콘 적용:**
    * 기존 11번 `유튜브 MP3 추출 (NAS)` 카드 제거
    * 신규 `01. 실시간 클립보드 · 텍스트 슝` (`./clip-sync.html`) 카드를 최상단 01번에 전용 네온 SVG 일러스트와 함께 배치
    * 기존 01~10번 도구를 모두 +1 이동하여 02~11번으로 재정렬 (`02. 이미지 포맷·크기 변환` ~ `11. 실시간 화면 공유 및 레이저 포인터`)
    * 브라우저 탭 및 즐겨찾기 아이콘을 **🛠️ 인라인 SVG 파비콘**으로 변경
* **완료 (2026-12-03 / 로컬 `agy` 원스톱 개발 환경 구축 · `index.html` 12번 교체 · `smart-memo.html` v1.0 배포 완료):**
  * **로컬 `agy` (`Antigravity CLI`) 원클릭 실행 및 자동 배포 환경 세팅:**
    * 웹 브라우저 코드 생성 렉을 제거하기 위해 로컬 작업 폴더(`E:\조재성\개발 테스트\you-tility`)에서 직접 대화·코딩·`git push`를 처리하는 `agy` (Gemini 4 Neon) 워크플로우 전환
    * 바탕화면 `You-tility_agy.bat` 완성 (`chcp 65001` UTF-8 한글 경로 깨짐 방지, `agy` 경로 자동 탐색, `cmd /k` 창 유지)
    * `git push origin main` 영구 자동 허용(`3번`, `settings.json` 저장) 적용
    * 외부 원격 활용 기준 정리: 집 PC에서는 `You-tility_agy.bat` 원스톱 작업, 외부에서는 웹 제미나이 아이디어 정리 + 필요 시 크롬 원격 데스크톱 활용
  * **노트북 소스 경량화:**
    * 웹 노트북에 등록되어 있던 구버전 `.txt` 소스 파일 일괄 삭제 → `memo.md` 및 `도련님 인텔리전스 컨텍스트` 2개만 유지
  * **`index.html` 12번 메뉴 교체 및 신기능 `smart-memo.html` v1.0 배포·동작 검증 완료:**
    * **`index.html`:** 기존 12번 `+ 새 기능 제안하기` 카드 제거 → `12. 만능 메모장` (`./smart-memo.html`, `category: "ai"`, `status: "LIVE"`, `cardStyle: "cyan-pink"`, 전용 네온 SVG 일러스트, 클릭 즉시 이동 연결) 교체 완료
    * **`smart-memo.html` v1.0 (버튼 없는 미니멀 만능 메모장):** `agy`에서 기획·제작·디버깅·GitHub 커밋/푸시까지 일괄 처리 및 배포 정상 동작 확인
      * **미니멀 레이아웃:** 초슬림 상단바(대시보드·목록 토글·새 메모·`[···]` 통합 메뉴), 접이식 좌측 목록(미니 검색창·호버 고정/삭제), 다크 네온 톤 순수 백지 중앙 에디터, 하단 자동저장·글자 수 상태바
      * **스마트 기능:** 버튼 없는 실시간 수식 자동 계산, 간편 체크리스트(`[]`) 및 마크다운(`#`, `**굵게**`), URL·전화번호·계좌번호 자동 인식 복사/열기, 이미지 `Ctrl+V` 및 `.txt`/`.md` 파일 드래그 열기, `[···]` 통합 메뉴(전체 복사, 텍스트 정리, AES 비밀 메모 잠금, 음성 받아쓰기, `.txt`/`.md` 저장 및 `.json` 전체 백업)
* **완료 (2026-12-04 / 신기능 `reels-downloader.html` v1.0 신규 제작·실기기 검증, `reels-proxy-worker.js` 생성, `index.html` 13~15번 슬롯 추가):**
  * **`index.html` 13·14·15번 슬롯 확장 (기존 01~12번 100% 무변경 보존):**
    * `13. 인스타그램 릴스 다운로더` (`./reels-downloader.html`, `category: "media"`, `badge: "LIVE"`, `cardClass: "card-neon-cyan-pink"`, 전용 네온 릴스 다운로드 인라인 SVG 일러스트, 클릭 즉시 이동) 추가
    * `14. 준비 중 (빈 슬롯)`, `15. 준비 중 (빈 슬롯)` (`category: "all"`, `badge: "COMING SOON"`, `cardClass: "card-dashed"`, 미니멀 점선 `+` SVG) 추가
  * **`reels-downloader.html` v1.0 (인스타그램 릴스 다운로더 — 극단적 심플 UI & 아이폰 실기기 검증 완료):**
    * **멀티 폴백 추출 엔진 (`API_ENDPOINTS`) 및 MP4 무결성 검증:** 1~3순위 `btch-downloader` 공식 `CORS=*` 백엔드 3중 미러(`backend1~3.tioo.eu.org/igdl`), 4~5순위 독립 백엔드 `nayan-video-downloader`(`/ndown`, `/instagram`), 6순위 `parth-dl` 방식 `contextJSON` 이중 JSON 디코딩 안전망 구성. 실제 MP4 매직 바이트(`ftyp`) 검증·오류 URL 필터링 및 `/reel/`·`/reels/`·`/p/`·`/tv/`·`/share/` 링크 + `?igsh=` 추적 파라미터 자동 정제 지원.
    * **극단적 심플 UI & OS별 자동 분기:** 초슬림 상단바(`← 대시보드` + 타이틀)와 중앙 `[URL 입력창 · 단일 실행 버튼 · 1줄 상태 텍스트]`만 배치(미리보기·화질 선택·푸터·API 안내문 완전 배제). **PC**(접속 시 자동 포커스·`Ctrl+V` 즉시 `reels_YYYYMMDD_HHMMSS.mp4` 저장), **iOS**(`[📋 붙여넣기 & 저장]` → `navigator.share({ files })` 사진첩 저장 우선·취소/미지원 시 일반 다운로드 폴백), **Android**(`[📋 붙여넣기 & 다운로드]` → Blob 즉시 저장).
    * **iOS Safari 실기기 UX 최종 보정:** `maximum-scale=1.0, user-scalable=no` 뷰포트·입력창 `font-size: 16px` 고정·`overflow-x: hidden`으로 자동 확대 및 좌우 잘림 완전 차단, 붙여넣기·추출 시작 시 `dismissKeyboardAndResetViewport()`로 키보드 즉시 닫기 및 공유 시트 겹침 방지, 클립보드 읽기 성공 시 포커스 없이 공유 시트 직행(권한 거부 시에만 입력창 포커스), 완료 후 입력창 자동 비우기 및 초기 대기 상태 복귀.
  * **`reels-proxy-worker.js` (초경량 Cloudflare Workers 중계기):** 추후 개인 무료 Cloudflare Workers 직접 연동용 38줄 ES Module 중계기(CORS + MP4 스트리밍 프록시)를 루트에 배치하고 `reels-downloader.html` 최상단 주석에만 1줄 연동법 표기.
* **다음 작업:**
  * `reels-downloader.html` 및 `smart-memo.html` 실사용 중 세부 기능 보완
  * `index.html` 14·15번 빈 슬롯 신규 유틸리티 도구 기획 및 제작
  * (선택) 개인 Cloudflare Workers 배포 시 `reels-proxy-worker.js`를 `reels-downloader.html` `API_ENDPOINTS` 1순위에 연동
  * (선택) 로컬 저장소 루트에 `GEMINI.md` 추가하여 `agy`에서도 호칭·프로젝트 규칙 자동 연동

#### 5. 대화 마무리 규칙
* 사용자가 "인수인계서 업데이트해 줘"라고 요청하면, 오늘 수정한 파일과 변경된 기능 내역을 위 **4번 항목**에 바로 덮어쓸 수 있도록 정리해 줍니다.
