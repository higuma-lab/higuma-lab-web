import { describe, expect, it } from 'vitest';
import { appDocPath, appPrivacyLinks } from '../../src/lib/apps';

describe('appDocPath', () => {
  it('日本語は /apps/{app}/{doc}/', () => {
    expect(appDocPath('noteflip', 'privacy', 'ja')).toBe('/apps/noteflip/privacy/');
  });

  it('英語は /apps/{app}/en/{doc}/', () => {
    expect(appDocPath('noteflip', 'support', 'en')).toBe('/apps/noteflip/en/support/');
  });
});

describe('appPrivacyLinks', () => {
  const entry = (app: string, appName: string, doc: 'privacy' | 'support', lang: 'ja' | 'en') => ({
    data: { app, appName, doc, lang, title: '', description: '' },
  });

  it('日本語のプライバシーポリシーだけを、アプリ名の順に並べる', () => {
    expect(
      appPrivacyLinks([
        entry('noteflip', 'NoteFlip', 'privacy', 'ja'),
        entry('noteflip', 'NoteFlip', 'privacy', 'en'),
        entry('noteflip', 'NoteFlip', 'support', 'ja'),
        entry('chordswap', 'ChordSwap', 'privacy', 'ja'),
        entry('chordswap', 'ChordSwap', 'support', 'en'),
      ]),
    ).toEqual([
      { name: 'ChordSwap', href: '/apps/chordswap/privacy/' },
      { name: 'NoteFlip', href: '/apps/noteflip/privacy/' },
    ]);
  });

  it('アプリがなければ空', () => {
    expect(appPrivacyLinks([])).toEqual([]);
  });
});
