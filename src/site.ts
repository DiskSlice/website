// Every address and fact the site gives out, in one place, edited by hand at
// each release. The app reads `${SITE}/latest.json` once a day
// (apps/diskslice-desktop/src-tauri/src/update.rs: FEED_URL, in the app repository): keep the two in step.

/** The site's address. */
export const SITE = "https://diskslice.com";
export const APP_NAME = "DiskSlice";

/** The `[workspace.package] version` in the app's Cargo.toml. */
export const LATEST_VERSION = "0.1.0";
/** Release date of LATEST_VERSION (yyyy-mm-dd). */
export const LATEST_DATE = "2026-12-14";
export const INSTALLER_NAME = `DiskSlice-setup-${LATEST_VERSION}.exe`;
/**
 * The installer's download address (the exact file the SHA-256 is for).
 * Empty on purpose until the signed installer is published: until it is set,
 * together with INSTALLER_SHA256, the buttons say "Coming soon".
 */
export const DOWNLOAD = "";
/** From scripts\package.ps1 -Release; empty until the first release. */
export const INSTALLER_SHA256 = "";
/** Shown on the download page; filled in with the release. */
export const INSTALLER_SIZE = "";
/** Until the installer is published, the download buttons say "Coming soon". */
export const DOWNLOAD_READY = INSTALLER_SHA256 !== "" && DOWNLOAD !== "";
export const WINGET_ID = "SoftwareHive.DiskSlice";
/** The app's source code (GNU AGPL). */
export const SOURCE = "https://github.com/DiskSlice/diskslice";
/** Shown on the download page once Microsoft has accepted the package into winget. */
export const WINGET_READY = false;

export const COMPANY = {
  name: "SOFTWARE HIVE S.R.L.",
  site: "https://softwarehive.ro",
  address: "Str. Zorilor 23, Sat Voicești, 247745, Județul Vâlcea, Romania",
  register: "J2026020677006",
  euid: "ROONRC.J2026020677006",
  vat: "RO54366095",
  email: "contact@softwarehive.ro",
};
