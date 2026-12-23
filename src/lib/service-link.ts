import data from '../data/service-links.json';
import { serviceCatalog } from '../data/navigation';

export interface ServiceLink { href: string; lead: string; label: string }

const groups = data.groups as Record<string, { service: string; lead: string; label: string }>;
const articles = data.articles as Record<string, string>;

/** 文章正文後的服務頁連結：service-links.json 沒列的文章回 undefined，不顯示 */
export function serviceLink(slug: string, allSlugs: string[]): ServiceLink | undefined {
  const unknown = Object.keys(articles).find((s) => !allSlugs.includes(s));
  if (unknown) throw new Error(`service-links.json：文章 ${unknown} 不存在`);
  const key = articles[slug];
  if (!key) return undefined;
  const g = groups[key];
  if (!g || !serviceCatalog.some((s) => s.slug === g.service)) throw new Error(`service-links.json：${slug} 指定的 ${key} 沒有對應的服務頁`);
  return { href: `/services/${g.service}/`, lead: g.lead, label: g.label };
}
