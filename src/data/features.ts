// Everything the app does, grouped like its sidebar (Analyze, Clean up,
// Safety). Written from the app's README and ARCHITECTURE.md:
// add a feature here only when the app has it.

export interface Feature {
  icon: string;
  title: string;
  /** Short sentences, one per line on the page. */
  points: string[];
}

export interface FeatureGroup {
  id: string;
  title: string;
  lead: string;
  items: Feature[];
}

/** Rules per file in crates/diskslice-rules/rules/ (198 in all). */
export const RULE_AREAS: [string, number][] = [
  ["Developer tools", 49],
  ["Windows", 46],
  ["Browsers", 28],
  ["Games and graphics drivers", 23],
  ["Creative apps", 15],
  ["Office and mail", 15],
  ["Cloud sync", 11],
  ["Installers", 11],
];
export const RULE_COUNT = RULE_AREAS.reduce((n, [, c]) => n + c, 0);

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "analyze",
    title: "Analyze",
    lead: "See where the space went, who uses it and how it changes.",
    items: [
      {
        icon: "bolt",
        title: "Fast scanning",
        points: [
          "As Administrator on an NTFS drive, DiskSlice reads the master file table directly.",
          "Without admin rights it uses a parallel folder walker. The result says which method ran.",
          "Any local drive (NTFS, ReFS, exFAT, FAT32), any folder, and network shares.",
          "Long paths work everywhere. You can browse the folders while the scan is still running.",
          "Several drives and folders at once, in one tree. A folder inside another selected one is counted once.",
        ],
      },
      {
        icon: "sunburst",
        title: "Charts that stay in sync",
        points: [
          "Sunburst, treemap and flame graph next to a folder table.",
          "Hover or select in one, and the others follow. Click to drill down.",
          "Views for the largest files, categories, extensions, file age and owners.",
        ],
      },
      {
        icon: "search",
        title: "Search",
        points: [
          "Wildcards like *.log, /regular expressions/, !exclusions and \"exact phrases\".",
          "Filters, and searches you can save.",
          "pathlen:>260 finds paths too long for older programs (or 400, OneDrive's limit); the length is shown in results and exports.",
        ],
      },
      {
        icon: "folder",
        title: "Details for every item",
        points: [
          "Size and size on disk, slack, compression ratio, dates, attributes and owner.",
          "Link targets and hard links. Cloud files that are online-only carry a badge.",
          "A preview of the file, rename in place, and who can access a folder (its NTFS permissions).",
          "Ask an AI: a ready-made, detailed question about a folder to paste into the assistant you use. Your user name is hidden, and DiskSlice sends nothing itself.",
        ],
      },
      {
        icon: "apps",
        title: "Applications",
        points: [
          "Disk footprint per installed app, across every folder it writes to.",
          "Likely leftovers of apps that are no longer installed.",
        ],
      },
      {
        icon: "timeline",
        title: "Timeline and diff",
        points: [
          "Small snapshots that keep only file information, never file contents.",
          "What changed between two snapshots, growth per drive and a forecast of when it fills up.",
          "Scheduled snapshots through Task Scheduler, with a Windows notification when free space runs low or a drive grows fast.",
          "A scheduled snapshot can also write a report (HTML, PDF, Excel, CSV or JSON) to a folder you choose, keeping only its newest ones.",
          ".dslice snapshot files can be opened on another PC.",
          "CSV exports from WizTree and WinDirStat open as browsable, read-only trees.",
        ],
      },
      {
        icon: "copy",
        title: "Duplicates",
        points: [
          "Found by size, then a 16 KB hash of the start and end, then a full SHA-256.",
          "Files that are already hard links of each other are left out.",
          "Extra copies can be quarantined or replaced with NTFS hard links, checked again before the swap.",
          "Empty folders and zero-byte files, listed on their own.",
        ],
      },
    ],
  },
  {
    id: "clean",
    title: "Clean up",
    lead: "Storage that general tools miss, and space no folder shows.",
    items: [
      {
        icon: "code",
        title: "Developer",
        points: [
          "Build folders per project and package caches.",
          "WSL and Docker virtual disks (.vhdx), with guided compaction. Each command is shown in full before it runs.",
          "Docker usage and local AI model folders.",
        ],
      },
      {
        icon: "gamepad",
        title: "Gamer",
        points: [
          "Graphics driver shader caches, with a note that games stutter for a while after clearing them.",
          "Steam games recognised offline, plus Epic, GOG and Xbox folders, leftovers and mods.",
        ],
      },
      {
        icon: "brush",
        title: "Creator and office",
        points: [
          "Adobe, DaVinci Resolve and Lightroom caches.",
          "Outlook archives and other mail files.",
          "Browser profiles split into cache, which the browser rebuilds, and private data, which it cannot.",
        ],
      },
      {
        icon: "hidden",
        title: "Hidden space",
        points: [
          "Scanned files, shadow copies, NTFS metadata, system files, recycle bins and reserved storage, side by side.",
          "Together they add up to about the used space Windows reports. Anything left unexplained is labelled.",
        ],
      },
      {
        icon: "sliders",
        title: "Save space without deleting",
        points: [
          "Compress a folder, such as a game or an app, with Windows' own file compression. Files stay where they are and every program can still read them.",
          "The space saved is measured afterwards, not estimated, and it can be undone at any time.",
          "For OneDrive and other cloud folders, make synced files online-only, as Explorer's Free up space does. Nothing is deleted or downloaded.",
        ],
      },
      {
        icon: "drive",
        title: "Move to another drive",
        points: [
          "Move a big folder to another drive and leave a link in its place, so programs still find it.",
          "Every file is copied and checked with SHA-256 before anything changes; the original stays in quarantine.",
          "One click moves it back. Windows, Program Files and cloud folders are never moved.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "Safety",
    lead: "Know what something is before you remove it, and be able to take it back.",
    items: [
      {
        icon: "question",
        title: "Can I delete this?",
        points: [
          `${RULE_COUNT} built-in rules, offline, each with an explanation and a safe action.`,
          "Every item gets a risk tier: rebuildable cache, app data, Windows component or unknown.",
          "Windows components cannot be deleted directly; DiskSlice offers the Windows tool for them instead.",
          "Your own rules, as TOML files in the data folder, replace or extend the built-in ones.",
        ],
      },
      {
        icon: "undo",
        title: "Quarantine and one-click restore",
        points: [
          "Every removal opens a preview with the exact paths and sizes first.",
          "Quarantine is the default: items move to a hidden folder on the same drive, which takes no time.",
          "Restore puts them back with one click. They are purged after 7 days, or 3 to 30 as you choose.",
          "The Recycle Bin and permanent deletion are there when you pick them.",
        ],
      },
      {
        icon: "journal",
        title: "Append-only log",
        points: [
          "Every removal, restore, purge, compaction and hard-link swap is written down before it starts and when it ends.",
          "Rows cannot be edited or deleted afterwards, so an interrupted operation stays visible.",
        ],
      },
      {
        icon: "pulse",
        title: "Live monitor",
        points: [
          "Optional live updates of the map while files change.",
          "Which processes are writing to disk, how much and where. This part needs Administrator.",
        ],
      },
      {
        icon: "shield",
        title: "Disk health",
        points: [
          "Windows' own verdict for each disk, and what the drive reports about itself: temperature, wear, spare capacity, data written and error counts, each explained.",
          "Read-only: no tests are run and nothing is changed. There is no invented score.",
          "Drives inside an Intel RST RAID are shown one by one (as Administrator), never mixed up with the RAID volume.",
        ],
      },
      {
        icon: "bell",
        title: "Watch my drives",
        points: [
          "Optional: every hour and at sign-in, a quick check of free space, the fill-up forecast and disk health, without scanning.",
          "It runs through Windows Task Scheduler, so no program stays open in the background.",
          "Each situation is reported once, as a Windows notification that opens DiskSlice at that drive.",
        ],
      },
      {
        icon: "cloud",
        title: "Cloud files stay in the cloud",
        points: [
          "Online-only OneDrive and other cloud files are never opened for reading, so nothing gets downloaded.",
          "Junctions and symbolic links are never followed, during scans or removal.",
        ],
      },
    ],
  },
];

/** The commands of diskslice-cli.exe, installed next to DiskSlice.exe. */
export const CLI_COMMANDS: [string, string][] = [
  ["info, volumes", "Version, rights and data folder; drives with their capacity"],
  ["scan <targets…>", "A summary of one or more drives or folders; exits with code 1 when a threshold such as --min-free is crossed"],
  ["export <target> --format html|xlsx|pdf|csv|json --out FILE", "Scan and write a report"],
  ["snapshot <target>", "Store a snapshot and check the alert thresholds"],
  ["snapshots list|delete|export|import", "Manage stored snapshots and .dslice files"],
  ["diff <old> <new>", "Compare two snapshots, or a snapshot with a fresh scan"],
  ["duplicates <target>", "Byte-identical files"],
  ["hidden <drive>", "Hidden-space reconciliation"],
  ["dev-scan [target]", "Developer caches, build folders, virtual disks, AI models"],
  ["search <target> \"<query>\"", "*.log, /regex/, !node_modules, \"phrase\", pathlen:>260"],
  ["apps [drive]", "Footprint per installed app and likely leftovers"],
  ["watch <target>", "Print changes as they happen"],
  ["remove <paths> --method quarantine|recycle|permanent --yes", "Guarded removal; --dry-run prints the preview"],
  ["compress <path> --yes, uncompress <path> --yes", "Windows' file compression in place, and its undo"],
  ["free-up <path> --yes, keep-local <path> --yes", "Make cloud files online-only, or clear that mark"],
  ["move <folder> --to <folder> --yes, move-back <link> --yes", "Move a folder to another drive behind a link, and back"],
  ["quarantine list|restore|purge", "Undo or finish removals"],
  ["journal", "The removal log"],
  ["schedule add|list|remove", "Snapshots through Task Scheduler"],
  ["elevate -- <args>", "Run again as Administrator, through the usual Windows prompt"],
];

export const EXPORTS: [string, string][] = [
  ["CSV", "For spreadsheets and scripts"],
  ["JSON", "For tools of your own"],
  ["HTML", "A self-contained, interactive report in one file"],
  ["Excel", "An .xlsx workbook"],
  ["PDF", "To print or attach"],
  [".dslice", "A snapshot another PC can open, read-only"],
];
