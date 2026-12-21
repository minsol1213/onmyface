// 체험 신청(tester)과 브랜드 캠페인 신청(brand)을 받아 비공개 저장소에 한 건씩 저장한다.
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { json, str, strList } from './_lib.js';

const INTEREST = ['blush', 'shadow', 'lip', 'base'];
const CATEGORY = ['blush', 'shadow', 'lip', 'base', 'etc'];
const AGE = ['late-teens', 'early-20s', 'late-20s', '30s+'];
const TIER = ['starter', 'standard', 'growth'];
const FACE = ['round', 'oval', 'square', 'long', 'unknown'];
const EYE = ['mono', 'hooded', 'double', 'unknown'];
const TONE = ['warm', 'cool', 'neutral', 'unknown'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function pick(v, allowed) { return allowed.includes(v) ? v : ''; }

function source(s) {
  const out = {};
  if (s && typeof s === 'object') {
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((k) => { if (s[k]) out[k] = str(s[k], 100); });
  }
  return out;
}

export async function POST(request) {
  let body;
  try {
    const text = await request.text();
    if (text.length > 10000) return json({ ok: false, error: 'too_large' }, 413);
    body = JSON.parse(text);
  } catch (e) {
    return json({ ok: false, error: 'bad_json' }, 400);
  }

  // 봇이 채우는 숨은 칸
  if (body.website) return json({ ok: true });

  const now = new Date().toISOString();
  let record;

  if (body.kind === 'tester') {
    const email = str(body.email, 120);
    const name = str(body.name, 20);
    const age = pick(body.age, AGE);
    if (!name || !EMAIL.test(email) || !age) return json({ ok: false, error: 'invalid' }, 400);
    const phone = str(body.phone, 11).replace(/[^0-9]/g, '');
    const f = body.faceType && typeof body.faceType === 'object' ? body.faceType : {};
    record = {
      kind: 'tester', name, email, phone: /^01[0-9]{8,9}$/.test(phone) ? phone : '', age,
      interest: strList(body.interest, INTEREST),
      face: pick(f.face, FACE), eye: pick(f.eye, EYE), tone: pick(f.tone, TONE),
      marketing: body.marketing === true,
      source: source(body.source), submittedAt: now
    };
  } else if (body.kind === 'brand') {
    const brand = str(body.brand, 40);
    const manager = str(body.manager, 20);
    const email = str(body.email, 120);
    const category = strList(body.category, CATEGORY);
    if (!brand || !manager || !EMAIL.test(email) || !category.length) return json({ ok: false, error: 'invalid' }, 400);
    record = {
      kind: 'brand', brand, manager, email, category,
      tier: pick(body.tier, TIER), memo: str(body.memo, 500),
      source: source(body.source), submittedAt: now
    };
  } else {
    return json({ ok: false, error: 'bad_kind' }, 400);
  }

  const id = now.replace(/[-:.TZ]/g, '').slice(0, 14) + '-' + randomUUID().slice(0, 8);
  try {
    await put(`${record.kind}/${id}.json`, JSON.stringify(record), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false
    });
  } catch (e) {
    console.error('signup save failed', e && e.message);
    return json({ ok: false, error: 'save_failed' }, 500);
  }
  return json({ ok: true });
}
