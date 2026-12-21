// 팀 전용: 저장된 신청 목록을 돌려준다. Authorization: Bearer <ADMIN_PASSWORD> 필요.
import { list, get } from '@vercel/blob';
import { json, isAdmin, KINDS } from '../_lib.js';

async function readAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const rows = [];
  // 한 번에 너무 많이 열지 않도록 20개씩 읽는다
  for (let i = 0; i < blobs.length; i += 20) {
    const chunk = await Promise.all(blobs.slice(i, i + 20).map(async (b) => {
      try {
        const res = await get(b.pathname, { access: 'private' });
        if (!res || !res.stream) return null;
        const text = await new Response(res.stream).text();
        return Object.assign({ id: b.pathname }, JSON.parse(text));
      } catch (e) {
        return null;
      }
    }));
    rows.push(...chunk.filter(Boolean));
  }
  rows.sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  return rows;
}

export async function GET(request) {
  if (!isAdmin(request)) return json({ ok: false, error: 'unauthorized' }, 401);
  const kind = new URL(request.url).searchParams.get('kind');
  if (!KINDS.includes(kind)) return json({ ok: false, error: 'bad_kind' }, 400);
  try {
    const rows = await readAll(kind + '/');
    return json({ ok: true, rows });
  } catch (e) {
    console.error('admin list failed', e && e.message);
    return json({ ok: false, error: 'read_failed' }, 500);
  }
}
