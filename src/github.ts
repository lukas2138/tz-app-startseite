import {
  AUSGESCHLOSSEN, GITHUB_NUTZER, PRAEFIX, ZUSATZ, pagesUrl, titelAusName, type App,
} from './apps';

/** Die benötigten Felder aus https://api.github.com/users/{nutzer}/repos */
interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  has_pages: boolean;
  fork: boolean;
  archived: boolean;
  private: boolean;
  size: number;
  pushed_at: string | null;
}

const CACHE_SCHLUESSEL = 'tz-startseite-repos-v1';
const CACHE_DAUER_MS = 10 * 60 * 1000; // 10 Minuten – GitHub erlaubt ohne Anmeldung 60 Abfragen/Stunde

interface CacheEintrag {
  zeit: number;
  repos: GithubRepo[];
}

function istGithubRepo(v: unknown): v is GithubRepo {
  if (typeof v !== 'object' || v === null) return false;
  const r = v as Record<string, unknown>;
  return typeof r['name'] === 'string' && typeof r['html_url'] === 'string';
}

function ausCache(): GithubRepo[] | null {
  try {
    const roh = sessionStorage.getItem(CACHE_SCHLUESSEL);
    if (!roh) return null;
    const c = JSON.parse(roh) as CacheEintrag;
    if (Date.now() - c.zeit > CACHE_DAUER_MS || !Array.isArray(c.repos)) return null;
    return c.repos.filter(istGithubRepo);
  } catch {
    return null;
  }
}

function inCache(repos: GithubRepo[]): void {
  try {
    const c: CacheEintrag = { zeit: Date.now(), repos };
    sessionStorage.setItem(CACHE_SCHLUESSEL, JSON.stringify(c));
  } catch {
    /* Speicher nicht verfügbar – egal */
  }
}

async function reposLaden(): Promise<GithubRepo[]> {
  const gecacht = ausCache();
  if (gecacht) return gecacht;

  const antwort = await fetch(
    `https://api.github.com/users/${GITHUB_NUTZER}/repos?per_page=100&sort=pushed&type=owner`,
    { headers: { Accept: 'application/vnd.github+json' } },
  );
  if (!antwort.ok) throw new Error(`GitHub antwortet mit ${antwort.status}`);
  const daten: unknown = await antwort.json();
  if (!Array.isArray(daten)) throw new Error('Unerwartete Antwort von GitHub');
  const repos = daten.filter(istGithubRepo);
  inCache(repos);
  return repos;
}

function istApp(r: GithubRepo): boolean {
  return (
    r.name.startsWith(PRAEFIX) &&
    !AUSGESCHLOSSEN.includes(r.name) &&
    ZUSATZ[r.name]?.anzeigen !== false &&
    !r.fork &&
    !r.archived &&
    !r.private &&
    r.size > 0 // leere Repositories (noch ohne Inhalt) auslassen
  );
}

function zuApp(r: GithubRepo): App {
  const z = ZUSATZ[r.name] ?? {};
  const homepage = r.homepage?.trim();
  return {
    repo: r.name,
    titel: z.titel ?? titelAusName(r.name),
    beschreibung: z.beschreibung ?? r.description ?? '',
    url: homepage ? homepage : r.has_pages ? pagesUrl(r.name) : null,
    quellcode: r.html_url,
    aktualisiert: r.pushed_at,
  };
}

/** Lädt alle tz-app-* Repositories von GitHub; Apps mit veröffentlichter Seite zuerst, dann alphabetisch. */
export async function appsLaden(): Promise<App[]> {
  const repos = await reposLaden();
  return repos
    .filter(istApp)
    .map(zuApp)
    .sort((a, b) => Number(b.url !== null) - Number(a.url !== null) || a.titel.localeCompare(b.titel, 'de'));
}
