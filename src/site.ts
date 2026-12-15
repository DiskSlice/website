// Every address and fact the site gives out, in one place, edited by hand at
// each release. The app reads `${SITE}/latest.json` once a day
// (apps/diskslice-desktop/src-tauri/src/update.rs: FEED_URL, in the app repository): keep the two in step.

/** The site's address. */
export const SITE = "https://diskslice.com";
export const APP_NAME = "DiskSlice";

/** The `[workspace.package] version` in the app's Cargo.toml. */
export const LATEST_VERSION = "0.1.0";
/** Release date of LATEST_VERSION (yyyy-mm-dd). */
export const LATEST_DATE = "2026-12-15";
export const INSTALLER_NAME = `DiskSlice-setup-${LATEST_VERSION}.exe`;
/** The app's source code (GNU AGPL), where each release's files are published. */
export const SOURCE = "https://github.com/DiskSlice/diskslice";
/** The GitHub release of LATEST_VERSION: the signed files and their SHA-256. */
export const RELEASE_PAGE = `${SOURCE}/releases/tag/v${LATEST_VERSION}`;
/**
 * The installer's download address (the exact file the SHA-256 is for).
 * While it or INSTALLER_SHA256 is empty, the buttons say "Coming soon".
 */
export const DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${INSTALLER_NAME}`;
/** From scripts\package.ps1 -Release (also in the GitHub release notes). */
export const INSTALLER_SHA256 = "8277a948c8cb4c8e20b4c2bf89fbbaaeee3fac49040da581c899890b8d014997";
/** Shown on the download page. */
export const INSTALLER_SIZE = "9.1 MB";
/** The portable zip of the same release. */
export const PORTABLE_NAME = `DiskSlice-${LATEST_VERSION}-portable-x64.zip`;
export const PORTABLE_DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${PORTABLE_NAME}`;
/** Until the installer is published, the download buttons say "Coming soon". */
export const DOWNLOAD_READY = INSTALLER_SHA256 !== "" && DOWNLOAD !== "";
export const WINGET_ID = "SoftwareHive.DiskSlice";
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
