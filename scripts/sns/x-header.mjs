/**
 * X（旧 Twitter）のヘッダー画像（5:2）を作る。
 *
 * 実行：node scripts/sns/x-header.mjs（リポジトリのルートで）
 * - 作りは scripts/ogp/build.mjs と同じ（sharp は Astro の依存として入っているもの、文字は BIZ UDPゴシック Bold）
 * - 出力は docs/content/brand/（サイトでは配信しない。X にアップロードする）
 * - 比率は 5:2（2026-12 に X の表示が 3:1 から変わった）。2倍の 3000×1200 で書き出す
 * - 左下はプロフィールのアイコンが重なるため、何も置かない（1500×600 で x < 400 かつ y > 420 のあたり）。右上はボタンが重なるので空ける
 */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const NAVY = '#17325B';
const BROWN = '#AB663C'; // マスコットの茶色。装飾にだけ使う（D-026）
const BROWN_TEXT = '#8E4F2A';
const BG = '#FBF8F3';
const FONT_FILE = process.env.OGP_FONT_FILE ?? 'C:/Windows/Fonts/BIZ-UDGothicB.ttc';
const TAGLINE = ['小さな困りごとから、', '開発まで。'];
const SERVICES = 'Webサイト制作・アプリ開発・IT／AI のご相談';
const DOMAIN = 'higuma-lab.jp';
const OUT = 'docs/content/brand/x-header-3000x1200.png';

const text = (value, size, color) =>
  sharp({
    text: {
      text: `<span foreground="${color}" size="${size * S * 1024}" weight="bold">${value}</span>`,
      font: 'BIZ UDPGothic Bold',
      fontfile: FONT_FILE,
      rgba: true,
      dpi: 72,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

mkdirSync('docs/content/brand', { recursive: true });

const S = 2; // 座標は 1500×600 で書き、S 倍で出力する
const W = 1500;
const H = 600;
const LEFT = 140;

const mascot = await sharp('src/assets/mascot/mascot-laptop.png')
  .resize({ height: 370 * S })
  .png()
  .toBuffer({ resolveWithObject: true });
const lines = await Promise.all(TAGLINE.map((line) => text(line, 68, NAVY)));
const services = await text(SERVICES, 30, BROWN_TEXT);
const domain = await text(DOMAIN, 26, NAVY);

const MASCOT_RIGHT = 140;
const MASCOT_TOP = 110;

await sharp({ create: { width: W * S, height: H * S, channels: 4, background: BG } })
  .composite([
    ...lines.map((line, i) => ({ input: line.data, left: LEFT * S, top: (130 + i * 88) * S })),
    {
      input: Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${64 * S}" height="${6 * S}" viewBox="0 0 64 6"><rect width="64" height="6" rx="3" fill="${BROWN}"/></svg>`,
      ),
      left: LEFT * S,
      top: 310 * S,
    },
    { input: services.data, left: LEFT * S, top: 338 * S },
    { input: mascot.data, left: (W - MASCOT_RIGHT) * S - mascot.info.width, top: MASCOT_TOP * S },
    {
      input: domain.data,
      left: (W - MASCOT_RIGHT) * S - domain.info.width,
      top: MASCOT_TOP * S + mascot.info.height + 24 * S,
    },
  ])
  .png({ compressionLevel: 9, palette: true })
  .toFile(OUT);

console.log(OUT);
