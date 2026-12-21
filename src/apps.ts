// Einstellungen der Startseite und bekannte Apps.

/** GitHub-Konto, dessen Repositories durchsucht werden. */
export const GITHUB_NUTZER = 'lukas2138';
/** Nur Repositories mit diesem Namensanfang gelten als App. */
export const PRAEFIX = 'tz-app-';
/**
 * Diese Repositories werden nie als App angezeigt.
 * tz-app-kern: enthält nur zentrale Daten für andere Apps, nicht zur öffentlichen Nutzung.
 */
export const AUSGESCHLOSSEN: readonly string[] = ['tz-app-startseite', 'tz-app-kern'];

/** Gruppen nach Verwendung, in dieser Reihenfolge auf der Startseite. */
export type Gruppe = 'einsatz' | 'geraetschaften' | 'sicherheit';
export const GRUPPEN: readonly { id: Gruppe; titel: string }[] = [
  { id: 'einsatz', titel: 'Einsatz' },
  { id: 'sicherheit', titel: 'Sicherheit und Gesundheitsschutz' },
  { id: 'geraetschaften', titel: 'Gerätschaften' },
];
/** Überschrift für Apps ohne zugeordnete Gruppe (z. B. neu angelegte Repositories). */
export const OHNE_GRUPPE_TITEL = 'Weitere Apps';

export interface App {
  /** Repository-Name, z. B. „tz-app-schadenkonten“ */
  repo: string;
  titel: string;
  beschreibung: string;
  /** Adresse der laufenden App (GitHub Pages), null wenn (noch) nicht veröffentlicht */
  url: string | null;
  /** ISO-Datum der letzten Änderung, falls bekannt */
  aktualisiert: string | null;
  /** Gruppe nach Verwendung, null = keine Gruppe zugeordnet */
  gruppe: Gruppe | null;
  /** Nur bei externen Apps (keine TZ-App): Anbieter, wird auf der Kachel genannt */
  extern?: string;
}

/**
 * Feste Angaben je Repository. Sie ergänzen bzw. überschreiben die Daten von GitHub
 * und dienen als Rückfall, wenn GitHub nicht erreichbar ist.
 */
export interface Zusatz {
  titel?: string;
  beschreibung?: string;
  /** Gruppe nach Verwendung (Überschrift auf der Startseite) */
  gruppe?: Gruppe;
  /** false = Repository nicht auf der Startseite zeigen */
  anzeigen?: boolean;
}

