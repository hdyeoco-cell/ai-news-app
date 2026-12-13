# UI 가이드 (ui.md)

AI 뉴스 수집기의 화면 구성과 Tailwind CSS 스타일 규칙이다. 새 UI를 만들거나 고칠 때 이 문서를 기준으로 삼는다.
현재 코드(`src/app/page.tsx`, `src/components/*`)에서 쓰는 클래스를 기준으로 정리했고, "추가 버튼"처럼 아직 구현되지 않은 부분은 **(신규)** 로 표시한다.

## 1. 디자인 원칙
- **깔끔함**: 장식을 줄이고 여백과 얇은 테두리로 영역을 나눈다. 그림자는 `shadow-sm`까지만 쓴다(카드 호버 시에만 `shadow-md` 허용).
- **읽기 편함**: 본문은 `leading-relaxed`, 제목은 `leading-snug`. 본문 글자색은 순검정 대신 `zinc-600`/`zinc-400`.
- **밝고 산뜻하게**: 라이트 모드 배경은 연한 하늘색(`#f3f8ff`)에 위쪽에서 번지는 하늘색·연보라 빛(`globals.css`의 `radial-gradient`)을 깐다. 테두리·구분선은 회색 대신 연한 파랑(`blue-100`/`blue-50`)이다.
- **주 강조색은 하나**: 파란색(`blue-600`)만 버튼·활성 탭·링크의 강조색이다. 카테고리 구분용 밝은 색은 `lib/categoryColors.ts`에서만 쓰고, 보라색(`violet`)은 "Obsidian 저장됨" 상태 전용이다.
- **라이트/다크 모드**: 모든 색 클래스에 `dark:` 짝을 둔다. 테마는 OS 설정이 아니라 `<html>`의 클래스(`.light` / `.dark`)로 정한다(`globals.css`의 `@custom-variant dark`·`light`). 배경/글자색 CSS 변수(`--background`, `--foreground`)도 `:root.dark`에서 바뀐다.
  - 전환: 헤더 오른쪽 끝(모든 버튼 뒤)의 `ThemeToggle`(`src/components/ThemeToggle.tsx`). 클릭할 때마다 클래스를 바꾸고 `localStorage("theme")`에 저장한다. 로그인/가입 페이지에서는 화면 오른쪽 위 `absolute right-4 top-4`.
  - 첫 방문(저장값 없음)은 OS 설정을 따른다. `layout.tsx`의 `<head>` 인라인 스크립트가 첫 페인트 전에 클래스를 붙여 깜빡임을 막는다(`<html suppressHydrationWarning>`).
  - 토글 아이콘은 CSS(`dark:hidden` / `hidden dark:block`)로 바꾼다. 라이트에선 달, 다크에선 해. 스타일은 비활성 탭과 같은 흰 원형 버튼(`h-9 w-9 rounded-full ring-1 ring-blue-100`).
- **한국어 우선**: 모든 UI 문구는 한국어.

## 2. 색상 토큰

