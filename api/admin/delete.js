// 팀 전용: 신청 한 건 삭제 (삭제 요청·동의 철회 처리용). Authorization: Bearer <ADMIN_PASSWORD> 필요.
import { del } from '@vercel/blob';
import { json, isAdmin } from '../_lib.js';

const ID = /^(tester|brand)\/[0-9]{14}-[0-9a-f]{8}\.json$/;

export async function POST(request) {
  if (!isAdmin(request)) return json({ ok: false, error: 'unauthorized' }, 401);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  if (!body || typeof body.id !== 'string' || !ID.test(body.id)) return json({ ok: false, error: 'bad_id' }, 400);
  try {
    await del(body.id);
  } catch (e) {
    console.error('admin delete failed', e && e.message);
    return json({ ok: false, error: 'delete_failed' }, 500);
  }
  return json({ ok: true });
}
