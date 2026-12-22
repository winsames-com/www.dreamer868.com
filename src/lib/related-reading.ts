import data from '../data/related-reading.json';

interface Entry { data: { title: string; slug: string; subcategory?: string; order: number } }
interface RelatedItem { title: string; slug: string }

const reads = data.reads as Record<string, string[]>;
const labels = data.labels as Record<string, string>;

/** 相關閱讀：先用 related-reading.json 指定的文章，沒指定才取同分類依 order 排的前 4 篇 */
export function relatedReading(slug: string, subcategory: string | undefined, all: Entry[]): RelatedItem[] {
  const picked = reads[slug];
  if (picked) {
    return picked.map((s) => {
      const hit = all.find((a) => a.data.slug === s);
      if (!hit || s === slug) throw new Error(`related-reading.json：${slug} 指定的 ${s} 不存在或連到自己`);
      return { title: labels[s] ?? hit.data.title, slug: s };
    });
  }
  return all
    .filter((a) => a.data.subcategory === subcategory && a.data.slug !== slug)
    .sort((a, b) => a.data.order - b.data.order)
    .slice(0, 4)
    .map((a) => ({ title: a.data.title, slug: a.data.slug }));
}
