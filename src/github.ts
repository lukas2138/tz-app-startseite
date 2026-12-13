import {
  AUSGESCHLOSSEN, BEKANNT, GITHUB_NUTZER, PRAEFIX, ZUSATZ, bekannteApps, pagesUrl, titelAusName, type App,
} from './apps';

/** Die benötigten Felder aus https://api.github.com/users/{nutzer}/repos */
interface GithubRepo {
  name: string;
  description: string | null;
  homepage: string | null;
  has_pages: boolean;
  fork: boolean;
  archived: boolean;
  private: boolean;
  size: number;
  pushed_at: string | null;
}

const CACHE_SCHLUESSEL = 'tz-startseite-repos-v2';
const CACHE_DAUER_MS = 10 * 60 * 1000; // 10 Minuten – GitHub erlaubt ohne Anmeldung 60 Abfragen/Stunde

interface CacheEintrag {
  zeit: number;
  repos: GithubRepo[];
}

function istGithubRepo(v: unknown): v is GithubRepo {
  if (typeof v !== 'object' || v === null) return false;
  const r = v as Record<string, unknown>;
  return typeof r['name'] === 'string';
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
    // Leere Repositories auslassen. GitHub meldet `size` bei frisch angelegten Repositories
    // oft noch eine Zeit lang als 0 – eine veröffentlichte Seite zählt deshalb immer als Inhalt.
    (r.size > 0 || r.has_pages)
  );
}

function zuApp(r: GithubRepo): App {
  const z = ZUSATZ[r.name] ?? {};
  const homepage = r.homepage?.trim();
  const bekannt = BEKANNT.includes(r.name);
  return {
    repo: r.name,
    titel: z.titel ?? titelAusName(r.name),
    beschreibung: z.beschreibung ?? r.description ?? '',
    // Bekannte Apps sind veröffentlicht, auch wenn GitHub `has_pages` (noch) nicht meldet.
    url: homepage ? homepage : r.has_pages || bekannt ? pagesUrl(r.name) : null,
    aktualisiert: r.pushed_at,
  };
}

/**
 * Lädt alle tz-app-* Repositories von GitHub und ergänzt die bekannten Apps.
 * Bekannte Apps (BEKANNT) werden immer angezeigt – GitHub liefert nur zusätzliche Apps
 * und aktuelle Angaben (Datum, Adresse), kann aber keine bekannte App ausblenden.
 * Sortierung: Apps mit veröffentlichter Seite zuerst, dann alphabetisch.
 */
export async function appsLaden(): Promise<App[]> {
  const repos = await reposLaden();
  const vonGithub = new Map(
    repos
      .filter((r) => istApp(r) || (BEKANNT.includes(r.name) && ZUSATZ[r.name]?.anzeigen !== false))
      .map((r) => [r.name, zuApp(r)] as const),
  );
  for (const app of bekannteApps()) {
    if (!vonGithub.has(app.repo)) vonGithub.set(app.repo, app);
  }
  return [...vonGithub.values()]
    .sort((a, b) => Number(b.url !== null) - Number(a.url !== null) || a.titel.localeCompare(b.titel, 'de'));
}
