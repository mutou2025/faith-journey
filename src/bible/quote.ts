// 构建时按出处取和合本经文（只在 .astro 的 frontmatter 里用）
import { CUV } from './data';
import { BOOKS } from './books';
import { parseRef, refHref } from './ref';

export interface Quote { ref: string; href: string; zh: string }

/** 例：quote('路18:27') → { ref: '路加福音 18:27', href, zh } */
export function quote(input: string): Quote {
  const r = parseRef(input);
  if (!r || !r.verse) throw new Error(`经文出处无法解析：${input}`);
  const bi = BOOKS.indexOf(r.book);
  const end = r.verseEnd ?? r.verse;
  const vs = CUV[bi][r.chapter - 1].slice(r.verse - 1, end).filter((t): t is string => !!t);
  if (!vs.length) throw new Error(`找不到经文：${input}`);
  const ref = `${r.book.name} ${r.chapter}:${r.verse}${r.verseEnd ? `-${r.verseEnd}` : ''}`;
  return { ref, href: refHref(r), zh: vs.join('') };
}

/** 只要链接 */
export function refLink(input: string): string {
  const r = parseRef(input);
  if (!r) throw new Error(`经文出处无法解析：${input}`);
  return refHref(r);
}
