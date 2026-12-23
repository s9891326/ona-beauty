// 產生分享到 LINE、Facebook 時的預覽圖 public/og.png：node tools/og.mjs
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const ids = ['solid', 'french', 'gradient', 'cateye', 'marble', 'check', 'flower', 'foil'];
const colors = { '--polish': '#B9A3D0', '--polish-dark': '#8A72A8', '--polish-light': '#DDD0EA' };
const tip = (id) => readFileSync(new URL(`../src/art/tips/${id}.svg`, import.meta.url), 'utf8')
  .replace(/var\((--[\w-]+)(?:,[^)]*)?\)/g, (_, k) => colors[k])
  .replace(/<svg[^>]*>/, '<svg width="84" height="154" viewBox="0 0 120 220">');
const sticks = ids.map((id, i) => `<g transform="translate(805 560) rotate(${(i - 3.5) * 15})">
  <rect x="-15" y="-330" width="30" height="330" rx="14" fill="#fff" opacity=".85"/>
  <g transform="translate(-42 ${id === 'cateye' ? -470 : -440})">${tip(id)}</g></g>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#EBE4F2"/>${sticks}
  <circle cx="805" cy="560" r="20" fill="#B08A35"/><circle cx="805" cy="560" r="9" fill="#D9B45B"/>
  <g fill="#2B1B33" font-family="Microsoft JhengHei">
    <text x="70" y="290" font-size="84" font-weight="700">歐娜指藝</text>
    <text x="74" y="350" font-size="36">Ona Beauty</text>
    <text x="74" y="430" font-size="32">新店美甲、光療、霧眉</text>
  </g></svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og.png');
