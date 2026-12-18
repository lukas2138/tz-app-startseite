import './style.css';
import './thema';
import { EXTERNE_APPS, GRUPPEN, OHNE_GRUPPE_TITEL, bekannteApps, type App } from './apps';
import { appsLaden } from './github';

function $<T extends Element = HTMLElement>(sel: string): T {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error('Element fehlt: ' + sel);
  return el;
}

/** Element mit Klasse und Text erzeugen */
function el<K extends keyof HTMLElementTagNameMap>(
  tag: K, klasse?: string, text?: string,
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (text !== undefined) e.textContent = text;
  return e;
}

const datumFormat = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

/** Symbol der App: icons/icon.svg der veröffentlichten App, sonst Kürzel im Kreis. */
function symbol(app: App): HTMLElement {
  const rahmen = el('div', 'app-symbol');
  const kuerzel = el('span', 'kreis', app.titel.charAt(0).toUpperCase());
  if (app.url && !app.extern) {
    const img = el('img');
    img.alt = '';
    img.loading = 'lazy';
    img.src = new URL('icons/icon.svg', app.url).href;
    img.addEventListener('error', () => img.replaceWith(kuerzel), { once: true });
    rahmen.append(img);
  } else {
    rahmen.append(kuerzel);
  }
  return rahmen;
}

function link(href: string, klasse: string, text: string): HTMLAnchorElement {
  const a = el('a', klasse, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function appKarte(app: App): HTMLElement {
  const karte = el('article', 'karte app');

  const kopf = el('div', 'app-kopf');
  const titel = el('div', 'app-titel');
  titel.append(el('h2', undefined, app.titel), el('small', undefined, app.repo));
  kopf.append(symbol(app), titel);
  if (app.extern) {
    karte.classList.add('extern');
    kopf.append(el('span', 'marke', 'extern'));
  }

  const text = el('p', 'app-text', app.beschreibung || 'Noch keine Beschreibung hinterlegt.');
  if (!app.beschreibung) text.classList.add('leer');
  const anbieter = app.extern ? el('p', 'app-datum', `Keine TZ-App. Anbieter: ${app.extern}. Dort gelten dessen Datenschutzhinweise.`) : null;

  const fuss = el('div', 'aktionen');
  if (app.url) {
    fuss.append(link(app.url, 'knopf primaer', 'App öffnen'));
  } else {
    fuss.append(el('span', 'marke', 'noch nicht veröffentlicht'));
  }

  karte.append(kopf, text, fuss);
  if (anbieter) karte.append(anbieter);

  if (app.aktualisiert) {
    const d = new Date(app.aktualisiert);
    if (!Number.isNaN(d.getTime())) {
      karte.append(el('p', 'app-datum', 'Zuletzt geändert: ' + datumFormat.format(d)));
    }
  }
  return karte;
}

/** Eine Gruppe mit Überschrift und Kachelraster */
function gruppeAbschnitt(titel: string, apps: App[]): HTMLElement {
  const abschnitt = el('section', 'gruppe');
  const raster = el('div', 'app-raster');
  raster.append(...apps.map(appKarte));
  abschnitt.append(el('h2', 'gruppe-titel', titel), raster);
  return abschnitt;
}

/** Apps nach Verwendung gruppiert anzeigen (Reihenfolge laut GRUPPEN), innerhalb der Gruppe alphabetisch. */
function zeigen(apps: App[]): void {
  const ziel = $('#apps');
  const sortiert = [...apps, ...EXTERNE_APPS].sort((a, b) => a.titel.localeCompare(b.titel, 'de'));
  const abschnitte: HTMLElement[] = [];
  for (const g of GRUPPEN) {
    const inGruppe = sortiert.filter((a) => a.gruppe === g.id);
    if (inGruppe.length > 0) abschnitte.push(gruppeAbschnitt(g.titel, inGruppe));
  }
  const ohne = sortiert.filter((a) => a.gruppe === null);
  if (ohne.length > 0) abschnitte.push(gruppeAbschnitt(OHNE_GRUPPE_TITEL, ohne));
  ziel.replaceChildren(...abschnitte);
  if (apps.length === 0) {
    ziel.append(el('p', 'leer', 'Keine Apps gefunden.'));
  }
}

function hinweis(text: string | null): void {
  const h = $('#hinweis');
  h.textContent = text ?? '';
  h.hidden = text === null;
}

async function start(): Promise<void> {
  // Sofort die bekannten Apps zeigen, dann durch die aktuelle Liste von GitHub ersetzen.
  zeigen(bekannteApps());
  try {
    zeigen(await appsLaden());
    hinweis(null);
  } catch (fehler) {
    console.warn('Repositories konnten nicht geladen werden:', fehler);
    hinweis('Die aktuelle Liste konnte nicht von GitHub geladen werden – angezeigt werden die bekannten Apps.');
  }
}

void start();
