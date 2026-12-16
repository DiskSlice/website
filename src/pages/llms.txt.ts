// /llms.txt (llmstxt.org): what DiskSlice is and where to read more, for AI
// agents. Each page also exists as Markdown (scripts/markdown.mjs writes them
// after the build, with llms-full.txt, which joins them all).
import {
  APP_NAME, SITE, SOURCE, ISSUES, LATEST_VERSION, LATEST_DATE, RELEASE_PAGE, DOWNLOAD, PORTABLE_DOWNLOAD,
  ARM64_DOWNLOAD, ARM64_PORTABLE_DOWNLOAD, ARM64_READY, COMPANY, WINGET_ID, WINGET_READY,
} from "../site";
import { RULE_COUNT } from "../data/features";

const md = (path: string) => `${SITE}${path}index.md`;

export function GET() {
  const lines = [
    `# ${APP_NAME}`,
    "",
    `> ${APP_NAME} is a free, open-source (GNU AGPL) disk space analyzer for Windows 10 and 11. It shows where the space on a drive went, explains what each folder is and what removing it costs, and removes only what the user chooses, into a quarantine by default. It works offline: no account, no ads, no uploads.`,
    "",
    `- Latest version: ${LATEST_VERSION}, released ${LATEST_DATE}, for Windows 10 and 11 on x64${ARM64_READY ? " and ARM64" : ""}.`,
    `- Price: free. No paid version, no trial, no ads.`,
    `- Source code: ${SOURCE} (GNU Affero General Public License, version 3 or later).`,
    `- Publisher: ${COMPANY.name}, Romania (${COMPANY.site}), ${COMPANY.email}.`,
    `- Main features: a scan of any drive (with a fast NTFS master file table reader when run as administrator), sunburst and treemap charts, a "Can I delete this?" knowledge base of ${RULE_COUNT} rules, quarantine with restore and a removal log, hidden space (shadow copies, NTFS metadata, system files, reserved storage), a timeline of scans with what changed between them, duplicates, cleaners for developer and app caches, disk health (SMART and NVMe, also for drives in Intel RAID), alerts, exports and a command line.`,
    `- The app speaks English, Romanian, German, Spanish, French and Portuguese (Brazil).`,
    "",
    "## Pages",
    "",
    `- [Home](${md("/")}): what ${APP_NAME} does, with an example drive and the "Can I delete this?" explanations`,
    `- [Features](${md("/features/")}): everything it does, grouped as in the app`,
    `- [Download](${md("/download/")}): installers, portable zips, SHA-256 and system requirements`,
    `- [FAQ](${md("/faq/")}): price, safety, administrator rights, languages, privacy`,
    `- [Privacy](${md("/privacy/")}): what the app and the site keep (nothing, in practice)`,
    `- [Terms of use](${md("/terms/")})`,
    `- [Legal notice](${md("/legal/")}): the company's details and how to reach it`,
    "",
    "## Download",
    "",
    `- [Installer for Windows x64](${DOWNLOAD})`,
    `- [Portable zip for Windows x64](${PORTABLE_DOWNLOAD})`,
    ...(ARM64_READY
      ? [`- [Installer for Windows on ARM64](${ARM64_DOWNLOAD})`, `- [Portable zip for Windows on ARM64](${ARM64_PORTABLE_DOWNLOAD})`]
      : []),
    `- [Release ${LATEST_VERSION} on GitHub](${RELEASE_PAGE}): the signed files and their SHA-256`,
    ...(WINGET_READY ? [`- winget: \`winget install ${WINGET_ID}\``] : []),
    "",
    "## Optional",
    "",
    `- [Everything on this site, as one Markdown file](${SITE}/llms-full.txt)`,
    `- [Bug reports and ideas](${ISSUES})`,
    `- [Latest version, as JSON](${SITE}/latest.json): what the app checks once a day`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
