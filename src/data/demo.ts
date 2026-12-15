// An invented drive for the home page's interactive sunburst and examples:
// no real PC's data. Folder names are the usual Windows ones; where the app's
// knowledge base has a rule for a folder, `rule` is that rule's title and
// `tier` its verdict, exactly as in crates/diskslice-rules/rules/*.toml.

export type Tier = "safe" | "app" | "critical" | "unknown";

export interface DemoNode {
  name: string;
  /** Size in GB; a folder with children is the sum of them. */
  gb?: number;
  tier?: Tier;
  rule?: string;
  children?: DemoNode[];
}

export const TIER_LABEL: Record<Tier, string> = {
  safe: "Rebuildable cache",
  app: "App data",
  critical: "Windows component",
  unknown: "Unknown",
};

export const DEMO_DRIVE: DemoNode = {
  name: "C:",
  children: [
    {
      name: "Users\\you",
      children: [
        { name: "Videos", gb: 52 },
        {
          name: "AppData",
          children: [
            { name: "Docker", gb: 18, tier: "app", rule: "Docker Desktop data disk" },
            { name: "Google\\Chrome", gb: 6.1, children: [{ name: "Cache", gb: 2.4, tier: "safe", rule: "Google Chrome cache" }, { name: "Profile data", gb: 3.7 }] },
            { name: "npm-cache", gb: 4.6, tier: "safe", rule: "npm cache" },
            { name: "NVIDIA\\DXCache", gb: 2.2, tier: "safe", rule: "NVIDIA DirectX shader cache" },
            { name: "Other app data", gb: 15 },
          ],
        },
        { name: "Pictures", gb: 31 },
        { name: "Downloads", gb: 24, tier: "unknown" },
        { name: "Documents", children: [{ name: "archive.pst", gb: 3.8, tier: "app", rule: "Outlook data file (.pst)" }, { name: "Other documents", gb: 11 }] },
      ],
    },
    {
      name: "Games",
      children: [
        {
          name: "Steam",
          children: [
            { name: "steamapps\\common", gb: 86 },
            { name: "steamapps\\shadercache", gb: 3.9, tier: "safe", rule: "Steam shader pre-cache" },
            { name: "Other Steam files", gb: 4 },
          ],
        },
        { name: "Epic Games", gb: 24 },
      ],
    },
    {
      name: "Projects",
      children: [
        { name: "engine", children: [{ name: "target", gb: 14, tier: "safe", rule: "Rust build output (target)" }, { name: "src", gb: 1.2 }] },
        { name: "models", gb: 26, tier: "unknown" },
        { name: "site", children: [{ name: "node_modules", gb: 1.1, tier: "safe", rule: "Node.js dependencies (node_modules)" }, { name: "src", gb: 0.4 }] },
      ],
    },
    { name: "Program Files", gb: 41 },
    {
      name: "Windows",
      children: [
        { name: "WinSxS", gb: 9.6, tier: "critical", rule: "Windows component store (WinSxS)" },
        { name: "System32", gb: 7.1, tier: "critical", rule: "System32" },
        { name: "Installer", gb: 5.2, tier: "critical", rule: "Windows Installer cache" },
        { name: "SoftwareDistribution\\Download", gb: 2.8, tier: "safe", rule: "Windows Update download cache" },
        { name: "Other Windows files", gb: 8.3 },
      ],
    },
    {
      name: "System files",
      children: [
        { name: "pagefile.sys", gb: 16, tier: "critical", rule: "Page file (pagefile.sys)" },
        { name: "hiberfil.sys", gb: 9, tier: "critical", rule: "Hibernation file (hiberfil.sys)" },
      ],
    },
    { name: "$Recycle.Bin", gb: 5.8, tier: "app", rule: "Recycle Bin" },
  ],
};

/** Sizes of folders filled in from their children. */
export function total(n: DemoNode): number {
  if (n.children) n.gb = n.children.reduce((s, c) => s + total(c), 0);
  return n.gb ?? 0;
}
total(DEMO_DRIVE);

export function fmtGB(gb: number): string {
  return gb >= 10 ? `${Math.round(gb)} GB` : `${gb.toFixed(1)} GB`;
}

/** The drive's capacity in the examples. */
export const DEMO_CAPACITY_GB = 512;
