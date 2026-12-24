// Who is on the street. The guest list is this repo's own issues: anyone who opened one called "walk: witch" and so on.
// Only those exact words and a normal GitHub name are ever used, so nothing else a visitor types can reach the picture.
// To take someone off the street, delete their issue.
export const CAST = ['witch', 'fox', 'bear', 'frog', 'rabbit', 'astronaut'], ROOM = 8;
const repo = process.env.GITHUB_REPOSITORY;
export const api = async (path, method = 'GET', body) => { const r = await fetch(`https://api.github.com/repos/${repo}${path}`, { method, headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json' }, body: body && JSON.stringify(body) }); if (!r.ok) throw new Error(`${method} ${path}: GitHub said ${r.status}`); return r.json(); };
/** Reads one issue: who, and as what. Nothing if it is not a visit. */
export function visit(issue) { const as = /^\s*walk:\s*([a-z]+)\s*$/i.exec(issue.title ?? '')?.[1].toLowerCase(), who = issue.user?.login ?? ''; return !issue.pull_request && issue.user?.type === 'User' && CAST.includes(as) && /^[a-z\d][a-z\d-]{0,38}$/i.test(who) ? { who, as, number: issue.number, open: issue.state === 'open' } : null; }
export const visits = async () => (await api('/issues?state=all&sort=created&direction=desc&per_page=100')).map(visit).filter(Boolean);
/** The newest few people, one place each. The newest also decides the weather. */
export function street(list) { const seen = new Set(); return list.filter((v) => !seen.has(v.who) && seen.add(v.who)).slice(0, ROOM); }
