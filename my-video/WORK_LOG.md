# Remotion 작업 로그

## 작업 내용

### 타이밍 수정 (Timeline Sync)

#### Part02 — CLAUDE.md
- HowTo 씬: 13s → 41.36s (글로벌 1:14까지)
- Example 씬: 41.36s → 77.36s (글로벌 1:14 ~ 1:50)
- Outcome 씬: 77.36s → 82.56s (글로벌 1:50~)

#### Part03 — Subagent
- Specialists 씬: d2 = 28.3s (글로벌 2:30까지)
- HowToCreate 씬: d4 = 43.0s (글로벌 3:43까지)
- HowToCreate — my-project 폴더 그림: 글로벌 3:05 등장
- ExampleWorkflow — 프롬프트 버블: 글로벌 3:58 등장
- ExampleWorkflow — 리서치 카드 + 화살표: 글로벌 4:12
- ExampleWorkflow — 글쓰기 카드 + 화살표: 글로벌 4:17
- ExampleWorkflow — 검수 카드: 글로벌 4:21
- ExampleWorkflow — 완성된 리포트 + 화살표: 글로벌 4:29
- MentionPrincipleScene — 가장 중요한 원칙: 글로벌 5:07
- Agent 디렉토리 오버레이 추가: ExampleWorkflow 시작 ~ 글로벌 3:58, 화면 중앙 좌측 하단

#### Part04A — Skill (1/2)
- Cabinet 씬: 8s → 21.55s (글로벌 5:50까지)
- "필요할 때 꺼내 씁니다" 텍스트: 글로벌 5:45 등장
- Structure 씬: 21.55s → 60.55s (글로벌 5:50 ~ 6:29)
- my-project 폴더 카드: 글로벌 5:50 즉시 등장
- Closing 씬 삭제 (글로벌 6:29 이후 제거)

#### Part06 — Closing (Outro)
- RecapFour — Subagent 카드: 글로벌 8:59 (93프레임)
- RecapFour — Skill 카드: 글로벌 9:01 (153프레임)
- RecapFour — MCP 카드: 글로벌 9:04 (243프레임)
- Goodbye 씬 시작: 글로벌 9:07 (로컬 18.08s)
- "토요일에 뵙겠습니다": 글로벌 9:15 (240프레임)
- "감사합니다": 글로벌 9:17 (300프레임)

---

### UI 변경

#### BaseSlide.tsx
- 모서리 직각 표시(CornerCrosshairs) 제거
- 좌측 상단 "quietoperatorslab · 사전학습" 제거
- 브레드크럼 네비게이션 추가: `INTRO / CLAUDE.MD / SUBAGENT / SKILL / MCP / OUTRO`
  - 현재 파트는 굵게(fontWeight 800), 나머지는 흐리게(colors.muted)
  - partIndex 기준으로 현재 위치 자동 하이라이트

#### 파트 인트로 Eyebrow 키워드 강조
- 각 파트 TitleScene의 키워드를 진한 주황색(#C75000)으로 강조
  - Part02: `CLAUDE.md`
  - Part03: `SUBAGENT`
  - Part04A: `SKILL`
  - Part05: `MCP`

---

## Git 커밋 내역

| 커밋 | 내용 |
|------|------|
| `ddff987` | Part02, Part03 타이밍 수정 |
| `2c2e393` | Part04A, Part06 타이밍 수정 |
| `8a5cb24` | 브레드크럼 네비, 오렌지 키워드 강조, agent 디렉토리 오버레이 |

---

## 에러 및 해결

### 렌더링 문제: Chrome Headless Shell 반복 다운로드 후 멈춤

**증상**
```
Got Headless Shell
(이후 아무것도 없이 종료, exit code 0)
```
- `npx remotion render` 실행 시 매번 Chrome Headless Shell(113MB)을 재다운로드
- 다운로드 완료 후 아무 작업 없이 조용히 종료
- 출력 파일 생성 안 됨

**원인 추정**
- Chrome Headless Shell 추출 후 캐시 저장 실패
- Windows에서 실행 파일 권한 또는 경로 문제

**해결 방법**
- 기존에 설치된 Chrome 브라우저를 `--browser-executable` 플래그로 직접 지정

```powershell
cd C:\Users\user\Downloads\remotion\my-video
npx remotion render src/index.ts MainVideo out/MainVideo.mp4 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

### 렌더링 문제: 백그라운드 실행 시 SIGTERM으로 중단

**증상**
- 16787 프레임 캡처 완료 후 SIGTERM 수신
- 인코딩 마무리(stitching) 전 종료
- 출력 파일 미생성

**원인**
- 백그라운드 프로세스 타임아웃(10분)이 렌더 완료 전에 도달

**해결 방법**
- 터미널에서 직접 실행 (백그라운드 아닌 포그라운드로)

---

## 렌더 명령어 (정식)

```powershell
cd C:\Users\user\Downloads\remotion\my-video
npx remotion render src/index.ts MainVideo out/MainVideo.mp4 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

- 렌더 시간: 약 13~15분 (16,787 프레임 / 9분 19초 영상)
- 출력 위치: `my-video/out/MainVideo.mp4`
