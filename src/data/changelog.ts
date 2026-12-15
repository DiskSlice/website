// What each version brought, newest first. The first entry also feeds
// /latest.json, which the app reads once a day to show its "new version" note.
// The `ro` texts are for the app's note in Romanian; the site uses `en`.
export type Lang = "en" | "ro";

export interface Release {
  version: string;
  date: string;
  /** One line, shown in the app's notification too. */
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: Release[] = [
  {
    version: "0.1.0",
    date: "2026-12-15",
    summary: {
      en: "The first version: see where your disk space went, what each folder is, and remove what you don't need with an undo.",
      ro: "Prima versiune: vezi unde s-a dus spațiul de pe disc, ce este fiecare folder, și elimină ce nu-ți trebuie, cu posibilitatea de a anula.",
    },
    items: {
      en: [
        "Scans drives and folders: the NTFS master file table as Administrator, a parallel walker without admin rights",
        "Sunburst, treemap and flame graph in sync with the folder table, plus largest files, categories, extensions, file age, owners and search",
        "Can I delete this? 198 offline rules sort folders into rebuildable cache, app data, Windows component or unknown, each with an explanation",
        "Removal starts with a preview. Quarantine is the default, with one-click restore and an append-only log",
        "Hidden space: shadow copies, NTFS metadata, system files, recycle bins and reserved storage next to your files",
        "Snapshots, differences between them, growth trends and a fill-up forecast",
        "Duplicates confirmed with SHA-256; extra copies can be quarantined or turned into hard links",
        "Developer, gamer and creator views, with guided WSL and Docker disk compaction",
        "Exports to CSV, JSON, HTML, Excel and PDF, a full command line and a portable mode",
        "Save space without deleting: Windows' file compression in place, and OneDrive's Free up space",
        "Move a folder to another drive behind a link, checked with SHA-256, with a way back",
        "Several drives in one tree, long-path search and scheduled reports",
      ],
      ro: [
        "Scanează unități și foldere: tabela principală de fișiere NTFS ca Administrator, o parcurgere paralelă fără drepturi de administrator",
        "Sunburst, treemap și flame graph sincronizate cu tabelul de foldere, plus cele mai mari fișiere, categorii, extensii, vechime, proprietari și căutare",
        "Pot șterge asta? 198 de reguli offline împart folderele în cache sigur, date de aplicație, componentă Windows sau necunoscut, fiecare cu o explicație",
        "Eliminarea începe cu o previzualizare. Carantina este implicită, cu restaurare dintr-un clic și un jurnal în care nu se poate rescrie",
        "Spațiul ascuns: copii shadow, metadate NTFS, fișiere de sistem, coșuri de reciclare și spațiu rezervat, alături de fișierele tale",
        "Instantanee, diferențele dintre ele, tendința de creștere și o estimare a datei la care se umple discul",
        "Duplicate confirmate cu SHA-256; copiile în plus pot fi mutate în carantină sau transformate în hard link-uri",
        "Vederi pentru programatori, jucători și creatori, cu compactarea ghidată a discurilor WSL și Docker",
        "Export în CSV, JSON, HTML, Excel și PDF, o linie de comandă completă și un mod portabil",
        "Spațiu câștigat fără ștergere: compresia de fișiere a Windows și Free up space pentru OneDrive",
        "Mutarea unui folder pe alt disc în spatele unui link, verificată cu SHA-256, cu drum înapoi",
        "Mai multe discuri într-un singur arbore, căutarea căilor lungi și rapoarte programate",
      ],
    },
  },
];
