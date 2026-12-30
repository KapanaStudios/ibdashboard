/**
 * Cloudflare Pages Function — Allowlisted IB Docs PDF proxy.
 *
 * Strictly proxies PDF bytes from https://ibdocs.re/p/*.pdf (or resolves
 * a https://ibdocs.re/documents/* page to its underlying /p/*.pdf URL)
 * so client-side PDF.js on ibdashboard.pages.dev can render question papers
 * and markschemes inside the scroll-to-reveal split viewer without CORS errors.
 */

const ALLOWED_HOST = 'ibdocs.re';

function isAllowedPdfUrl(urlObj) {
  return (
    urlObj.protocol === 'https:' &&
    urlObj.hostname === ALLOWED_HOST &&
    urlObj.pathname.startsWith('/p/') &&
    urlObj.pathname.toLowerCase().endsWith('.pdf')
  );
}

function isAllowedDocUrl(urlObj) {
  return (
    urlObj.protocol === 'https:' &&
    urlObj.hostname === ALLOWED_HOST &&
    urlObj.pathname.startsWith('/documents/')
  );
}

async function resolveDocumentToPdfUrl(docUrl) {
  const res = await fetch(docUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; IBTeachingHub/1.0)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    redirect: 'follow',
  });
  if (!res.ok) return null;
  const html = await res.text();
  // Match either absolute https://ibdocs.re/p/...pdf or relative /p/...pdf
  const absMatch = html.match(/https:\/\/ibdocs\.re(\/p\/[^"'\\\s<>]+\.pdf)/i);
  if (absMatch) return `https://ibdocs.re${absMatch[1]}`;
  const relMatch = html.match(/["'](\/p\/[^"'\\\s<>]+\.pdf)["']/i);
  if (relMatch) return `https://ibdocs.re${relMatch[1]}`;
  return null;
}

export async function onRequestGet(context) {
  const reqUrl = new URL(context.request.url);
  const rawTarget = (reqUrl.searchParams.get('url') || '').trim();
  if (!rawTarget) {
    return new Response(JSON.stringify({ error: 'Missing url parameter' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  let parsed;
  try {
    parsed = new URL(rawTarget.split('#')[0]);
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid URL' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  let targetPdfUrl = null;
  if (isAllowedPdfUrl(parsed)) {
    targetPdfUrl = parsed.toString();
  } else if (isAllowedDocUrl(parsed)) {
    targetPdfUrl = await resolveDocumentToPdfUrl(parsed.toString());
    if (!targetPdfUrl) {
      return new Response(JSON.stringify({ error: 'Could not resolve PDF from document page' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
  } else {
    return new Response(JSON.stringify({ error: 'URL host or path is not allowlisted' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  try {
    const upstreamHeaders = {
      'User-Agent': 'Mozilla/5.0 (compatible; IBTeachingHub/1.0)',
      'Accept': 'application/pdf,*/*',
      'Referer': 'https://ibdocs.re/',
    };
    const range = context.request.headers.get('Range');
    if (range) upstreamHeaders['Range'] = range;

    const upstream = await fetch(targetPdfUrl, {
      headers: upstreamHeaders,
      redirect: 'follow',
    });

    if (!upstream.ok && upstream.status !== 206) {
      return new Response(JSON.stringify({ error: `Upstream returned ${upstream.status}` }), {
        status: upstream.status === 404 ? 404 : 502,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const outHeaders = new Headers();
    outHeaders.set('Content-Type', upstream.headers.get('Content-Type') || 'application/pdf');
    const contentLength = upstream.headers.get('Content-Length');
    if (contentLength) outHeaders.set('Content-Length', contentLength);
    const contentRange = upstream.headers.get('Content-Range');
    if (contentRange) outHeaders.set('Content-Range', contentRange);
    const acceptRanges = upstream.headers.get('Accept-Ranges');
    if (acceptRanges) outHeaders.set('Accept-Ranges', acceptRanges);
    outHeaders.set('Cache-Control', 'public, max-age=3600');
    outHeaders.set('X-Content-Type-Options', 'nosniff');

    return new Response(upstream.body, {
      status: upstream.status,
      headers: outHeaders,
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: `Proxy fetch failed: ${err.message || err}` }), {
      status: 502,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
