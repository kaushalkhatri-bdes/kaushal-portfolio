import { profile } from './portfolio.js';

export function createDraftUrl(data) {
  const get = (name) => String(data.get(name)).trim();
  const body = [`Name: ${get('user_name')}`, `Email: ${get('user_email')}`, '', get('message')].join('\r\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(get('subject'))}&body=${encodeURIComponent(body)}`;
}
