// 신청 저장소 공통 함수 (Vercel Blob, 비공개 저장소)
import { timingSafeEqual } from 'node:crypto';

export const KINDS = ['tester', 'brand'];

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

// 문자열 하나를 안전한 길이로 자르고 앞뒤 공백 제거
export function str(v, max = 200) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function strList(v, allowed) {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === 'string' && allowed.includes(x)).slice(0, allowed.length);
}

// 관리자 비밀번호 확인 (ADMIN_PASSWORD 환경 변수)
export function isAdmin(request) {
  const expected = process.env.ADMIN_PASSWORD || '';
  const header = request.headers.get('authorization') || '';
  const given = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
