import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { articles } from "@/db/schema";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "잘못된 id입니다." }, { status: 400 });

  try {
    const deleted = await db.delete(articles).where(eq(articles.id, id)).returning({ id: articles.id });
    if (deleted.length === 0) return NextResponse.json({ error: "기사를 찾을 수 없습니다." }, { status: 404 });
    return NextResponse.json({ deleted: id });
  } catch (e) {
    console.error("기사 삭제 실패:", e);
    return NextResponse.json({ error: "기사 삭제에 실패했습니다." }, { status: 500 });
  }
}
