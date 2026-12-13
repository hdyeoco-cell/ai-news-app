// 카테고리별 밝은 포인트 색. 카드의 카테고리 칩과 카테고리 탭 점에 쓴다.
// Tailwind가 클래스를 인식하도록 전체 클래스명을 문자열 그대로 적는다.
// 카테고리 목록 자체(프롬프트·검증)는 categories.ts가 단일 출처이므로 여기서는 색만 다룬다.
type CategoryColor = { dot: string; chip: string };

const COLORS: Record<string, CategoryColor> = {
  "LLM/생성AI": {
    dot: "bg-blue-500",
    chip: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  },
  로보틱스: {
    dot: "bg-orange-500",
    chip: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  },
  "이미지/영상AI": {
    dot: "bg-pink-500",
    chip: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
  },
  "AI 칩/인프라": {
    dot: "bg-emerald-500",
    chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  "정책/규제": {
    dot: "bg-amber-500",
    chip: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  "비즈니스/투자": {
    dot: "bg-cyan-500",
    chip: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300",
  },
  기타: {
    dot: "bg-zinc-400",
    chip: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  },
};

const FALLBACK = COLORS["기타"];

export const categoryColor = (category: string): CategoryColor => COLORS[category] ?? FALLBACK;
