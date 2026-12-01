# DARI

### 내 언어로 준비하는 난민 신청

**난민신청자가 자신의 언어로 신청서를 직접 작성·번역하고, 필요한 절차와 일정을 준비하며, 경험과 정보를 나누도록 돕는 모바일 서비스**

카카오 테크포임팩트 2026 · 공익법센터 어필(APIL)과 함께한 프로젝트

[웹 체험판](https://jwl112.github.io/dari-feedback-preview/) · [핵심 기능](#핵심-기능) · [설치-실행 안내](#설치-및-실행) · [관련 자료](#관련-자료)

> 웹 체험판은 로그인 없이 사용 흐름을 살펴보는 버전입니다. 가상 데이터와 미리 준비한 번역 예시를 사용하며, 실제 번역이나 신청서 제출은 제공하지 않습니다.

## 풀고자 하는 사회 문제

난민신청자는 낯선 나라에서 보호를 요청하기 위해 자신의 상황과 경험을 설명해야 합니다. 이때의 어려움은 외국어로 문장을 쓰는 것에만 있지 않습니다.

- **질문 이해와 진술 전달** — 행정·법률 문항의 뜻을 파악하고, 사건의 경위와 경험을 구체적으로 작성해야 하는 부담
- **민감한 정보의 처리** — 박해 경험, 가족·신분 정보 등을 번역 서비스나 타인에게 전달할 때의 불안
- **흩어진 준비 정보** — 신청 절차, 방문 장소, 준비 서류와 일정 정보를 각각 찾아 확인해야 하는 어려움

국내 난민신청 절차와 통번역·정보 접근의 문제는 [UNHCR의 신청 안내](https://help.unhcr.org/southkorea/applying-for-asylum/how-to-apply-for-asylum-in-korea/)와 [난민인권센터의 한국사회의 난민인권보고서](https://nancen.org/2396)를 참고했습니다. DARI는 이러한 장벽으로 자신의 이야기를 전달하거나 다음 준비를 이어가기 어려운 상황에 주목했습니다.

## 솔루션 개요

### 대신 쓰는 AI에서, 직접 작성과 준비를 돕는 서비스로

초기에는 모국어 대화에서 정보를 추출하고 AI가 신청서 초안을 생성하는 방식을 검토했습니다. 이후 어필과의 현장 방문·전문가 대화, 신청자 대상 서면 설문, 중간발표 피드백을 거치며 방향을 조정했습니다.

| 확인한 내용 | 반영한 방향 |
| --- | --- |
| 작성 경험과 어려움에 개인차가 있고, 번역기를 활용한 작성 경험도 존재 | AI의 진술 생성보다 문항 이해·직접 입력·번역 확인에 집중 |
| 정보의 열람·보관 주체에 대한 우려 | 모바일 체험판에 기기 내 번역 적용, 신청서와 공개 게시물의 데이터 경로 구분 |
| 신청 준비 정보를 찾아야 하는 부담과 기존 번역기·LLM과의 차별화 필요 | 공식 문항 기반 작성, 절차·일정·준비 서류, 경험 공유를 한 앱에서 연결 |

직접 진행한 서면 설문은 난민신청 경험자 **3명의 탐색적 조사**입니다. 전체 난민신청자의 수요를 대표하는 통계나 서비스 효과 검증으로 해석하지 않습니다. 외부 인권보고서의 인터뷰와 팀의 직접 조사도 구분해 활용했습니다.

## 핵심 기능

| 기능 | 사용자가 하는 일 | 제공하는 도움 |
| --- | --- | --- |
| **신청서 작성** | 필요한 문항 선택 → 자신의 언어로 입력 → 번역 확인·수정 → 작성본 다운로드 | 체크·단답형과 서술형에 맞춘 입력, 문항별 안내, 원문 보존, PDF·HWP 출력 |
| **스케줄러** | 내 일정 확인 → 일정에 연결된 준비 체크 → 신청 준비 단계별 안내 확인 | 내 일정·신청 준비 통합, 접을 수 있는 준비 목록, 신청서 이어쓰기와 연결, 첫 진입 소개·가이드 |
| **커뮤니티** | 궁금한 내용 검색 → 질문·댓글 작성 → 경험 공유 | Q&A·생활정보·공지 게시판을 통한 정보 교류 |

### 신청서 작성부터 출력까지

1. 문항별 질문과 작성 안내를 확인하고 필요한 부분부터 직접 작성
2. 입력 원문을 유지한 채 번역 결과를 확인·수정하고, 답변별 확인 상태 기록
3. 다운로드 화면에서 번역·확인이 필요한 문항으로 이동해 보완
4. PDF 또는 HWP로 다운로드. 긴 답변은 문항 번호가 표시된 별지로 연결

현재 작성 화면의 출력은 **2024년 12월 3일 개정 공식 서식**을 기반으로 합니다. 원본의 서약·서명란은 자동 입력하지 않으며, 다운로드 화면에서 **인쇄 후 필요한 자필 작성·서명**을 안내합니다. 앱에서 작성한 파일이 자동으로 기관에 제출되지는 않습니다.

### 기존 번역기·범용 LLM과 다른 점

- **신청서에 맞춘 작업 흐름** — 공식 문항과 작성 안내, 조건부 질문, 답변 확인과 서식 출력을 연결
- **사용자가 작성한 말의 보존** — 원문과 번역을 구분하고, 미작성 내용을 추론해 채우거나 긴 진술을 임의로 요약하지 않는 출력 방식
- **작성 이후까지 이어지는 준비** — 번역 결과를 얻는 데서 끝나지 않고 일정·준비 정보와 경험 공유로 연결
- **기기 내 번역 경로** — ML Kit 모바일 체험판에서 신청서 텍스트를 번역 서버에 전송하지 않고 번역. 최초 언어 모델 다운로드에는 인터넷 연결 필요

### 기대 효과와 다음 검증

기대하는 변화는 문항을 이해하고 답변을 정리하는 부담의 완화, 준비 누락과 반복적인 정보 탐색의 감소, 경험을 나누는 연결의 형성입니다. 신청 이후에도 생활 정보를 주고받는 공간으로 이어지는 것을 목표로 합니다.

작성 시간 감소, 번역 정확성, 준비 누락 감소 등은 아직 효과가 입증된 결과가 아닙니다. 사용자·전문가 테스트에서 문항 이해, 입력과 번역 확인의 막힘, 출력물 검토, 일정·서류 준비 흐름을 확인할 예정입니다.

## 체험 버전과 소스 구분

**현재 `main`에 모든 체험용 변경이 병합되어 있지는 않습니다.** 실행하려는 버전에 맞는 브랜치를 사용해 주세요.

| 버전 | 소스 | 용도와 상태 |
| --- | --- | --- |
| 기본 개발 버전 | `main` | 신청서·스케줄러·커뮤니티 통합 앱. 브라우저 번역은 별도 로컬 서버, 네이티브 번역은 기존 LiteRT-LM 경로 사용 |
| ML Kit 모바일 체험판 | [`feat/mobile-mlkit`](https://github.com/woojin0220/2026-TechForImpact-DARI/tree/feat/mobile-mlkit) | Android APK 빌드·에뮬레이터 동작 확인. iOS 네이티브 연결 코드는 포함되어 있으나 Xcode 빌드·서명·실기기 검증 필요 |
| 로그인 없는 웹 체험판 | [`feat/web-feedback`](https://github.com/woojin0220/2026-TechForImpact-DARI/tree/feat/web-feedback) | [공개 체험 링크](https://jwl112.github.io/dari-feedback-preview/). 실제 번역 없이 가상 예시로 작성·다운로드와 화면 흐름 체험 |

통합 스케줄러는 `main`에 반영되어 있습니다. **내 일정 / 신청 준비**, 일정별 준비 목록, 단계별 안내와 첫 진입 가이드를 제공합니다. 개발용 Supervisor에는 일정 예시 2개가 표시됩니다. 모바일·웹 체험판은 별도 브랜치이므로 새 스케줄러 적용에는 해당 브랜치 통합과 재빌드가 필요합니다. 자세한 범위는 [통합 스케줄러 안내](docs/SCHEDULER_WORKSPACE.md)를 참고하세요.

## 설치 및 실행

### 1. 설치 없이 사용 흐름 체험

[웹 체험판 열기](https://jwl112.github.io/dari-feedback-preview/) → 언어 선택 → 체험 시작

- 첫 화면의 **가상 예시로 작성 흐름 보기**에서 14.2번 문항의 작성·확인·다운로드 흐름 체험
- iPhone: Safari에서 열기 → 공유 → 홈 화면에 추가. 홈 화면 아이콘으로 앱처럼 실행 가능
- 웹앱이므로 App Store 설치나 TestFlight 가입은 불필요. 네이티브 iOS 앱과는 구분
- 신청서·일정·게시물은 체험용 로컬 데이터이며 다른 방문자와 공유되지 않음

### 2. `main` 개발 화면 실행

필요 환경: Git, **Node.js 22 이상**, npm. 화면 확인에는 Python·Ollama·Android Studio가 필요하지 않습니다.

```sh
git clone --branch main --single-branch https://github.com/woojin0220/2026-TechForImpact-DARI.git DARI
cd DARI/capacitor-web
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

브라우저에서 `http://127.0.0.1:5173` 접속 → 언어 선택 → **Supervisor 테스트 계정으로 입장**. 이메일 인증 없이 로컬 샘플 데이터를 확인할 수 있습니다. 이 계정은 개발 서버 전용이며 일반 배포 빌드에서는 활성화되지 않습니다.

화면 체험만 할 때는 `.env` 설정이 필요하지 않습니다. 이 상태에서 실제 번역을 누르면 별도 번역 환경이 필요하다는 오류가 발생할 수 있습니다. `.env.example`에는 과거 실험 설정도 있으므로 전체를 그대로 복사하지 않습니다.

**브라우저에서 실제 로컬 번역을 시험할 경우**에는 Python 3와 Ollama가 추가로 필요합니다. Ollama에서 지원 모델을 준비하고, 저장소 루트의 `local_verification_server.py`를 실행합니다. 예를 들어 PowerShell에서는 다음과 같이 실행할 수 있습니다.

```powershell
# Ollama가 실행 중인 상태에서 모델 준비
ollama pull qwen3:4b

# 저장소 루트에서 별도 터미널로 실행
$env:DARI_TRANSLATION_MODEL = 'qwen3:4b'
python local_verification_server.py
```

앱은 `http://127.0.0.1:8765/v1/translate`로 요청합니다. 개발 컴퓨터의 모델을 사용하는 경로이며 휴대폰의 ML Kit 번역과는 다릅니다. 이 실행 예시는 번역 품질을 보장하는 모델 선정 결과가 아닙니다.

### 3. Android ML Kit 체험판 빌드

필요 환경: Node.js 22 이상, JDK 21, Android SDK 36. Android Studio 등에서 SDK 경로를 설정해야 합니다.

```powershell
git clone --branch feat/mobile-mlkit --single-branch https://github.com/woojin0220/2026-TechForImpact-DARI.git DARI-mobile
cd DARI-mobile/capacitor-web
npm ci
.\scripts\build-feedback-android.ps1 -JdkHome 'JDK21 설치 경로'
```

결과 파일: `capacitor-web/android/app/build/outputs/apk/debug/app-debug.apk`

체험용 debug APK이며 스토어 출시용 빌드와는 구분됩니다. 첫 번역 시 동의 후 필요한 언어 모델을 다운로드하고, 모델 준비 뒤에는 기기 내에서 번역합니다. iOS 빌드·서명 방법과 검증 범위는 [모바일 체험판 안내](https://github.com/woojin0220/2026-TechForImpact-DARI/blob/feat/mobile-mlkit/docs/MOBILE_MLKIT_HANDOFF.md)를 참고하세요.

### 4. 빌드와 테스트

`capacitor-web/`에서 실행합니다.

```sh
npm test
npm run build
```

`npm run build`는 기본 배포 빌드입니다. 체험판 전용 빌드 명령은 각 브랜치의 [모바일 안내](https://github.com/woojin0220/2026-TechForImpact-DARI/blob/feat/mobile-mlkit/docs/MOBILE_MLKIT_HANDOFF.md)와 [웹 안내](https://github.com/woojin0220/2026-TechForImpact-DARI/blob/feat/web-feedback/docs/WEB_FEEDBACK.md)를 따릅니다.

실제 계정과 공유 커뮤니티를 연결하려면 Supabase 프로젝트·마이그레이션과 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 설정이 필요합니다. 상세 설정은 [로그인·계정·권한 문서](docs/PLATFORM_AUTH.md)를 참고하세요. 서버용 비밀 키는 프런트엔드 환경 변수에 넣지 않습니다.

## 기술 구성과 데이터 처리

| 영역 | 구성 |
| --- | --- |
| 앱 화면 | React · TypeScript · Vite |
| 모바일 패키징 | Capacitor · Android / iOS 네이티브 프로젝트 |
| 모바일 체험판 번역 | Google ML Kit 온디바이스 번역 (`feat/mobile-mlkit`) |
| 기본 버전의 모델 실험 | LiteRT-LM 네이티브 실행 · Ollama 로컬 개발 서버 |
| 문서 출력 | pdf-lib · fontkit · HWP 5 바이너리 편집 |
| 계정·공유 커뮤니티 | Supabase Auth · PostgreSQL · RLS |

- **신청서 작성 내용**: 현재 `sessionStorage`에 저장. 새로고침·화면 이동 시 복원하지만, 탭·앱 종료 이후 보존이나 다른 기기 동기화를 보장하지 않음
- **일정·준비 기록**: 현재 브라우저·앱의 로컬 저장소 사용. 기관의 공식 접수·예약 기록과는 별개
- **모바일 체험판의 신청서 번역**: 준비된 ML Kit 언어 모델로 기기 내 처리. 초기 모델 다운로드와 번역할 텍스트의 외부 전송은 구분
- **PDF·HWP 생성**: 앱 내부에서 현재 답변으로 파일 생성. 생성 과정에서 모델을 호출하거나 문서 변환 서버에 업로드하지 않음
- **공유 커뮤니티**: 운영 연결 시 계정·공개 게시물·댓글은 Supabase 사용. 신청서가 기기에 남는다는 설명을 앱의 모든 데이터에 적용하지 않음
- **공개 웹 체험판**: 실제 번역 API와 Supabase에 연결하지 않는 별도 모드

원문 보존과 기기 내 처리는 번역의 정확성이나 저장 데이터의 암호화를 보장하는 의미가 아닙니다. 현재 기능·제한은 [작성본 저장 방식](docs/APPLICATION_DRAFT_STORAGE.md)과 [다운로드 구현 기록](docs/APPLICATION_DOWNLOAD_2026-11-27.md)에서 확인할 수 있습니다.

### 프로젝트 구조

```text
capacitor-web/
  src/application/    신청서 문항·입력·번역 확인·출력
  src/procedure/      스케줄러 진입 연결
  src/scheduler/      일정·신청 준비 통합 화면과 상태 관리
  src/community/      커뮤니티 화면·데이터 처리
  src/platform/       계정·권한·Supabase 연결
  src/shell/          세 기능을 연결하는 앱 탭
  android/            Android 프로젝트
  ios/                iOS 프로젝트
supabase/             DB 마이그레이션·함수·권한 테스트
docs/                 기능 설계·구현·검증 기록
tools/                번역·개인정보 처리 등 실험 도구
```

## 현재 범위와 남은 과제

- 공식 기관의 신청 접수·예약·사건 조회 기능은 포함하지 않음. 일정과 현재 단계는 사용자가 기록한 정보
- 번역 품질과 법률·행정상 제출 적합성은 별도 전문가 검토 대상. 실제 제출 전 최신 서식과 기관 안내 확인 필요
- Android 물리 기기와 iPhone의 실제 사용 환경, 언어별 번역 품질에 대한 추가 검증 필요
- 장기 보관·복구, 준비 정보의 갱신 체계, 커뮤니티 운영 정책과 사용자 테스트 결과 반영이 다음 과제

## 관련 자료

### 프로젝트·협력 조직

- [카카오 테크포임팩트](https://techforimpact.io/)
- [공익법센터 어필(APIL) — 협력 펠로우 조직](https://apil.or.kr/)

### 문제 이해와 신청 안내

- [UNHCR 대한민국 — 한국에서 난민 신청하기](https://help.unhcr.org/southkorea/applying-for-asylum/how-to-apply-for-asylum-in-korea/)
- [난민인권센터 — 한국사회의 난민인권보고서](https://nancen.org/2396)
- [하이코리아](https://www.hikorea.go.kr/) · [국가법령정보센터](https://www.law.go.kr/)
- [앱에 포함한 공식 서식의 출처·개정일·해시](capacitor-web/public/forms/refugee-application-2024-hwp.source.json)

### 구현·실험 기록

- [신청서 다운로드와 PDF·HWP 출력](docs/APPLICATION_DOWNLOAD_2026-11-27.md)
- [신청서 저장과 계정 구분](docs/APPLICATION_DRAFT_STORAGE.md)
- [커뮤니티 구성](docs/COMMUNITY.md)
- [통합 스케줄러와 반응형 화면](docs/SCHEDULER_WORKSPACE.md)
- [모바일 ML Kit 체험판 안내](https://github.com/woojin0220/2026-TechForImpact-DARI/blob/feat/mobile-mlkit/docs/MOBILE_MLKIT_HANDOFF.md)
- [웹 사용 흐름 체험판 안내](https://github.com/woojin0220/2026-TechForImpact-DARI/blob/feat/web-feedback/docs/WEB_FEEDBACK.md)
- [초기 LLM 초안 생성 실험·개발 기록](docs/LEGACY_LLM_DEVELOPMENT.md)

## 팀 소개

**DARI · 카카오 테크포임팩트 2026 참여 팀**

팀원: **이재원 · 김태완 · 이서진 · 홍우진**

협력 조직: **공익법센터 어필(APIL)**

보호를 요청하는 첫걸음부터, 서로의 일상에 힘이 될 때까지.
