// What each version brought, newest first. The first entry also feeds
// /latest.json, which the app reads once a day to show its "new version" note.
// The site uses `en`. The app's note shows `summary` in the app's language
// (0.2.1 and later; 0.2.0 reads only `en` and `ro`), else in English.
export type Lang = "en" | "ro";
/** The app's other languages: a summary only, for its note. */
export type NoteLang = "de" | "es" | "fr" | "pt-BR";

export interface Release {
  version: string;
  date: string;
  /** One line, shown in the app's notification too. */
  summary: Record<Lang, string> & Partial<Record<NoteLang, string>>;
  items: Record<Lang, string[]>;
}

export const RELEASES: Release[] = [
  {
    version: "0.2.2",
    date: "2026-12-17",
    summary: {
      en: "Pages that need a scan say so and can start one, Compare offers only what can be compared, and project commands run in the project folder.",
      ro: "Paginile care au nevoie de o scanare spun asta și o pot porni, Compară oferă doar ce se poate compara, iar comenzile de proiect rulează în folderul proiectului.",
      de: "Seiten, die einen Scan brauchen, sagen es und können ihn starten, Vergleichen bietet nur an, was sich vergleichen lässt, und Projektbefehle laufen im Projektordner.",
      es: "Las páginas que necesitan un análisis lo dicen y pueden iniciarlo, Comparar ofrece solo lo que se puede comparar y los comandos de proyecto se ejecutan en la carpeta del proyecto.",
      fr: "Les pages qui ont besoin d'une analyse le disent et peuvent la lancer, Comparer ne propose que ce qui peut l'être, et les commandes de projet s'exécutent dans le dossier du projet.",
      "pt-BR": "As páginas que precisam de uma análise dizem isso e podem iniciá-la, Comparar oferece só o que pode ser comparado, e os comandos de projeto rodam na pasta do projeto.",
    },
    items: {
      en: [
        "Run… for cargo clean, npm install, gradlew clean and dotnet clean runs in the project folder, shown before it runs and written to the log",
        "Applications, Duplicates, Hidden Space and Special Cleaners say what they need, scan a drive from the page, show a running scan, retry a failed one and explain data opened from a file",
        "Compare offers only later snapshots of the same drive, or a complete scan of it, with a button to scan when there is nothing newer",
        "A scan stopped before it finished is not saved as a snapshot or compared",
        "Remove waits for the scan to finish; viewing a snapshot asks before it closes the open scan; Live Monitor says up front that it needs Administrator rights",
        "Special Cleaners measure again after a removal; Duplicates selects only the groups it shows and marks the list as out of date after removing or linking",
        "Known errors appear in the app's language",
      ],
      ro: [
        "Rulează… pentru cargo clean, npm install, gradlew clean și dotnet clean pornește în folderul proiectului, arătat înainte și scris în jurnal",
        "Aplicații, Duplicate, Spațiu ascuns și Curățare specială spun de ce au nevoie, scanează o unitate direct din pagină, arată scanarea în curs, reîncearcă una eșuată și explică datele deschise dintr-un fișier",
        "Compară oferă doar instantanee mai noi ale aceleiași unități sau o scanare completă a ei, cu un buton de scanare când nu există nimic mai nou",
        "O scanare oprită înainte de final nu mai e salvată ca instantaneu și nu mai e comparată",
        "Eliminarea așteaptă terminarea scanării; deschiderea unui instantaneu cere confirmare înainte să închidă scanarea curentă; Monitor live spune de la început că are nevoie de drepturi de Administrator",
        "Curățări speciale măsoară din nou după o eliminare; Duplicate selectează doar grupurile afișate și marchează lista ca neactualizată după eliminare sau legare",
        "Erorile cunoscute apar în limba aplicației",
      ],
    },
  },
  {
    version: "0.2.1",
    date: "2026-12-16",
    summary: {
      en: "Disk health reads the drives inside more Intel RST RAID arrays, and a Copy diagnostics button helps report a problem.",
      ro: "Starea discurilor citește unitățile din mai multe matrice RAID Intel RST, iar butonul Copiază diagnosticul ajută la raportarea unei probleme.",
      de: "Die Seite Datenträgerzustand liest die Laufwerke in mehr Intel-RST-RAID-Verbünden, und die Schaltfläche Diagnose kopieren hilft, ein Problem zu melden.",
      es: "La página Estado del disco lee las unidades de más matrices RAID Intel RST, y el botón Copiar diagnóstico ayuda a informar de un problema.",
      fr: "La page Santé des disques lit les disques de davantage de grappes RAID Intel RST, et le bouton Copier le diagnostic aide à signaler un problème.",
      "pt-BR": "A página Integridade do disco lê as unidades de mais arranjos RAID Intel RST, e o botão Copiar diagnóstico ajuda a relatar um problema.",
    },
    items: {
      en: [
        "Drives inside an Intel RST RAID are recognised across makers: by their EUI-64 or NGUID in any form, or by serial and namespace for drives that have neither (such as some SK hynix SSDs)",
        "Copy diagnostics on the Disk health page: what DiskSlice asked and what each drive and controller answered, without serial numbers or file names",
        "The new-version note appears in the app's language",
      ],
      ro: [
        "Unitățile dintr-un RAID Intel RST sunt recunoscute indiferent de producător: după EUI-64 sau NGUID, în orice formă, sau după numărul de serie și namespace la cele care nu le au (cum sunt unele SSD-uri SK hynix)",
        "Copiază diagnosticul, pe pagina Starea discurilor: ce a întrebat DiskSlice și ce a răspuns fiecare unitate și controller, fără numere de serie sau nume de fișiere",
        "Nota despre o versiune nouă apare în limba aplicației",
      ],
    },
  },
  {
    version: "0.2.0",
    date: "2026-12-16",
    summary: {
      en: "Six languages, disk health for every drive, and an optional hourly check that tells you when a drive fills up or needs attention.",
      ro: "Șase limbi, starea fiecărui disc și o verificare opțională, din oră în oră, care îți spune când un disc se umple sau are nevoie de atenție.",
    },
    items: {
      en: [
        "In your language: English, Romanian, German, Spanish, French and Portuguese (Brazil), for the app, the folder rules, the installer and the Explorer menu",
        "Disk health: Windows' verdict and what each drive reports about itself (temperature, wear, spare capacity, data written, errors), read-only, with no invented score",
        "Drives inside an Intel RST RAID are shown one by one, as Administrator",
        "Watch my drives: an optional check every hour and at sign-in, through Task Scheduler, with one Windows notification per situation",
        "Ask an AI: a detailed question about a folder, ready to paste into the assistant you use",
        "Empty folders and zero-byte files, in their own list",
        "WizTree and WinDirStat CSV exports open as read-only trees",
        "Preview, rename and NTFS permissions in the details panel",
        "Keyboard shortcuts (press ?) and the chart as a PNG image",
        "A clearer offer to run as Administrator, and a setting to always start that way",
        "A native build for Windows on ARM (ARM64)",
        "Fixed: saving exports failed in 0.1.0",
      ],
      ro: [
        "În limba ta: engleză, română, germană, spaniolă, franceză și portugheză (Brazilia), pentru aplicație, regulile pentru foldere, instalare și meniul din Explorer",
        "Starea discurilor: verdictul Windows și ce raportează fiecare unitate despre ea (temperatură, uzură, rezervă, date scrise, erori), doar citire, fără un scor inventat",
        "Unitățile dintr-un RAID Intel RST apar una câte una, ca Administrator",
        "Supraveghează unitățile: o verificare opțională la fiecare oră și la conectare, prin Task Scheduler, cu o singură notificare Windows pentru fiecare situație",
        "Întreabă un AI: o întrebare detaliată despre un folder, gata de lipit în asistentul pe care îl folosești",
        "Foldere goale și fișiere de zero octeți, într-o listă separată",
        "Exporturile CSV din WizTree și WinDirStat se deschid ca arbori, doar pentru citire",
        "Previzualizare, redenumire și permisiuni NTFS în panoul de detalii",
        "Scurtături de tastatură (apasă ?) și graficul ca imagine PNG",
        "O ofertă mai clară de a rula ca Administrator și o setare pentru a porni mereu așa",
        "Un build nativ pentru Windows on ARM (ARM64)",
        "Reparat: salvarea exporturilor nu funcționa în 0.1.0",
      ],
    },
  },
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
