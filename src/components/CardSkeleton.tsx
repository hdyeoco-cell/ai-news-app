// 뉴스 카드 로딩 상태(스켈레톤). ArticleCard와 같은 구조(카테고리 → 제목 → 요약 → 구분선 → 메타)로 자리만 잡아 둔다.
function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-blue-100 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="h-3 w-24 rounded bg-blue-100/70 dark:bg-zinc-800" />
      <div className="space-y-2">
        <div className="h-5 w-full rounded bg-blue-100/70 dark:bg-zinc-800" />
        <div className="h-5 w-3/5 rounded bg-blue-100/70 dark:bg-zinc-800" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-blue-100/70 dark:bg-zinc-800" />
        <div className="h-3 w-full rounded bg-blue-100/70 dark:bg-zinc-800" />
        <div className="h-3 w-2/3 rounded bg-blue-100/70 dark:bg-zinc-800" />
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-blue-50 pt-3 dark:border-zinc-800">
        <div className="space-y-1.5">
          <div className="h-3 w-20 rounded bg-blue-100/70 dark:bg-zinc-800" />
          <div className="h-3 w-14 rounded bg-blue-100/70 dark:bg-zinc-800" />
        </div>
        <div className="h-4 w-16 rounded bg-blue-100/70 dark:bg-zinc-800" />
      </div>
    </div>
  );
}

export function CardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="뉴스를 불러오는 중"
      className="grid animate-pulse gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
