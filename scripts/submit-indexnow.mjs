/**
 * Bing IndexNow 主动推送脚本（仅在生产上线且用户明确授权后执行）
 * 用法：
 *   node scripts/submit-indexnow.mjs --dry-run
 *   node scripts/submit-indexnow.mjs --urls https://mofaonline.blog/,https://mofaonline.blog/airports/
 */
import fs from 'fs';

const HOST = 'mofaonline.blog';
const KEY = 'c8a4e91f3b724d6ea1095f42d3b87e1c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const urlsIdx = args.indexOf('--urls');

let urlList = [];
if (urlsIdx !== -1 && args[urlsIdx + 1]) {
  urlList = args[urlsIdx + 1].split(',').map((u) => u.trim()).filter(Boolean);
} else if (fs.existsSync('dist/sitemap-0.xml')) {
  const xml = fs.readFileSync('dist/sitemap-0.xml', 'utf-8');
  urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}

const uniqueUrls = [...new Set(urlList)];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: uniqueUrls,
};

if (isDryRun) {
  console.log('[DRY RUN] IndexNow payload ready:', JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const logEntry = {
  timestamp: new Date().toISOString(),
  status: res.status,
  count: uniqueUrls.length,
  urls: uniqueUrls,
};
fs.writeFileSync('indexnow-last-log.json', JSON.stringify(logEntry, null, 2), 'utf-8');
console.log(`IndexNow response HTTP ${res.status} for ${uniqueUrls.length} URLs.`);
