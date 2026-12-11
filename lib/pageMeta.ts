import type { Metadata } from "next";

/**
 * 정적 페이지 메타데이터 — 대표 주소(canonical)와 공유 미리보기(og:/twitter:)를 한 번에.
 *
 * 왜: 페이지가 openGraph를 지정하지 않으면 레이아웃 기본값을 물려받아 og:url이 홈(https://auraootd.com),
 *   og 제목·설명도 홈과 같았다. canonical과 어긋나는 '홈과 같은 페이지' 신호가 되고, 카카오톡 등에서
 *   링크를 공유하면 어느 페이지든 미리보기가 똑같았다(2026-12 수정).
 * Next.js는 openGraph 객체를 통째로 덮어쓰므로(얕은 병합) siteName·type까지 여기서 다시 채운다.
 */
export function pageMeta(opts: { path: string; title: string; description: string }): Metadata {
  const { path, title, description } = opts;
  const full = `${title} — AURA`; // 레이아웃 title.template와 같은 꼴
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: "AURA", type: "website" },
    twitter: { card: "summary", title: full, description },
  };
}