| 용도 | 라이트 | 다크 |
|---|---|---|
| 페이지 배경 | `--background` (#f3f8ff) + 상단 하늘색·연보라 빛 | `--background` (#0a0a0a) + 상단 파랑·보라 빛(낮은 불투명도) |
| 카드 배경 | `bg-white` | `dark:bg-zinc-900` |
| 카드 테두리 | `border-blue-100` (호버 `blue-300`) | `dark:border-zinc-800` |
| 본문 글자 | `text-zinc-600` | `dark:text-zinc-400` |
| 보조 글자(메타) | `text-zinc-500` | `dark:text-zinc-400` |
| 주 강조(버튼, 활성 탭, 링크) | `bg-blue-600` / `text-blue-600` | 동일 |
| 카드 카테고리 칩 | 카테고리별 `bg-{색}-100 text-{색}-800` + 점 `bg-{색}-500` | `dark:bg-{색}-950 dark:text-{색}-300` |
| 저장됨 뱃지 | `bg-violet-100 text-violet-700` | `dark:bg-violet-950 dark:text-violet-300` |
| 오류 메시지 | `text-red-600` | 동일 |

카테고리 색 (`lib/categoryColors.ts`가 단일 출처. 새 카테고리를 추가하면 여기에도 색을 넣는다):

| 카테고리 | 색 |
|---|---|
| LLM/생성AI | blue |
| 로보틱스 | orange |
| 이미지/영상AI | pink |
| AI 칩/인프라 | emerald |
| 정책/규제 | amber |
| 비즈니스/투자 | cyan |
| 기타(및 미등록) | zinc |

## 3. 타이포그래피

| 요소 | 클래스 |
|---|---|
| 페이지 제목 | `text-2xl font-bold` |
| 카드 제목 | `text-lg font-semibold leading-snug tracking-tight break-keep` |
| 카드 요약 | `text-sm leading-relaxed line-clamp-5 break-keep` |
| 메타(출처·날짜) | `text-xs text-zinc-500` |
| 버튼/탭 글자 | `text-sm font-medium` |

## 4. 페이지 레이아웃

```
┌──────────────────────────────────────────────────────┐
│ AI 뉴스 수집기                [새 기사 수집] [👤]    │  ← 헤더
├──────────────────────────────────────────────────────┤
│ (전체) 로보틱스 LLM/생성AI … 기타  [+ 추가]          │  ← 카테고리 바 (신규: 추가 버튼)
├──────────────────────────────────────────────────────┤
│ ┌────────┐ ┌────────┐ ┌────────┐                     │
│ │ 카드   │ │ 카드   │ │ 카드   │                     │  ← 뉴스 카드 목록
│ └────────┘ └────────┘ └────────┘                     │
└──────────────────────────────────────────────────────┘
```

- 컨테이너: `<main className="mx-auto max-w-6xl px-4 py-8">`
- 헤더: `mb-6 flex flex-wrap items-center justify-between gap-4` (좁은 화면에서 줄바꿈)
- 로그인 상태에 따라 헤더 우측이 바뀐다. 로그인: `CollectButton` + `UserButton`, 비로그인: 로그인/가입 버튼.
- 대시보드(`/dashboard`) 헤더에는 `← 전체 목록` 옆에 `FetchNewsButton`("뉴스 가져오기")이 `UserButton` 앞에 놓인다. 스타일은 7절 주 버튼과 같다.
- 비로그인이면 카테고리 바와 카드 목록 대신 `SignInGate`가 렌더된다.
- 헤더 우측 맨 끝에는 항상 `ThemeToggle`이 있다(1절 라이트/다크 모드).
- 푸터: `layout.tsx`에 공통으로 둔다. `mt-auto border-t border-blue-100 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400`.

## 5. 카테고리 바 (뉴스 카드 목록 바로 위)

카테고리는 `lib/categories.ts`의 `CATEGORIES`가 단일 출처이며, 맨 앞에 "전체"를 붙여 가로로 나열한다. 선택 상태는 URL(`/?category=`)로 관리해 서버 컴포넌트가 필터링한다.

```tsx
<nav className="mb-6 flex flex-wrap items-center gap-2">
  <Link href="/" className={tab(!category)}>전체</Link>
  {CATEGORIES.map((c) => (
    <Link key={c} href={`/?category=${encodeURIComponent(c)}`} className={tab(category === c)}>
      {c}
    </Link>
  ))}
  <AddCategoryButton /> {/* (신규) 카테고리 맨 끝 */}
</nav>
```

탭 스타일(`page.tsx`의 `tab()` 헬퍼):

| 상태 | 클래스 |
|---|---|
| 활성 | `rounded-full px-3 py-1 text-sm bg-blue-600 text-white shadow-sm shadow-blue-300/60` + 흰 점 |
| 비활성 | `rounded-full px-3 py-1 text-sm bg-white text-zinc-700 ring-1 ring-blue-100 hover:bg-blue-50 dark:bg-zinc-800 dark:text-zinc-300` + 카테고리 색 점 |

규칙:
- 탭은 항상 알약(`rounded-full`) 모양, 같은 높이. 활성 탭은 파란 채움 하나뿐이다.
- 탭이 많아 한 줄을 넘으면 `flex-wrap`으로 줄바꿈한다 (가로 스크롤 쓰지 않음).

### 5.1 추가 버튼 (신규)
카테고리 목록의 **가장 끝**에 놓는 버튼. 탭과 같은 크기·모양이되, 점선 테두리로 "탭이 아닌 동작"임을 구분한다.

```tsx
<button
  type="button"
  aria-label="카테고리 추가"
  className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-sm text-zinc-500
             hover:border-blue-500 hover:text-blue-600
             dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-blue-400 dark:hover:text-blue-400"
>
  + 추가
</button>
```

- 클릭 시 동작(입력 모달/인라인 입력 등)은 구현 단계에서 정한다. 이 문서는 위치와 모양만 규정한다.
- 주의: 현재 카테고리 7종은 프롬프트·검증·탭이 `CATEGORIES` 하나를 공유한다. 사용자 정의 카테고리를 허용하려면 `lib/claude.ts`의 분류 프롬프트와 zod 검증까지 함께 바꿔야 하므로, 동작을 붙이기 전에 범위를 확인한다.

### 5.2 검색창 (카테고리 바와 같은 줄, 오른쪽)
`src/components/SearchForm.tsx`. 일반 GET 폼(`action="/"`)이라 '검색' 버튼 클릭과 Enter 모두 `/?q=키워드`로 이동하고, 서버 컴포넌트가 `articles`의 `title_ko`·`summary_ko`·`title`을 대소문자 무시(`ilike`)로 필터링한다.
- 배치: 카테고리 `<nav>`와 검색 폼을 `mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3` 래퍼로 묶어 검색창을 오른쪽 끝에 둔다(좁은 화면에서는 아래 줄로 줄바꿈). 폼: `flex items-center gap-2`. 입력창: `w-56 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900`. 버튼은 7절 주 버튼.
- 검색어가 있으면 '초기화' 링크(`text-sm text-zinc-500`)가 나타난다. 카테고리와 검색어는 함께 유지된다(AND).
- 결과 없음: "'키워드'에 대한 검색 결과가 없습니다."

## 6. 뉴스 카드

`src/components/ArticleCard.tsx` 기준. 위에서 아래로 **카테고리 → 제목 → 요약 → 구분선 → 출처·날짜 / 액션** 순으로 시선이 흐른다.

```
┌──────────────────────────────────┐
│ ● 카테고리                    ✕  │  ← 카테고리(점+글자), ✕는 호버 시에만 표시
│ 한국어 제목 (text-lg, semibold)  │  ← 제목 자체가 원문 링크
│ 3~4문장 요약 (text-sm, relaxed)  │
│ ──────────────────────────────── │
│ 출처               원문 보기 →   │  ← 메타(출처·날짜) + 액션, mt-auto로 하단 고정
│ 2026. 12. 13.     [Obsidian 저장]│
└──────────────────────────────────┘
```

- 컨테이너: `group relative flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900`
- 카테고리: 카테고리별 밝은 색 칩 `rounded-full px-2.5 py-0.5 text-xs font-medium` + 같은 색 점(`h-1.5 w-1.5`). 색은 `categoryColor()`에서 가져온다(2절 표).
- 제목: `break-keep text-lg font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-50`. 안쪽 `<a>`가 원문으로 연결되며(`target="_blank" rel="noopener noreferrer"`), 카드 호버 시 `group-hover:text-blue-700`로 바뀐다.
- 요약: `line-clamp-5 break-keep text-sm leading-relaxed text-zinc-600 dark:text-zinc-400`. 한국어 어절이 중간에 끊기지 않도록 `break-keep`을 쓴다.
- 메타 행(카드 하단, `border-t border-zinc-100 pt-3 dark:border-zinc-800`): 출처는 `text-xs font-medium text-zinc-700 dark:text-zinc-300`, 날짜는 `<time>` + `text-zinc-500 dark:text-zinc-400 tabular-nums`. 다크 모드 메타는 `zinc-500`이 대비가 낮아 `zinc-400`을 쓴다.
- 원문 링크: `text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline`. 화살표(→)는 카드 호버 시 `group-hover:translate-x-0.5`로 살짝 움직인다.
- 저장 상태: 저장 전엔 `SaveButton`, 저장 후엔 보라색 "Obsidian 저장됨" 뱃지(`title`에 볼트 상대 경로).
- 카드 높이가 달라도 하단 행이 맞도록 `mt-auto`를 쓴다.
- 삭제 버튼: `DeleteButton`(✕)을 카드(`relative`) 오른쪽 상단 `absolute right-3 top-3`에 둔다. 회색 `text-zinc-400`, 호버 시 `text-red-600`. 카테고리 행은 겹치지 않게 `pr-8`. 마우스 환경(`@media(hover:hover)`)에서는 평소 숨겨 두고 카드 호버/포커스 시 나타난다(`group-hover`, `group-focus-within`). 터치 기기에서는 항상 보인다. 클릭 시 `DELETE /api/articles/[id]`로 DB에서 지우고 `router.refresh()`. Obsidian에 저장된 노트는 지우지 않는다.
- **카드 호버**: 테두리가 `border-blue-300`(다크 `blue-800`)로, 그림자가 `shadow-md`로 바뀌고 `-translate-y-0.5` 만큼 떠오른다(`transition 200ms`, 움직임은 `motion-safe:`일 때만). 키보드 포커스(`focus-within`)에도 같은 테두리 변화가 적용된다. 카드 그림자는 호버 때만 `shadow-md`까지 허용한다.

### 카드 그리드
`grid gap-4 sm:grid-cols-2 lg:grid-cols-3` — 모바일 1열, `sm` 2열, `lg` 3열.

### 페이지 나누기
`src/components/Pagination.tsx`. 대시보드는 한 페이지에 카드 **9개**(`PAGE_SIZE`)씩 보여주고, `?page=N`으로 이동한다(1페이지는 쿼리 없음).
- 위치: 카드 그리드 아래 `mt-8`, 가운데 정렬. `이전` · 페이지 번호 · `다음`.
- 스타일: 탭(5절)과 같은 알약. 현재 페이지는 `bg-blue-600 text-white` + `aria-current="page"`, 첫/끝 페이지에서 이전/다음은 `opacity-50` 비활성.
- 번호는 현재 페이지 앞뒤 2개 + 처음/끝만 보이고 사이는 `…`.
- 범위를 벗어났거나 잘못된 `page` 값은 가장 가까운 유효 페이지로 보정한다. 페이지가 1개뿐이면 렌더하지 않는다.

## 7. 버튼

| 종류 | 클래스 |
|---|---|
| 주 버튼 (수집) | `rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50` |
| 탭 / 알약 | 5절 참고 |
| 추가 버튼 | 5.1절 참고 |

- 진행 중에는 `disabled`로 막고 문구를 바꾼다 (예: "수집·번역 중...").
- 결과 메시지는 버튼 왼쪽에 `text-sm`으로 표시, 실패는 `text-red-600`, 성공은 `text-zinc-500`.

## 8. 상태 화면
- 로딩: `CardSkeleton`(`src/components/CardSkeleton.tsx`) — 카드 6개 모양의 회색 블록(`bg-zinc-200 dark:bg-zinc-800`)을 카드 그리드와 같은 레이아웃에 `animate-pulse`로 표시. `<Suspense fallback>`에 사용하며 `role="status"`·`aria-busy`를 둔다.
- 빈 목록: 같은 스타일로 "기사가 없습니다. '새 기사 수집' 버튼을 눌러보세요."
- 비로그인: `SignInGate` (로그인 모달 자동 표시)

## 9. 접근성·반응형 체크리스트
- 아이콘만 있는 버튼은 `aria-label`을 단다.
- 외부 링크는 `rel="noopener noreferrer"`.
- 활성 탭과 비활성 탭은 색만이 아니라 채움 유무로도 구분된다 (명도 대비 확보).
- 모바일(<640px)에서 가로 스크롤이 생기지 않아야 한다. 긴 제목은 줄바꿈된다.
- 새 색을 추가하기 전에 2절 표에 맞는 토큰이 있는지 먼저 본다.
