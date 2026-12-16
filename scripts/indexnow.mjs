// Tell Bing, Yandex, Seznam and other IndexNow engines that pages changed, so they recrawl right away.
// ChatGPT search and Copilot draw on Bing's index. Run after a deploy is live:
//   npm run indexnow                      (every URL in the live sitemap)
//   npm run indexnow -- /some-page /other (only these paths)
const HOST = "columbushb.com";
const KEY = "d664a999521e8bf9e722b1bb4d319439"; // must match public/<KEY>.txt
const SITE = `https://${HOST}`;

async function sitemapUrls() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const paths = process.argv.slice(2);
const urlList = paths.length ? paths.map((p) => new URL(p, SITE).href) : await sitemapUrls();
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 400) { console.log(await res.text()); process.exit(1); }
