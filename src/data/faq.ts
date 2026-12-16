// Questions and answers, grouped by topic: /faq/ shows the groups, the home page the first few.
import { RULE_COUNT } from "./features";

export const FAQ_GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: "The basics",
    items: [
      [
        "Is it free?",
        "Yes. There is no paid version, no trial and no account. Every feature is in the free download, and the app shows no ads. It is open source: the code is on GitHub under the GNU AGPL.",
      ],
      [
        "Does it send my data anywhere?",
        "No. Scans, snapshots, the removal log and your settings stay on your PC. The app's only request of its own is a daily check of this site for a new version, which carries only the app's version number. You can turn it off in Settings. When you scan a network share, DiskSlice reads that share, as any program would.",
      ],
      [
        "Why does it ask for Administrator?",
        "It doesn't have to. DiskSlice starts with standard rights and never elevates on its own. If you choose Restart as Administrator, it can read the NTFS master file table directly, which is much faster and includes folders your account can't open. Shadow-copy sizes, the full NTFS metadata breakdown and the write monitor need it too. Without it, DiskSlice uses a parallel folder walker and says what it could not measure.",
      ],
      ["Does it run on Mac or Linux?", "No. It runs on Windows 10 (version 2004 or later) and Windows 11, 64-bit: x64, and ARM64 for Windows on ARM PCs, each with its own installer."],
      [
        "Which languages does it speak?",
        "English, Romanian, German, Spanish, French and Portuguese (Brazil): the app, the explanations of its folder rules, the installer and the Explorer menu entry. It follows Windows' language, and you can pick another in Settings.",
      ],
    ],
  },
  {
    title: "Removing files",
    items: [
      [
        "Can it free space without deleting anything?",
        "Yes, in two ways. It can compress a folder with Windows' own file compression: the files stay usable by every program and it can be undone at any time. And it can move a big folder to another drive, leaving a link in its place so programs still find it; every file is checked before the swap, and one click moves it back. For OneDrive folders it can also make synced files online-only, as Explorer's Free up space does.",
      ],
      [
        "What does quarantine mean?",
        "When you remove something, DiskSlice moves it by default into a hidden folder on the same drive instead of deleting it. That takes no time, because nothing is copied. From Quarantine & Log you can put it back with one click. After 7 days (you can choose 3 to 30) it is deleted for good. Until then it still takes up space, so you can also empty the quarantine yourself. The Recycle Bin and permanent deletion are there too, if you pick them.",
      ],
      [
        "Can it delete Windows files?",
        "Not directly. Folders the knowledge base marks as Windows components have no delete button. DiskSlice offers the Windows tool meant for them instead, such as Disk Cleanup or Installed apps. Folders no rule knows about get no bulk delete either: their default action is to open them in Explorer, so you can look first.",
      ],
      [
        "Is anything removed without asking me?",
        "No. Every removal starts with a preview that lists the exact paths and how much space they take. Every removal, restore and purge is also written to a log that cannot be edited afterwards.",
      ],
      [
        "Will it download my OneDrive files?",
        "No. Files that are only in the cloud are never opened for reading, so they stay online-only. They show 0 bytes on disk next to their full size and carry an Online-only badge. The duplicate search skips them and tells you how many it skipped.",
      ],
    ],
  },
  {
    title: "The numbers",
    items: [
      [
        "How is it different from Explorer's numbers?",
        "DiskSlice shows two sizes: the file's size and the space it really takes on disk, which can differ for small, compressed or cloud files. A file with several hard links is counted once, and shortcuts like junctions and symbolic links are not followed, so nothing is counted twice. The Hidden Space page then adds what no folder shows: shadow copies, NTFS metadata, system files, recycle bins and reserved storage. Together they come close to the used space Windows reports, and any part left unexplained is labelled as such.",
      ],
      [
        "Where does the knowledge base come from?",
        `It is built into the app and works offline: ${RULE_COUNT} rules for Windows, browsers, developer tools, games, creative and office apps, cloud sync and installers. Each rule says what a folder is, what happens if it is removed, and what to do instead when deleting is not the right way. You can add your own rules as TOML files in the data folder.`,
      ],
    ],
  },
  {
    title: "Updates",
    items: [
      [
        "Does it update itself?",
        "No. Once a day it checks whether a new version exists and shows a short note. You download the new version yourself from this site. The check can be turned off in Settings.",
      ],
      [
        "Why does the update note send me to this website?",
        "Because this is where each version is published: the installer, its SHA-256 checksum and what changed, so you can read before you install.",
      ],
    ],
  },
];

export const FAQ: [string, string][] = FAQ_GROUPS.flatMap((g) => g.items);
