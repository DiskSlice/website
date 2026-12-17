// Every address and fact the site gives out, in one place, edited by hand at
// each release. The app reads `${SITE}/latest.json` once a day
// (apps/diskslice-desktop/src-tauri/src/update.rs: FEED_URL, in the app repository): keep the two in step.

/** The site's address. */
export const SITE = "https://diskslice.com";
export const APP_NAME = "DiskSlice";

/** The `[workspace.package] version` in the app's Cargo.toml. */
export const LATEST_VERSION = "0.2.2";
/** Release date of LATEST_VERSION (yyyy-mm-dd). */
export const LATEST_DATE = "2026-12-17";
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
/**
 * Where the download buttons lead: the DiskSlice page on dappcdn.com, which
 * offers the same installer. The GitHub file (DOWNLOAD) stays one click away,
 * as the small "direct download" link beside the main buttons.
 */
export const MIRROR_DOWNLOAD = "https://dappcdn.com/download/utilities/diskslice";
/** From scripts\package.ps1 -Release (also in the GitHub release notes). */
export const INSTALLER_SHA256 = "8c0cad4724e13dddd06a01afe8675b5f2ef925a493902c35f63ed0d6270ade12";
/** Shown on the download page. */
export const INSTALLER_SIZE = "9.1 MB";
/** The portable zip of the same release. */
export const PORTABLE_NAME = `DiskSlice-${LATEST_VERSION}-portable-x64.zip`;
export const PORTABLE_DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${PORTABLE_NAME}`;
/** The same release for Windows on ARM (ARM64); empty SHA-256 hides it. */
export const ARM64_INSTALLER_NAME = `DiskSlice-setup-${LATEST_VERSION}-arm64.exe`;
export const ARM64_DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${ARM64_INSTALLER_NAME}`;
export const ARM64_SHA256 = "184888982220376eb97590bcd183894768ddc2bb5b804f4da4d56df8f0b42308";
export const ARM64_SIZE = "7.7 MB";
export const ARM64_PORTABLE_NAME = `DiskSlice-${LATEST_VERSION}-portable-arm64.zip`;
export const ARM64_PORTABLE_DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${ARM64_PORTABLE_NAME}`;
export const ARM64_READY = ARM64_SHA256 !== "";
/** Until the installer is published, the download buttons say "Coming soon". */
export const DOWNLOAD_READY = INSTALLER_SHA256 !== "" && DOWNLOAD !== "";
export const WINGET_ID = "SoftwareHive.DiskSlice";
/** Shown on the download page once Microsoft has accepted the package into winget. */
export const WINGET_READY = false;

/** The GitHub organization that holds the code: the project's public profile. */
export const GITHUB_ORG = "https://github.com/DiskSlice";
/** Where bugs and ideas are reported in public. */
export const ISSUES = `${SOURCE}/issues`;

/** The registered office, in parts for the structured data; `address` joins them. */
const OFFICE = { street: "Str. Zorilor 23", village: "Sat Voicești", postalCode: "247745", county: "Vâlcea", country: "Romania", countryCode: "RO" };

export const COMPANY = {
  name: "SOFTWARE HIVE S.R.L.",
  site: "https://softwarehive.ro",
  logo: "https://softwarehive.ro/logo.svg",
  office: OFFICE,
  address: `${OFFICE.street}, ${OFFICE.village}, ${OFFICE.postalCode}, Județul ${OFFICE.county}, ${OFFICE.country}`,
  register: "J2026020677006",
  euid: "ROONRC.J2026020677006",
  vat: "RO54366095",
  email: "contact@softwarehive.ro",
};
