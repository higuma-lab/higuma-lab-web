import type { CollectionEntry } from 'astro:content';

export type AppDoc = CollectionEntry<'apps'>['data']['doc'];
export type AppLang = CollectionEntry<'apps'>['data']['lang'];

/**
 * アプリ用ページの URL（D-024）。
 * 日本語：/apps/{app}/{doc}/、英語：/apps/{app}/en/{doc}/
 */
export function appDocPath(app: string, doc: AppDoc, lang: AppLang): string {
  return lang === 'ja' ? `/apps/${app}/${doc}/` : `/apps/${app}/en/${doc}/`;
}

/** アプリ用ページの見出し・フッターの文言 */
export const APP_DOC_LABELS: Record<AppLang, Record<AppDoc | 'updated' | 'backToSite', string>> = {
  ja: {
    privacy: 'プライバシーポリシー',
    support: 'サポート',
    updated: '最終更新日',
    backToSite: 'ひぐま開発室のトップへ',
  },
  en: {
    privacy: 'Privacy Policy',
    support: 'Support',
    updated: 'Last updated',
    backToSite: 'HIGUMA LAB home',
  },
};

export interface AppPolicyLink {
  /** アプリ名（frontmatter の appName） */
  name: string;
  href: string;
}

/**
 * サイトのプライバシーポリシーに並べる、各アプリのプライバシーポリシー（日本語版）の一覧（D-060）。
 * アプリ用ページのデータから作るので、アプリを足すたびにサイトのポリシーの本文を直さなくてよい。並びはアプリ名の順。
 */
export function appPrivacyLinks(entries: Pick<CollectionEntry<'apps'>, 'data'>[]): AppPolicyLink[] {
  return entries
    .filter(({ data }) => data.doc === 'privacy' && data.lang === 'ja')
    .map(({ data }) => ({ name: data.appName, href: appDocPath(data.app, 'privacy', 'ja') }))
    .sort((a, b) => a.name.localeCompare(b.name, 'ja'));
}
