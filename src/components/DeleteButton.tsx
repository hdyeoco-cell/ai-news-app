"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function DeleteButton({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [refreshing, startRefresh] = useTransition();

  async function remove() {
    setLoading(true);
    try {
      const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error ?? `삭제 실패 (서버 응답 ${res.status})`);
      startRefresh(() => router.refresh());
    } catch (e) {
      alert(e instanceof Error ? e.message : "삭제 실패");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={remove}
      disabled={loading || refreshing}
      aria-label="뉴스 삭제"
      title="삭제"
      className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full text-sm leading-none text-zinc-400 transition-opacity hover:bg-zinc-100 hover:text-red-600 focus-visible:opacity-100 disabled:opacity-50 group-focus-within:opacity-100 group-hover:opacity-100 dark:hover:bg-zinc-800 [@media(hover:hover)]:opacity-0"
    >
      {loading || refreshing ? "…" : "✕"}
    </button>
  );
}