export const ZUSATZ: Readonly<Record<string, Zusatz>> = {
  'tz-app-schadenkonten': {
    gruppe: 'einsatz',
    titel: 'Schadenkonten',
    beschreibung:
      'Schadenkonten (Lagekarte, A4) mit taktischen Zeichen erstellen – mit PDF-Export, Druck, Link & QR-Code; Übergabe an die Lagekarte. Daten bleiben lokal im Browser.',
  },
  'tz-app-einsatztagebuch': {
    gruppe: 'einsatz',
    titel: 'Einsatztagebuch',
    beschreibung:
      'Einsatztagebuch (ETB) nach Vorlage führen – unveränderliche Einträge, Korrekturen, Anlagen, Übergabe mit Unterschrift, PDF, Link & QR-Code. Daten bleiben lokal im Browser.',
  },
  'tz-app-einsatzauftrag': {
    gruppe: 'einsatz',
    titel: 'Einsatzauftrag',
    beschreibung:
      'Einsatzauftrag (Fb Fü 3) ausfüllen – Live-Vorschau, PDF möglichst auf einer A4-Seite, Link & QR-Code, viele Aufträge aus Excel oder CSV. Daten bleiben lokal im Browser.',
  },
  'tz-app-meldung': {
    gruppe: 'einsatz',
    titel: 'Meldung',
    beschreibung:
      'Allgemeiner Meldevordruck (Fb Fü 1) – Meldungen absenden und empfangen, PDF (A5) teilen, Link & QR-Code, Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-expodoku': {
    gruppe: 'sicherheit',
    titel: 'Expositionsdokumentation',
    beschreibung:
      'Expositionsdokumentation (Ex-Dok) im THW nach Vorlage V1.2 – Einsatzszenarien und Gefahrstoffe mit ZED-ID, betroffene Helfende mit RV-Nr., Dauer und Atemschutz, Nachtrag, PDF (A4 quer), Link & QR-Code, Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-unfallanzeige': {
    gruppe: 'sicherheit',
    titel: 'Unfallanzeige',
    beschreibung:
      'Unfallanzeige nach Formular U 1000 – Originalformular ausgefüllt als PDF, Unterschrift am Gerät, Beiblatt für lange Schilderungen, Nachtrag, Link & QR-Code ohne Personen- und Gesundheitsdaten, Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-gefaehrdungsbeurteilung': {
    gruppe: 'einsatz',
    titel: 'Gefährdungsbeurteilung',
    beschreibung:
      'Gefahren an der Einsatzstelle nach THW-Checkliste (5 A – B – C – D – 5 E) bewerten – gering, mittel, hoch, Gesamtbewertung, Neubewertung, PDF (A4 quer), Link & QR-Code, Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-lagekarte': {
    gruppe: 'einsatz',
    titel: 'Lagekarte',
    beschreibung:
      'Lagekarte führen – Detailkarte mit taktischen Zeichen auf OpenStreetMap oder basemap.de, Schadenkonten, Memos, Kräfteübersicht und Führungsharke auf einer Seite, Wetter, PDF (A3), Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-memo': {
    gruppe: 'einsatz',
    titel: 'Memo',
    beschreibung:
      'Memos nach Vorlage schreiben und weitergeben – fortlaufende Nummer, PDF (A5 quer), Link & QR-Code, Übergabe an die Lagekarte. Daten bleiben lokal im Browser.',
  },
  'tz-app-fuehrungsharke': {
    gruppe: 'einsatz',
    titel: 'Führungsharke',
    beschreibung:
      'Führungsharke mit taktischen Zeichen erstellen – Führungsstellen und Einheiten unterstellen, Funk und Erreichbarkeit, Einheiten aus der Kräfteübersicht übernehmen, PDF (A4), Link & QR-Code; Übergabe an die Lagekarte. Daten bleiben lokal im Browser.',
  },
  'tz-app-kraefteuebersicht': {
    gruppe: 'einsatz',
    titel: 'Kräfteübersicht',
    beschreibung:
      'Kräfteübersicht mit taktischen Zeichen führen – Angefordert, Auf dem Marsch, Einsatzstelle; Stärken und Zeitpunkte, PDF (A4), Link & QR-Code; Übergabe an die Lagekarte. Daten bleiben lokal im Browser.',
  },
  'tz-app-atemschutzueberwachung': {
    gruppe: 'einsatz',
    titel: 'Atemschutzüberwachung',
    beschreibung:
      'Atemschutzüberwachung nach THW-DV 7 (Formblatt Anlage 5) – Trupps mit Laufzeit und Erinnerung überwachen, PDF teilen, Link & QR-Code, Übergabe als Anlage ins Einsatztagebuch. Daten bleiben lokal im Browser.',
  },
  'tz-app-atemschutzprueftermine': {
    gruppe: 'geraetschaften',
    titel: 'Atemschutz-Prüftermine',
    beschreibung:
      'Prüftermine der Atemschutzausstattung überwachen (Regelprüfung, 6-Jahres-Revision, Filter, TÜV) – Übersicht je Einheit, PDF, Excel, Link & QR-Code. Daten lokal im Browser, optional im Ordner auf dem PC.',
  },
  'tz-app-funkgeraete': {
    gruppe: 'geraetschaften',
    titel: 'Funkgeräte',
    beschreibung:
      'Funkgeräte (HRT) und Zubehör überwachen – Zuordnung zu Einheiten, Verlastung, Prüftermine, Programmierung mit Verlauf; PDF, Excel, Link & QR-Code. Daten lokal im Browser, optional im Ordner auf dem PC.',
  },
  'tz-app-dme': {
    gruppe: 'geraetschaften',
    titel: 'DME',
    beschreibung:
      'Digitale Meldeempfänger (DME) überwachen – Verteilung an Gruppen und Helfer, nicht vergebene DME, Zuordnung im THWin, RIC-Programmierung mit Verlauf; PDF, Excel, Link & QR-Code. Daten lokal im Browser, optional im Ordner auf dem PC.',
  },
  'tz-app-abstuetzen': {
    gruppe: 'einsatz',
    titel: 'Abstützungen',
    beschreibung:
      'Abstützungen bei Gebäudeschäden berechnen: Lasten, Nachweise nach EC5 und Praxishandbuch, Montageplan mit Maßen, Winkeln, Bohrungen und Materialliste. Auch offline nutzbar.',
  },
};

/**
 * Externe Apps, die keine TZ-Apps sind, aber mit ihnen zusammen genutzt werden (Issue #16). Sie stehen immer auf der Startseite,
 * als „Externe App“ gekennzeichnet. Für ihr Symbol wird nichts von fremden Adressen geladen.
 */
export const EXTERNE_APPS: readonly App[] = [
  {
    repo: 'erfassungsbogen.app',
    titel: 'Erfassungsbogen',
    beschreibung:
      'Einheiten-Erfassungsbogen für die Stärkemeldung eintreffender Einheiten – ausfüllen, als PDF drucken, Daten im QR-Code. Die PDF lässt sich im Einsatztagebuch und in der Kräfteübersicht einlesen.',
    url: 'https://erfassungsbogen.app/',
    aktualisiert: null,
    gruppe: 'einsatz',
    extern: 'Johannes Rudolph (wattnpapa/erfassungsbogen)',
  },
  {
    repo: 'meldekopf.erfassungsbogen.app',
    titel: 'Meldekopf',
    beschreibung:
      'Eintreffende Einheiten am Meldekopf, im Bereitstellungsraum oder in der kleinen Führungsstelle erfassen, zählen und weitermelden – Bögen des Erfassungsbogens einlesen, Stärke und Sofortbedarf summieren, Lagemonitor. Die Sammel-PDF lässt sich im Einsatztagebuch einlesen.',
    url: 'https://meldekopf.erfassungsbogen.app/',
    aktualisiert: null,
    gruppe: 'einsatz',
    extern: 'Johannes Rudolph (wattnpapa/meldekopf)',
  },
];

/** Apps, die ohne GitHub-Abfrage angezeigt werden (Rückfall). */
export const BEKANNT: readonly string[] = ['tz-app-abstuetzen', 'tz-app-atemschutzprueftermine', 'tz-app-atemschutzueberwachung', 'tz-app-dme', 'tz-app-einsatzauftrag', 'tz-app-einsatztagebuch', 'tz-app-expodoku', 'tz-app-fuehrungsharke', 'tz-app-funkgeraete', 'tz-app-gefaehrdungsbeurteilung', 'tz-app-kraefteuebersicht', 'tz-app-lagekarte', 'tz-app-meldung', 'tz-app-memo', 'tz-app-schadenkonten', 'tz-app-unfallanzeige'];

export const pagesUrl = (repo: string): string => `https://${GITHUB_NUTZER}.github.io/${repo}/`;

/** „tz-app-einsatz-tagebuch“ → „Einsatz Tagebuch“ */
export function titelAusName(repo: string): string {
  const rest = repo.startsWith(PRAEFIX) ? repo.slice(PRAEFIX.length) : repo;
  return rest
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function bekannteApps(): App[] {
  return BEKANNT.map((repo) => {
    const z = ZUSATZ[repo] ?? {};
    return {
      repo,
      titel: z.titel ?? titelAusName(repo),
      beschreibung: z.beschreibung ?? '',
      url: pagesUrl(repo),
      aktualisiert: null,
      gruppe: z.gruppe ?? null,
    };
  });
}
