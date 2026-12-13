import { DeleteButton } from "@/components/DeleteButton";
import { SaveButton } from "@/components/SaveButton";
import type { Article } from "@/db/schema";
import { categoryColor } from "@/lib/categoryColors";

export function ArticleCard({ article: a }: { article: Article }) {
  const color = categoryColor(a.category);
  return (
    <article className="group relative flex flex-col gap-3 rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:border-blue-300 hover:shadow-md hover:shadow-blue-100/70 dark:hover:shadow-none motion-safe:hover:-translate-y-0.5 focus-within:border-blue-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-800 dark:focus-within:border-blue-800">
      <DeleteButton id={a.id} />

      {/* 1단계: 카테고리 (카테고리별 밝은 색 칩) */}
      <p className="pr-8">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${color.chip}`}
        >
          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${color.dot}`} />
          {a.category}
        </span>
      </p>

      {/* 2단계: 제목 — 카드에서 가장 크고 굵은 요소. 호버 시 파란색으로 */}
      <h2 className="break-keep text-lg font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-50">
        <a
          href={a.link}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm outline-none transition-colors group-hover:text-blue-700 focus-visible:underline dark:group-hover:text-blue-300"
        >
          {a.titleKo}
        </a>
      </h2>

      {/* 3단계: 요약 — 읽기 쉬운 줄 길이와 대비, 최대 5줄 */}
      <p className="line-clamp-5 break-keep text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {a.summaryKo}
      </p>

      {/* 4단계: 출처·날짜(메타)와 액션을 구분선 아래로 분리 */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-blue-50 pt-3 dark:border-zinc-800">
        <div className="min-w-0 text-xs leading-tight text-zinc-500 dark:text-zinc-400">
          <p className="truncate font-medium text-zinc-700 dark:text-zinc-300">{a.source}</p>
          {a.publishedAt && (
            <time dateTime={a.publishedAt.toISOString()} className="tabular-nums">
              {a.publishedAt.toLocaleDateString("ko-KR")}
            </time>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={a.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            원문 보기
            <span
              aria-hidden
              className="ml-0.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
          {a.obsidianPath ? (
            <span
              title={a.obsidianPath}
              className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-700 dark:bg-violet-950 dark:text-violet-300"
            >
              Obsidian 저장됨
            </span>
          ) : (
            <SaveButton id={a.id} />
          )}
        </div>
      </div>
    </article>
  );
}
