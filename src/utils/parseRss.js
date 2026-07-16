// Lagani XML/HTML parser bez dodatnih paketa — koristi se za čitanje RSS feed-a sa ztmfbih.ba

export function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)));
}

export function stripHtmlTags(html) {
  if (!html) return '';
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
}

function extractTag(block, tag) {
  const regex = new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function resolveImageUrl(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `https://www.ztmfbih.ba${url.startsWith('/') ? '' : '/'}${url}`;
}

export function parseRssFeed(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const rawTitle = extractTag(block, 'title');
    const link = extractTag(block, 'link');
    const rawDescription = extractTag(block, 'description');
    const pubDate = extractTag(block, 'pubDate');
    const imageMatch = rawDescription.match(/<img[^>]+src="([^"]+)"/i);

    items.push({
      title: decodeHtmlEntities(rawTitle),
      link,
      description: stripHtmlTags(rawDescription),
      image: resolveImageUrl(imageMatch ? imageMatch[1] : null),
      pubDate,
    });
  }
  return items;
}

// Vadi procente rezervi krvnih grupa sa naslovne HTML stranice (nije dio RSS feed-a)
export function parseBloodReserves(html) {
  const plainText = stripHtmlTags(html);
  const results = [];
  const regex = /krvna\s*grupa\s*(A\+|A-|AB\+|AB-|B\+|B-|0\+|0-)\s*(\d+)\s*%/gi;
  let match;
  while ((match = regex.exec(plainText)) !== null) {
    results.push({
      type: match[1].toUpperCase(),
      percentage: parseInt(match[2], 10),
    });
  }
  return results;
}
